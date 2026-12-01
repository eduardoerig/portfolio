// @vitest-environment node
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import SkillIcon from "@/components/icons/SkillIcon";
import { resolveSkillIcon } from "@/lib/skillIcons";

describe("SkillIcon", () => {
  it("logo da tabela própria usa a escala 128×128; logo do simple-icons segue em 24×24", () => {
    expect(renderToStaticMarkup(<SkillIcon name="Java" icon={resolveSkillIcon("Java")} />)).toContain('viewBox="0 0 128 128"');
    expect(renderToStaticMarkup(<SkillIcon name="React" icon={resolveSkillIcon("React")} />)).toContain('viewBox="0 0 24 24"');
  });
});
