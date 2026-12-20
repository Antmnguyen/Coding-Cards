import { describe, expect, it } from "vitest";
import { cleanHistory, drawSession, drawWeak, isWeak, pickWeighted, record, tagStats, weight } from "../src/core/history";
import type { Card, History } from "../src/core/types";

const NOW = 1_800_000_000_000;
const DAY = 86_400_000;

const replay = (answers: boolean[], at = NOW, ms = 2000): History =>
  answers.reduce<History>((h, ok) => record(h, "c", ok, ms, at), {});

describe("record", () => {
  it("tracks attempts, correct count, streak and last miss", () => {
    const h = replay([true, true, false, true])["c"]!;
    expect(h).toMatchObject({ attempts: 4, correct: 3, streak: 1, lastSeen: NOW, lastMiss: NOW });
  });

  it("averages time over correct answers only", () => {
    let h = record({}, "c", true, 1000, NOW);
    h = record(h, "c", false, 60_000, NOW);
    expect(h["c"]!.avgMs).toBe(1000);
  });
});

describe("weight", () => {
  const unseen = weight(undefined, NOW);

  it("starts unseen cards above a card that is going well", () => {
    expect(unseen).toBeGreaterThan(weight(replay([true])["c"], NOW));
  });

  it("raises the weight for misses, more so when recent", () => {
    const missed = replay([false], NOW)["c"];
    expect(weight(missed, NOW)).toBeGreaterThan(unseen);
    expect(weight(missed, NOW)).toBeGreaterThan(weight(missed, NOW + 30 * DAY));
  });

  it("lowers the weight with each consecutive correct answer, down to a floor", () => {
    const w1 = weight(replay([true])["c"], NOW);
    const w3 = weight(replay([true, true, true])["c"], NOW);
    const w50 = weight(replay(Array(50).fill(true))["c"], NOW);
    expect(w3).toBeLessThan(w1);
    expect(w50).toBeGreaterThan(0);
    expect(w50).toBe(weight(replay(Array(60).fill(true))["c"], NOW));
  });

  it("counts a slow correct answer as weaker than a fast one", () => {
    expect(weight(replay([true], NOW, 20_000)["c"], NOW)).toBeGreaterThan(weight(replay([true], NOW, 2000)["c"], NOW));
  });
});

describe("pickWeighted", () => {
  const deck: Card[] = ["a", "b", "c", "d"].map((id) => ({
    id,
    language: "python",
    skill: id,
    level: 2,
    kind: "recall",
    tags: ["t"],
    prompt: "",
    expect: "",
    solution: "",
    explain: "",
  }));

  it("returns n distinct cards, or the whole pool when it is smaller", () => {
    expect(new Set(pickWeighted(deck, {}, 3, NOW).map((c) => c.id)).size).toBe(3);
    expect(pickWeighted(deck, {}, 10, NOW)).toHaveLength(4);
  });

  it("favours heavier cards", () => {
    let history: History = {};
    for (let i = 0; i < 10; i++) for (const id of ["b", "c", "d"]) history = record(history, id, true, 1000, NOW);
    history = record(history, "a", false, 1000, NOW);
    let first = 0;
    for (let i = 0; i < 200; i++) if (pickWeighted(deck, history, 1, NOW)[0]!.id === "a") first++;
    expect(first).toBeGreaterThan(150);
  });
});

describe("drawSession", () => {
  const variant = (id: string, skill: string): Card => ({
    id,
    language: "python",
    tags: ["t"],
    skill,
    level: 2,
    kind: "recall",
    prompt: "",
    expect: "",
    solution: "",
    explain: "",
  });
  const deck = [variant("a1", "a"), variant("a2", "a"), variant("a3", "a"), variant("b1", "b"), variant("c1", "c")];

  it("shows every skill once before repeating any", () => {
    for (let i = 0; i < 50; i++) {
      const first = drawSession(deck, {}, 3, NOW).map((c) => c.skill);
      expect(new Set(first).size).toBe(3);
    }
    expect(drawSession(deck, {}, 10, NOW)).toHaveLength(5);
  });

  it("brings sibling variants forward after a miss on one of them", () => {
    let history: History = record({}, "a1", false, 1000, NOW);
    for (let i = 0; i < 6; i++) history = record(history, "b1", true, 1000, NOW);
    const withMiss = deck.map((c) => (c.id === "a2" ? 1 : 0));
    let a2First = 0;
    let plain = 0;
    for (let i = 0; i < 400; i++) {
      if (pickWeighted([deck[1]!, deck[4]!, deck[0]!], history, 1, NOW)[0]!.id === "a2") a2First++;
      if (pickWeighted([deck[1]!, deck[4]!], {}, 1, NOW)[0]!.id === "a2") plain++;
    }
    expect(withMiss).toContain(1);
    expect(a2First).toBeGreaterThan(0);
    expect(plain).toBeGreaterThan(0);
  });

  it("draws the weak cards first, then the other variants of their skills", () => {
    let history: History = record({}, "a2", false, 1000, NOW);
    history = record(history, "b1", true, 1000, NOW);
    for (let i = 0; i < 20; i++) {
      const ids = drawWeak(deck, history, 10, NOW).map((c) => c.id);
      expect(ids[0]).toBe("a2");
      expect([...ids].sort()).toEqual(["a1", "a2", "a3"]);
    }
    expect(drawWeak(deck, history, 1, NOW).map((c) => c.id)).toEqual(["a2"]);
    expect(drawWeak(deck, {}, 10, NOW)).toEqual([]);
  });
});

describe("isWeak", () => {
  it("holds from a miss until 2 correct answers in a row", () => {
    expect(isWeak(undefined)).toBe(false);
    expect(isWeak(replay([true])["c"])).toBe(false);
    expect(isWeak(replay([false])["c"])).toBe(true);
    expect(isWeak(replay([false, true])["c"])).toBe(true);
    expect(isWeak(replay([false, true, true])["c"])).toBe(false);
  });
});

describe("tagStats", () => {
  it("counts a card as mastered once its streak reaches 2", () => {
    const card: Card = { id: "c", language: "python", tags: ["t"], skill: "c", level: 1, kind: "recall", prompt: "", expect: "", solution: "", explain: "" };
    expect(tagStats([card], replay([true]))[0]!.mastered).toBe(0);
    expect(tagStats([card], replay([true, true]))[0]!.mastered).toBe(1);
    expect(tagStats([card], replay([true, true, false]))[0]!.mastered).toBe(0);
  });
});

describe("cleanHistory", () => {
  const entry = { attempts: 3, correct: 2, streak: 1, lastSeen: NOW, lastMiss: NOW - DAY, avgMs: 1500 };

  it("keeps a valid history as it is", () => {
    const history = { a: entry, b: { ...entry, attempts: 9 } };
    expect(cleanHistory(history)).toEqual(history);
    expect(cleanHistory(JSON.parse(JSON.stringify(replay([true, false]))))).toEqual(replay([true, false]));
  });

  it("drops entries that are not six finite numbers, and fields it does not know", () => {
    const raw = {
      good: { ...entry, extra: "x" },
      missing: { attempts: 1, correct: 1 },
      text: { ...entry, streak: "2" },
      nan: { ...entry, avgMs: NaN },
      infinite: { ...entry, lastSeen: Infinity },
      empty: null,
      list: [1, 2, 3],
      number: 7,
    };
    expect(cleanHistory(raw)).toEqual({ good: entry });
  });

  it("does not let a stored key reach the prototype", () => {
    const cleaned = cleanHistory(JSON.parse(`{"__proto__": ${JSON.stringify(entry)}}`));
    expect(Object.getPrototypeOf(cleaned)).toBe(Object.prototype);
    expect(({} as Record<string, unknown>)["attempts"]).toBeUndefined();
  });

  it("gives an empty history for anything that is not an object", () => {
    for (const raw of [null, undefined, [entry], "history", 5, true]) expect(cleanHistory(raw)).toEqual({});
  });
});
