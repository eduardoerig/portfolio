import type { CSSProperties } from "react";
import { fallbackIcon, GENERIC_PATHS, type SkillIconData } from "@/lib/skillIconData";

// Desenha o ícone de uma competência. O ícone vem pronto do servidor (logo da marca, ícone por assunto ou
// iniciais); sem ele, usa o plano B que roda no navegador. Toda competência tem ícone.
export default function SkillIcon({ name, icon }: { name: string; icon?: SkillIconData }) {
  const data = icon ?? fallbackIcon(name);

  if (data.kind === "brand") {
    return (
      // A cor da marca vai na variável --brand; o CSS decide como pintar em cada tema.
      <svg className="skill-icon skill-icon-brand" viewBox={data.box ?? "0 0 24 24"} aria-hidden="true">
        <path d={data.path} style={{ "--brand": data.color } as CSSProperties} />
      </svg>
    );
  }

  if (data.kind === "generic") {
    return (
      <svg className="skill-icon skill-icon-generic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={GENERIC_PATHS[data.icon]} />
      </svg>
    );
  }

  // Iniciais num selo arredondado. As letras vêm do CSS (attr), fora do texto da página: leitor de tela e
  // copiar e colar leem só o nome da competência.
  return <span className="skill-icon skill-monogram" data-text={data.text} aria-hidden="true" />;
}
