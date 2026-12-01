// Ícone de cada competência, decidido no servidor (a biblioteca de logos tem mais de 3 mil marcas e não vai
// para o navegador). Ordem: logo da marca (simple-icons) → ícone pelo assunto → iniciais. Sempre há um ícone.
import * as simpleIcons from "simple-icons";
import type { SimpleIcon } from "simple-icons";
import { EXTRA_BOX, EXTRA_BRANDS } from "@/lib/extraBrands";
import { fallbackIcon, plain, type SkillIconData } from "@/lib/skillIconData";

// Mesmo formato dos slugs do simple-icons: "Node.js" → "nodedotjs", "C++" → "cplusplus", "Tailwind CSS" → "tailwindcss".
const key = (s: string) =>
  plain(s).replace(/\+/g, "plus").replace(/#/g, "sharp").replace(/\./g, "dot").replace(/[^a-z0-9]/g, "");

// Jeitos comuns de escrever que não batem com o nome oficial da marca.
const SYNONYMS: Record<string, string> = {
  nodejs: "nodedotjs", node: "nodedotjs", js: "javascript", ts: "typescript", html: "html5", css3: "css",
  postgres: "postgresql", postgre: "postgresql", tailwind: "tailwindcss", vue: "vuedotjs", vuejs: "vuedotjs",
  next: "nextdotjs", nextjs: "nextdotjs", nuxt: "nuxtdotjs", nuxtjs: "nuxtdotjs", reactjs: "react", reactnative: "react",
  golang: "go", k8s: "kubernetes", gcp: "googlecloud", mongo: "mongodb", expressjs: "express", nestjs: "nestjs",
  githubactions: "githubactions", gitlabci: "gitlab", scss: "sass", threejs: "threedotjs", d3: "d3dotjs", d3js: "d3dotjs",
  springboot: "springboot", rubyonrails: "rubyonrails", rails: "rubyonrails", cpp: "cplusplus",
};

let index: Map<string, SimpleIcon> | null = null;
function brands(): Map<string, SimpleIcon> {
  if (index) return index;
  index = new Map();
  for (const icon of Object.values(simpleIcons) as SimpleIcon[]) {
    if (!icon?.slug) continue;
    index.set(icon.slug, icon);
    if (!index.has(key(icon.title))) index.set(key(icon.title), icon);
  }
  return index;
}

// Luminância relativa (WCAG) de "RRGGBB": marcas quase pretas sumiriam no tema escuro e usam a cor do texto.
function luminance(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// Nomes de atividade que coincidem com o nome de um produto no simple-icons: ficam com o ícone do assunto.
const NOT_BRANDS = new Set(["helpdesk"]);

function findBrand(name: string): SimpleIcon | null {
  const all = brands();
  const k = key(name);
  if (NOT_BRANDS.has(k)) return null;
  // Exato, sinônimo e sem número de versão no fim ("Python 3", "Angular 17", "HTML5").
  const noVersion = key(name.replace(/\s*v?\d+(\.\d+)*\s*$/i, ""));
  for (const c of [k, SYNONYMS[k], noVersion, SYNONYMS[noVersion]]) {
    if (c && all.has(c)) return all.get(c)!;
  }
  return null;
}

// Marcas que o simple-icons não tem (Java, C#, AWS, Azure…): tabela própria em extraBrands.ts.
function findExtra(name: string) {
  const k = key(name);
  const noVersion = key(name.replace(/\s*v?\d+(\.\d+)*\s*$/i, ""));
  return EXTRA_BRANDS.find((b) => b.keys.includes(k) || b.keys.includes(noVersion)) ?? null;
}

// Logos da tabela própria têm cores oficiais mais escuras: o limite é maior para não sumirem no tema escuro.
const brandColor = (hex: string, limit = 0.02) => (luminance(hex) < limit ? "currentColor" : `#${hex}`);

export function resolveSkillIcon(name: string): SkillIconData {
  if (!name.trim()) return fallbackIcon(name);
  const icon = findBrand(name);
  if (icon) return { kind: "brand", path: icon.path, color: brandColor(icon.hex) };
  const extra = findExtra(name);
  if (extra) return { kind: "brand", path: extra.path, color: brandColor(extra.color.slice(1), 0.05), box: EXTRA_BOX };
  return fallbackIcon(name);
}
