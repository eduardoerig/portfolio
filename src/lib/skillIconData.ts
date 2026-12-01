// Ícone de competência: o que o site desenha e o plano B que roda até no navegador (sem a biblioteca de logos).
// A busca do logo da marca fica em skillIcons.ts (só servidor); aqui ficam os ícones por assunto e as iniciais.

export type GenericIcon = keyof typeof GENERIC_PATHS;
export type SkillIconData =
  | { kind: "brand"; path: string; color: string; box?: string }
  | { kind: "generic"; icon: GenericIcon }
  | { kind: "monogram"; text: string };

// Ícones próprios, traço simples numa grade 24×24, pintados com currentColor.
export const GENERIC_PATHS = {
  code: "M8 7 3 12l5 5M16 7l5 5-5 5M14 4l-4 16",
  database: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3Zm0 0v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  sparkle: "M12 3l2 6.5 7 2.5-7 2.5-2 6.5-2-6.5-7-2.5 7-2.5Z",
  headset: "M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H5a1 1 0 0 1-1-1v-4Zm16 0h-3v5h2a1 1 0 0 0 1-1v-4ZM17 19c0 1.1-1.8 2-4 2",
  wrench: "M14.7 6.3a4 4 0 0 0 5 5L21 13l-8 8-3-3 8-8M14.7 6.3 13 4.6a4 4 0 0 0-5 5L3 14.6 6.4 18l5-5",
  disk: "M12 3v11M8 10l4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2",
  wifi: "M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01",
  printer: "M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v7H6Z",
  cloud: "M7 18a4 4 0 0 1-.5-8 5.5 5.5 0 0 1 10.6-1.6A4.5 4.5 0 0 1 17.5 18Z",
  users: "M16 20v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM22 20v-1a4 4 0 0 0-3-3.9M16 5.1a3 3 0 0 1 0 5.8",
  chat: "M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z",
  chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  spreadsheet: "M4 4h16v16H4ZM4 10h16M4 15h16M10 4v16",
  document: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8ZM14 3v5h5M9 13h6M9 17h6",
  presentation: "M3 4h18M5 4v10h14V4M12 14v4M8 21l4-3 4 3",
  palette: "M12 21a9 9 0 1 1 9-9c0 2.5-2 3-4 3h-2a2 2 0 0 0-1 3.7A1.5 1.5 0 0 1 12 21ZM7.5 11h.01M10 7h.01M15 7h.01",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6Z",
  check: "M20 6 9 17l-5-5",
  phone: "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM12 18h.01",
  server: "M4 4h16v6H4ZM4 14h16v6H4ZM8 7h.01M8 17h.01",
  terminal: "M4 17l6-5-6-5M12 19h8",
  globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18",
  briefcase: "M3 8h18v12H3ZM8 8V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3M3 13h18",
  lightbulb: "M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.7.5 1.5 1.3 1.5 2.1h4c0-.8.8-1.6 1.5-2.1A6 6 0 0 0 12 3Z",
  book: "M4 19V5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2ZM20 19v2H6",
  camera: "M4 7h3l2-3h6l2 3h3v13H4ZM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
  pen: "M4 20l4-1 11-11-3-3L5 16Z",
  dollar: "M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
  heart: "M12 20s-8-5-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11Z",
  gear: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1",
  target: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM12 12h.01",
} as const;

// Assunto → ícone, em português e inglês. A primeira regra que bate vence (as mais específicas vêm antes).
const KEYWORDS: [RegExp, GenericIcon][] = [
  [/\b(ia|ai|inteligencia artificial|artificial intelligence|machine learning|aprendizado de maquina|llm|gpt|agentes?|prompt)\b/, "sparkle"],
  [/\b(excel|planilhas?|spreadsheets?|sheets)\b/, "spreadsheet"],
  [/\b(powerpoint|apresentac\w*|presentations?|slides|keynote)\b/, "presentation"],
  [/\b(word|documentac\w*|documentation|relatorios?|reports?)\b/, "document"],
  [/\b(escrita|redac\w*|writing|copywriting|copy|conteudo|content)\b/, "pen"],
  [/\b(photoshop|illustrator|indesign|lightroom|corel\w*|design|ux|ui|branding|identidade visual)\b/, "palette"],
  [/\b(premiere|after effects|video\w*|fotografia|photography|foto|photo|edicao|editing|audiovisual)\b/, "camera"],
  [/\b(seguranca|security|cyber\w*|pentest|lgpd|gdpr)\b/, "shield"],
  [/\b(testes?|tests?|testing|qa|qualidade|quality)\b/, "check"],
  [/\b(mobile|celular|smartphone|apps?)\b/, "phone"],
  [/\b(aws|azure|nuvem|cloud)\b/, "cloud"],
  [/\b(devops|servidor\w*|servers?|infra\w*|deploy\w*|ci\s*\/?\s*cd)\b/, "server"],
  [/\b(linux|bash|shell|terminal|cli|powershell|windows|sistemas? operaciona\w*|operating systems?)\b/, "terminal"],
  [/\b(banco de dados|bancos de dados|databases?|sql|nosql|oracle)\b/, "database"],
  [/\b(redes?|network\w*|wi-?fi|cabeamento|cabling)\b/, "wifi"],
  [/\b(hardware|manutenc\w*|maintenance|reparo|repair)\b/, "wrench"],
  [/\b(suporte|support|help ?desk|atendimento|customer)\b/, "headset"],
  [/\b(impressoras?|printers?|perifericos?)\b/, "printer"],
  [/\b(formatac\w*|instalac\w*|formatting|install\w*|backup)\b/, "disk"],
  [/\b(lideranca|leadership|equipes?|teams?|teamwork|colaborac\w*|collaboration|mentor\w*|gestao de pessoas)\b/, "users"],
  [/\b(comunicac\w*|communication|negociac\w*|negotiation|oratoria|public speaking|relacionamento)\b/, "chat"],
  [/\b(dados|data|analytics|analise|analysis|bi|estatistica|statistics|metricas|metrics|dashboards?)\b/, "chart"],
  [/\b(gestao|management|projetos?|projects?|scrum|agile|agil|kanban|negocios?|business|administrac\w*|produto|product|planejamento|planning)\b/, "briefcase"],
  [/\b(criativ\w*|creativ\w*|resoluc\w* de problemas|problem solving|inovac\w*|innovation|pensamento critico|critical thinking)\b/, "lightbulb"],
  [/\b(aprendizado|learning|ensino|teaching|pesquisa|research|didatica|treinamento|training|educac\w*)\b/, "book"],
  [/\b(financ\w*|vendas|sales|contab\w*|accounting|econom\w*|orcamento|budget)\b/, "dollar"],
  [/\b(saude|health|enfermagem|nursing|cuidados?|care)\b/, "heart"],
  [/\b(automac\w*|automation|integrac\w*|integration|ferramentas|tools|configurac\w*)\b/, "gear"],
  [/\b(marketing|seo|estrategia|strategy|growth|campanhas?|campaigns?|vendas digitais)\b/, "target"],
  [/\b(idiomas?|languages?|ingles|english|espanhol|spanish|traduc\w*|translation|web|internet)\b/, "globe"],
  [/\b(java|c#|csharp|\.net|dotnet|c\+\+|vs ?code|visual studio|apis?|rest|graphql|back-?end|front-?end|full ?stack|program\w*|codigo|code|coding|desenvolv\w*|development|developer|software|algoritmos?|algorithms?)\b/, "code"],
];

// Minúsculas, sem acento: "Liderança" e "lideranca" são a mesma coisa.
export const plain = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

export function monogram(name: string): string {
  const words = plain(name).replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(Boolean);
  if (!words.length) return "?";
  const text = words.length > 1 ? words[0][0] + words[words.length - 1][0] : words[0].slice(0, 2);
  return text.toUpperCase();
}

// Sem logo de marca: ícone pelo assunto ou, se nada bater, as iniciais. Nunca fica sem ícone.
export function fallbackIcon(name: string): SkillIconData {
  const text = ` ${plain(name)} `;
  const hit = KEYWORDS.find(([re]) => re.test(text));
  return hit ? { kind: "generic", icon: hit[1] } : { kind: "monogram", text: monogram(name) };
}
