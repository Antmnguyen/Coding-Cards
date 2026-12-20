import type { Card, Language } from "../core/types";

export type Seed = Omit<Card, "language" | "tags" | "skill" | "level" | "kind"> &
  Partial<Pick<Card, "tags" | "skill" | "level" | "kind">>;
type Variant = Partial<Seed> & { k: string };

const IMPORT_LINE = /^(?:import ([\w.]+)|from [\w.]+ import ([\w, ]+))$/;
const uses = (name: string, code: string | undefined) => !!code && new RegExp(`\\b${name}\\b`).test(code);

/** The sentence or clause of a prompt that says `name` is imported. */
const importNote = (name: string) =>
  new RegExp(
    [
      `(?:The )?\`${name}\`(?: module)?(?: and \`\\w+\`)? (?:is|are) (?:already )?imported(?: in the code below)?(?:, and |, | and |\\.\\s*)`,
      ` and \`${name}\` is already imported(?=\\.)`,
    ].join("|"),
    "g",
  );

/**
 * Makes imports part of the answer. A card lists an import in its given code; when its
 * answer uses the imported name, the line moves out of the given code and becomes the
 * first line of the answer. Two cases keep the import given: an answer that is slotted
 * into a template cannot take an extra line, and given code that needs the import itself
 * (`q = deque([1])`) cannot run without it.
 */
function typeImports(seed: Seed): Seed {
  const lines = (seed.setup ?? "").split("\n");
  const rest = lines.filter((l) => !IMPORT_LINE.test(l)).join("\n");
  const moved: string[] = [];
  const names: string[] = [];
  let prompt = seed.prompt;
  for (const line of lines) {
    const m = IMPORT_LINE.exec(line);
    if (!m || seed.solution.includes(line)) continue;
    const imported = (m[1] ?? m[2]!).split(",").map((n) => n.trim());
    const wanted = imported.some((n) => uses(n, seed.solution));
    if (wanted && !seed.template && !imported.some((n) => uses(n, rest))) {
      moved.push(line);
      names.push(...imported);
    } else if ((wanted || imported.some((n) => uses(n, seed.template))) && !/imported/.test(prompt)) {
      prompt += ` \`${imported.join("`, `")}\` is already imported.`;
    }
  }
  if (moved.length === 0) return prompt === seed.prompt ? seed : { ...seed, prompt };

  for (const name of names) prompt = prompt.replace(importNote(name), "");
  const withImports = (code: string) => {
    const missing = moved.filter((l) => !code.includes(l) && names.some((n) => uses(n, code)));
    return missing.length ? `${missing.join("\n")}\n${code}` : code;
  };
  const setup = lines.filter((l) => !moved.includes(l)).join("\n");
  return {
    ...seed,
    prompt: `${prompt.trim()} Include the import.`,
    setup: setup || undefined,
    solution: withImports(seed.solution),
    accepted: seed.accepted?.map(withImports),
  };
}

/** Builds a deck where every card carries the topic tag unless it sets its own, and types its own imports. */
export function topic(language: Language, tag: string, seeds: (Seed | Seed[])[]): Card[] {
  return seeds
    .flat()
    .map(typeImports)
    .map((s) => ({ ...s, language, tags: s.tags ?? [tag], skill: s.skill ?? s.id, level: s.level ?? 2, kind: s.kind ?? "recall" }));
}

/** Shorthand for one variant: the fields every card needs, in reading order, then any extras. */
export function v(
  k: string,
  prompt: string,
  setup: string,
  expect: string,
  solution: string,
  check: string,
  more: Partial<Seed> = {},
): Variant {
  return { k, prompt, setup: setup || undefined, expect, solution, check, ...more };
}

/**
 * One piece of syntax applied to several shapes of data.
 * `base` holds what the variants share; each variant overrides the rest.
 * Card ids are `<skill id>--<variant key>`.
 */
export function skill(id: string, level: Card["level"], base: Partial<Seed>, variants: Variant[]): Seed[] {
  return variants.map(({ k, ...v }) => ({ ...base, ...v, id: `${id}--${k}`, skill: id, level }) as Seed);
}
