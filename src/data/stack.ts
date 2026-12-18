import {
  siCloudflare,
  siDiscord,
  siDocker,
  siGit,
  siJavascript,
  siLinux,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siPix,
  siPostgresql,
  siPrisma,
  siReact,
  siRedis,
  siTypescript,
  siVercel,
} from "simple-icons";

export interface Tech {
  name: string;
  path: string;
}

const pick = (name: string, icon: { path: string }): Tech => ({ name, path: icon.path });

export const stack: Tech[] = [
  pick("typescript", siTypescript),
  pick("javascript", siJavascript),
  pick("node", siNodedotjs),
  pick("next.js", siNextdotjs),
  pick("react", siReact),
  pick("postgres", siPostgresql),
  pick("mongodb", siMongodb),
  pick("redis", siRedis),
  pick("prisma", siPrisma),
  pick("discord.js", siDiscord),
  pick("docker", siDocker),
  pick("cloudflare", siCloudflare),
  pick("vercel", siVercel),
  pick("linux", siLinux),
  pick("git", siGit),
  pick("pix", siPix),
];
