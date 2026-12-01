// @vitest-environment node
import { siDocker, siHtml5, siNodedotjs, siPostgresql, siPython, siTailwindcss, siVuedotjs } from "simple-icons";
import { describe, expect, it } from "vitest";
import { fallbackIcon, GENERIC_PATHS } from "@/lib/skillIconData";
import { EXTRA_BRANDS } from "@/lib/extraBrands";
import { resolveSkillIcon } from "@/lib/skillIcons";

const brand = (name: string) => {
  const r = resolveSkillIcon(name);
  return r.kind === "brand" ? r.path : null;
};

describe("ícone de competência: sempre existe", () => {
  it("acha o logo da marca do jeito que a pessoa escreve", () => {
    expect(brand("Node.js")).toBe(siNodedotjs.path);
    expect(brand("node js")).toBe(siNodedotjs.path);
    expect(brand("NodeJS")).toBe(siNodedotjs.path);
    expect(brand("postgres")).toBe(siPostgresql.path);
    expect(brand("Tailwind")).toBe(siTailwindcss.path);
    expect(brand("HTML")).toBe(siHtml5.path);
    expect(brand("Python 3")).toBe(siPython.path);
    expect(brand("Vue")).toBe(siVuedotjs.path);
    expect(brand("docker")).toBe(siDocker.path);
  });

  it("marcas que o simple-icons não tem (Java, C#, AWS…) vêm da tabela própria", () => {
    for (const name of ["Java", "java", "Java 17", "JDK", "C#", "AWS", "Amazon Web Services", "Azure", "Oracle", "SQL Server", "Photoshop", "Slack", "VS Code", "IntelliJ"]) {
      const r = resolveSkillIcon(name);
      expect(r.kind, name).toBe("brand");
      expect(r.kind === "brand" && r.box, name).toBe("0 0 128 128");
    }
    const java = resolveSkillIcon("Java");
    expect(java.kind === "brand" && java.color).toBe("#EA2D2E");
  });

  it("todo logo da tabela própria é legível no tema escuro (contraste ≥ 3:1 ou cor do texto)", () => {
    const lum = (hex: string) => {
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const dark = lum("#060b16");
    for (const b of EXTRA_BRANDS) {
      const r = resolveSkillIcon(b.keys[0]);
      if (r.kind !== "brand" || r.color === "currentColor") continue;
      expect((lum(r.color) + 0.05) / (dark + 0.05), b.keys[0]).toBeGreaterThanOrEqual(3);
    }
  });

  it("marca quase preta usa a cor do texto (aparece no tema escuro)", () => {
    const r = resolveSkillIcon("GitHub");
    expect(r.kind === "brand" && r.color).toBe("currentColor");
  });

  it("sem marca: ícone pelo assunto, em português ou inglês", () => {
    const g = (name: string) => {
      const r = resolveSkillIcon(name);
      return r.kind === "generic" ? r.icon : r.kind;
    };
    expect(g("Excel")).toBe("spreadsheet");
    expect(g("Planilhas")).toBe("spreadsheet");
    expect(g("Liderança")).toBe("users");
    expect(g("Teamwork")).toBe("users");
    expect(g("Inteligência Artificial")).toBe("sparkle");
    expect(g("Testes automatizados")).toBe("check");
    expect(g("Computação em nuvem")).toBe("cloud");
    expect(g("Desenvolvimento back-end")).toBe("code");
    expect(g("Design gráfico")).toBe("palette");
    expect(g("Comunicação")).toBe("chat");
    expect(g("Gestão de projetos")).toBe("briefcase");
    expect(g("Análise de dados")).toBe("chart");
    expect(g("Segurança da informação")).toBe("shield");
  });

  it("nada reconhecido: iniciais num selo (nunca fica sem ícone)", () => {
    expect(resolveSkillIcon("Xyzabc Qwerty")).toEqual({ kind: "monogram", text: "XQ" });
    expect(resolveSkillIcon("Zzzk")).toEqual({ kind: "monogram", text: "ZZ" });
    expect(resolveSkillIcon("   ")).toEqual({ kind: "monogram", text: "?" });
  });

  it("todo ícone genérico citado existe", () => {
    for (const n of ["Excel", "Liderança", "AWS", "Photoshop", "Testes", "Comunicação"]) {
      const r = fallbackIcon(n);
      if (r.kind === "generic") expect(GENERIC_PATHS[r.icon], n).toBeTruthy();
    }
  });

  // As competências do site, em PT e EN: nenhuma pode piorar em relação aos ícones próprios de antes.
  it("competências do site: marcas com logo, o resto com o ícone do assunto", () => {
    const brands = ["HTML", "CSS", "JavaScript", "Bootstrap", "React", "Next.js", "TypeScript", "PHP", "Node.js", "MySQL", "n8n", "Claude Code", "Git", "GitHub", "VS Code"];
    for (const n of brands) expect(resolveSkillIcon(n).kind, n).toBe("brand");
    const topics: [string, string][] = [
      ["APIs REST", "code"], ["REST APIs", "code"], ["SQL", "database"], ["Agentes de IA", "sparkle"], ["AI agents", "sparkle"],
      ["Help desk", "headset"], ["Manutenção de hardware", "wrench"], ["Hardware maintenance", "wrench"],
      ["Formatação e instalação de sistemas", "disk"], ["OS formatting & installation", "disk"],
      ["Cabeamento e Wi-Fi", "wifi"], ["Cabling & Wi-Fi", "wifi"], ["Impressoras e periféricos", "printer"], ["Printers & peripherals", "printer"],
    ];
    for (const [n, icon] of topics) expect(resolveSkillIcon(n), n).toEqual({ kind: "generic", icon });
  });
});
