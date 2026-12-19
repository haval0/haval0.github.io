import type { APIRoute } from "astro";
import { SITE_NAME } from "../consts";
import { getSortedPosts } from "../utils/posts";

function escapeXml(str: string): string {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export const GET: APIRoute = ({ site }) => {
  const origin = site?.toString().replace(/\/$/, "") ?? "https://havardals.com";
  const posts = getSortedPosts();

  const items = posts
    .map((post) => {
      const link = `${origin}${post.url}`;
      const pubDate = new Date(`${post.pubDate}T00:00:00Z`).toUTCString();
      const desc = post.description
        ? `<description>${escapeXml(post.description)}</description>`
        : "";
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      ${desc}
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_NAME)}</title>
    <link>${origin}/</link>
    <description>Writing by ${escapeXml(SITE_NAME)} — AI agents, systems, and graphics.</description>
    <language>en</language>
    <atom:link href="${origin}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
