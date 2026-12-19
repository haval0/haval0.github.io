export interface PostEntry {
  url: string;
  title: string;
  pubDate: string;
  description?: string;
  tags?: string[];
}

interface RawPost {
  url: string;
  frontmatter: {
    title: string;
    pubDate: string | Date;
    description?: string;
    tags?: string[];
  };
}

function formatDate(d: string | Date): string {
  const date = typeof d === "string" ? new Date(d) : d;
  return date.toISOString().slice(0, 10);
}

export function getSortedPosts(): PostEntry[] {
  const modules = Object.values(
    import.meta.glob<RawPost>("../pages/posts/**/*.{md,mdx}", { eager: true }),
  );

  return modules
    .map((post) => ({
      url: post.url,
      title: post.frontmatter.title,
      pubDate: formatDate(post.frontmatter.pubDate),
      description: post.frontmatter.description,
      tags: post.frontmatter.tags,
    }))
    .sort((a, b) => b.pubDate.localeCompare(a.pubDate));
}
