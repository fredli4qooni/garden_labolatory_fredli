import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const garden = await getCollection('garden');
  const showroom = await getCollection('showroom');

  const gardenItems = garden.map((post) => ({
    title: `[Lab] ${post.data.title}`,
    pubDate: post.data.created,
    description: `Sebuah catatan dengan status ${post.data.status} di Digital Garden.`,
    link: `/lab/${post.id}/`,
  }));

  const showroomItems = showroom.map((post) => ({
    title: `[Showroom] ${post.data.title}`,
    pubDate: post.data.publishDate,
    description: post.data.description,
    link: `/showroom/${post.id}/`,
  }));

  const allItems = [...gardenItems, ...showroomItems].sort(
    (a, b) => b.pubDate.valueOf() - a.pubDate.valueOf()
  );

  return rss({
    title: 'Digital Garden Laboratory',
    description: 'Proof of Thought × Hybrid Lab',
    site: context.site || 'https://localhost:4321',
    items: allItems,
    customData: `<language>id-id</language>`,
  });
}