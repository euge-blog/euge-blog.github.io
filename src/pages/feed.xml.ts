import type { APIRoute } from 'astro';
import { experimental_AstroContainer } from 'astro/container';
import { render } from 'astro:content';
import { getPosts, postUrl } from '../lib/posts';
import { siteAuthor, siteDescription, siteTitle, xmlEscape } from '../lib/site';

export const GET: APIRoute = async ({ site, url }) => {
  const home = new URL('/', site ?? url);
  const feed = new URL('feed.xml', home);
  const posts = (await getPosts()).slice(0, 10);
  const container = await experimental_AstroContainer.create();
  const entries = await Promise.all(posts.map(async (post) => {
    const { title, date, description } = post.data;
    const link = new URL(postUrl(post), home);
    const time = new Date(date).toISOString();
    const { Content } = await render(post);
    const html = await container.renderToString(Content);

    return `<entry xml:base="${xmlEscape(link.href)}">
      <title>${xmlEscape(title)}</title>
      <id>${xmlEscape(link.href)}</id>
      <link href="${xmlEscape(link.href)}"/>
      <published>${time}</published>
      <updated>${time}</updated>
      <summary>${xmlEscape(description)}</summary>
      <content type="html">${xmlEscape(html)}</content>
    </entry>`;
  }));

  return new Response(`<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="en">
  <title>${xmlEscape(siteTitle)}</title>
  <subtitle>${xmlEscape(siteDescription)}</subtitle>
  <id>${xmlEscape(home.href)}</id>
  <link href="${xmlEscape(home.href)}"/>
  <link rel="self" href="${xmlEscape(feed.href)}"/>
  <updated>${new Date(posts[0]?.data.date ?? 0).toISOString()}</updated>
  <author><name>${xmlEscape(siteAuthor)}</name></author>
  ${entries.join('\n  ')}
</feed>`, { headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' } });
};
