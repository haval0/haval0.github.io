export interface Project {
  name: string;
  url: string;
  lang: string;
  description: string;
  postUrl?: string;
  postLabel?: string;
}

export const PROJECTS: Project[] = [
  {
    name: "servo",
    url: "https://github.com/servo/servo/pull/36360",
    lang: "Rust",
    description: "bug fix and ",
    postUrl: "/posts/servo/",
    postLabel: "blog post",
  },
  {
    name: "bun permissions",
    url: "https://github.com/haval0/bun/tree/permissions",
    lang: "Zig",
    description: "deno-like permissions in bun, w/ ",
    postUrl: "/posts/bun/",
    postLabel: "blog post",
  },
];
