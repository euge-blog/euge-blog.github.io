import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;
export const postsPerPage = 10;

export const postPath = ({ data }: Post) => `${data.date.replaceAll('-', '/')}/${data.slug}`;
export const postUrl = (post: Post) => `/${postPath(post)}.html`;
export const archiveUrl = (page: number) => page === 1 ? '/' : `/page${page}/`;

const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' });
export const formatDate = (date: string) => dateFormat.format(new Date(date));

export async function getPosts() {
  const posts = await getCollection('posts');
  const paths = new Set<string>();

  for (const post of posts) {
    const path = postPath(post);
    if (paths.has(path)) throw new Error(`Duplicate post URL: ${postUrl(post)}`);
    paths.add(path);
  }

  return posts.sort((a, b) => b.data.date.localeCompare(a.data.date) || a.data.slug.localeCompare(b.data.slug));
}
