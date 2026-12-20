# Card rules

Every card in `src/cards/` follows these rules. `tests/cards.test.ts` enforces the ones marked **(tested)**.

## What a card is
This is a syntax builder, not a logic builder. A card is read and typed in a few seconds: you either remember the syntax or you don't. One small piece of Python syntax: a method call, an initialisation, a state update, a shortcut. Not a LeetCode problem and not an algorithm. The answer is 1 line where possible and never more than 3, not counting an import line **(tested)**.

## Core first, no shortcuts
The deck drills the **core** of each data structure: the handful of operations that are used by far the most. Those few operations are then practised in many different situations. The deck is not a list of every helper method Python has.

| Structure | The core |
|---|---|
| stack (a list) | `[]`, `append`, `pop()`, `[-1]`, `not stack`, `len` |
| queue (a deque) | `deque()`, `append`, `popleft`, `appendleft`, `pop`, `q[0]`, `not q`, `len` |
| heap | `heapq.heapify`, `heapq.heappush`, `heapq.heappop`, `h[0]`, negating for a max-heap, tuples for priority |
| dict | `{}`, `d[k]`, `d[k] = v`, `in`, `del`, `d.get(k, default)`, `.keys()` / `.values()` / `.items()`, `len`, `for k in d` |
| set | `set()`, `add`, `in`, `remove` / `discard`, `len`, and the operators `&`, <code>&#124;</code>, `-` |
| list | `[]`, `append`, `pop()`, `a[i]`, slices, `len`, `in`, `sort` / `sorted`, `insert`, `remove`, `index`, `count`, `reverse` |
| string | indexing and slices, `len`, `in`, `split`, `join`, `strip`, `lower` / `upper`, `replace`, `find`, `startswith` / `endswith`, the `is...` tests, `ord` / `chr`, f-strings |
| looping | `for x in a`, `range`, `enumerate`, `zip`, `reversed`, `while`, comprehensions, `sum` / `min` / `max` / `any` / `all` |

**The test for every answer that uses a shortcut** (a helper method or function that only saves typing: `extend`, `update`, `setdefault`, `fromkeys`, `rotate`, `heappushpop`, `nlargest`, ...):

> Can this be done with a very simple 2 lines (3 at most) of core operations, such as a plain loop that calls `append`?

- **Yes: the answer is those plain lines.** `for x in nums:` / `seen.add(x)`, not `seen.update(nums)`. `if k not in d:` / `d[k] = []`, not `d.setdefault(k, [])`. The shortcut goes in `accepted`, so typing it is still marked right, but it is never the answer shown.
- **No, because the plain version is long or fiddly: keep the shortcut.** Rebuilding `enumerate`, `zip`, `sorted` or `max(d, key=d.get)` by hand takes real unpacking and is worse than the built-in. Those stay.
- **Exception: a section that is about the shortcut.** `defaultdict`, `Counter`, `itertools`, `bisect` and the other `collections` sections exist to drill that tool, so their answers use it.

When rewriting a card this way, keep its id and its question; change the answer, and name any loop variable the new answer needs in the prompt. Put a starting value the loop needs (`out = []`) in the given code, so the answer is just the loop.

**Rare stays rare.** A card whose answer is not core and cannot be rewritten (`popitem`, `frozenset`, `deque(maxlen=k)`, `a ^ b`, `map` / `filter` with a function, padding and case methods like `zfill` and `title`) is level 3. It is not deleted.

**Add core variety, not new methods.** When a section feels thin, add another situation for a core operation (push a tuple, pop into two names, push a character) and not another method.

Some plain forms count as 3 or 4 ideas by the counter below (`if k not in d:` / `d[k] = []` / `d[k].append(x)`). They are still recall cards: each line is a core operation and nothing has to be worked out. They are listed in `BASIC_FORMS` in `src/cards/thinking.ts`. Only a card that replaced a shortcut, or has the same shape as one, goes in that list.

The plan for bringing every section in line with this is `CORE_AUDIT_PLAN.md`.

## Two ideas at most
**A recall card stacks at most 2 ideas (tested)**, apart from the plain forms described above. A card with 3 or more is a **thinking** card: it is listed in `src/cards/thinking.ts`, keeps its topic, and is left out of sessions unless "thinking cards" is switched on at Home. New cards are written as recall cards; do not write new thinking cards.

An idea is one piece of syntax you have to remember:

| Counts as 1 idea | Examples |
|---|---|
| a function or method call | `sorted(...)`, `.sort()`, `heapq.heappush(...)`, `"".join(...)`, an f-string |
| a keyword argument, with its value | `reverse=True`, `key=len`, `key=lambda p: p.x`, `key=attrgetter("x")` |
| a slice, or a negative or computed index | `[:3]`, `[::-1]`, `[-1]`, `[i + 1]` |
| a comprehension clause | the `for` is 1, an `if` filter is 1 more, a second `for` is 1 more |
| a conditional expression | `a if cond else b` |
| `and` / `or` | each one |
| an operator | arithmetic (`+ 1`, `target - x`), a comparison (`== 0`, `<`), a set or bit operator (`&`, `<<`); each one |
| an `in` / `not in` test | `k in d`, `x not in seen` (the `in` of a `for` is part of the header) |
| storing under a key or index | `d[k] = ...` when the value is more than a plain name or literal |
| the `key: value` form of a dict comprehension | on top of its `for` clause |
| a statement header | `for ... in ...:`, `while ...:`, `if ...:`, `def ...:`, `class ...:`, a decorator line |
| each statement | every line is at least 1 (an import line is free) |
| a tuple key, a negation | `lambda w: (len(w), w)`, `-x` |

Free: variable names, and reaching into the item you were given inside a lambda (`p.y`, `p[1]`). An operator inside the brackets of a call or an index belongs to that call or index and is not counted again: `range(n + 1)` is 1, `a[i + 1]` is 1. `range(len(x))` is typed as one unit and counts once. A line with nothing else on it is 1, so `(lo + hi) // 2` is 2, not 3.

| Answer | Ideas | |
|---|---|---|
| `sorted(nums, reverse=True)` | 2 | recall |
| `sorted(points, key=lambda p: p.x)` | 2 | recall |
| `n % 2 == 0` | 2 | recall |
| `if k not in d:` / `d[k] = []` | 3 | thinking |
| `d[k] = d.get(k, 0) + 1` | 3 | thinking |
| `points.sort(key=lambda p: p.y, reverse=True)` | 3 | thinking |
| `"".join(sorted(s, reverse=True))` | 3 | thinking |
| `for r in range(rows):` / `for c in range(cols):` | 4 | thinking |

`src/core/ideas.ts` does the counting and `node scripts/audit.mjs <topic>` prints the count for every card in a topic. If the counter is wrong about a card, put the count made by hand in `COUNTED_BY_HAND` in `src/cards/thinking.ts`. Keep that list short.

## The card must give all the context
The reader should never have to guess what a name is.

1. **The prompt says what every name is before saying what to do.** Write "`path` is a list of single characters. Glue them into one string", not "Join `path`". Every variable in the given code is named in the prompt, in backticks **(tested)**.
2. **The given code (`setup`) shows example values.** It is displayed on the card as a snippet, so the reader sees `nums = [1, 1, 2]` instead of imagining it. One statement per line. It must be valid Python that runs **(tested)**.
3. **`expect` says what a right answer produces for those example values**, so there is no doubt about the goal: `freq is {1: 2, 2: 1}`. Every card has one **(tested)**. Wording:
   - `gives X` when the answer is an expression with a value.
   - `a becomes X` when the answer changes something, `a stays X` when it must not.
   - `x is X` when the answer creates a new variable.
   - A short sentence for loop headers and other lines that cannot run alone.
4. **Name things the answer must use.** If the answer needs a loop variable or a new variable, the prompt gives its name ("Call each item `x`", "store the result in `freq`").
5. **Say so when only part of a statement is wanted**: "Write only the `for` line".

## The answer is real code
The answer box is a small code editor and the answer is run as written.

1. **The solution must run on its own after the given code** **(tested)**. Anything the given code does not provide, the answer has to: if the card uses `Counter` and the given code does not import it, the solution is two lines, the import and then the call.
2. **Imports are typed, not given.** When the answer uses an imported name (`heapq.heappush(...)`, `deque(...)`, `Counter(...)`), the import is the first line of the answer and the prompt ends with "Include the import." The import is not in the given code, so an answer without it fails. This holds for every section, including the ones that are about a module. A card is written with the import as a line of its given code; `topic()` in `src/cards/topic.ts` moves that line into the answer and drops any "is imported" wording from the prompt **(tested)**. Two cases keep the import given, and `topic()` handles both:
   - the answer is slotted into a `template` (a loop header, a line inside a function), so it cannot carry an extra line;
   - the given code itself needs the module to build the example (`q = deque([1, 2])`), and the answer only calls a method on it (`q.append(x)`).
3. **`check` decides correctness by running the answer**, so any variable naming or equivalent phrasing passes. It is an expression evaluated after the answer, with `_` bound to the value of the answer's last line. Prefer checking the resulting state (`h == [-5]`) over checking only `_`, so a typed-in literal cannot pass. A do-nothing answer must fail the check **(tested)**.
4. **Leave `check` out only when the line cannot run alone** (a loop header, a `return`) or when the point of the card is one specific method and a check could not tell it from a wrong one (`discard` vs `remove`). Those cards are matched as text against `solution` and `accepted`.
5. **`accepted` lists other common correct spellings.** Each one must also pass the check **(tested)**.

## Lines that cannot run alone
A loop header, an `if` line, a `return`, or a line inside a function gets a **`template`**: code with an `{answer}` slot that the answer is placed into before running. The card shows the template with a blank where the answer goes, so the reader sees the loop body or the surrounding function.

```ts
template: "out = []\n{answer}\n    out.append(i)",   // answer: for i in range(n):
check: "out == [0, 1, 2, 3]",
```

- The slot sits on its own line; its indentation is applied to every line of the answer.
- The check looks at what the template produced (`out`, `result`), never at `_`.
- `expect` says what that variable ends up as: `out ends up [0, 1, 2, 3]`.
- Names that only the template uses (`out`) go in the template, not in `setup`.
- The template must terminate even if the answer does nothing; bound any loop that relies on the answer to stop it.

## Skills, variants and levels
- **`skill()`** groups cards that drill the same syntax on different data. Card ids are `<skill>--<variant>`. A session shows one variant per skill before repeating a skill.
- **A variant is the same syntax on different data**: a list of ints, of strings, of tuples, of objects. The only part of the answer that changes is how the value is reached (`x`, `p[1]`, `p.y`). A variant never adds an idea: adding `reverse=True`, a tuple key or a slice makes a different skill, and only if it still fits in 2 ideas.
- A variant must change what you type or where people slip. Changing only the example numbers is not a variant.
- Vary names across variants (`nums`, `a`, `s`, `words`, `grid`) so a card cannot be recognised by its variable name.
- No two cards may have the same prompt and given code **(tested)**.
- **`level`** is how common the syntax is, not how hard the card is: 1 = bare basics, 2 = everyday LeetCode, 3 = rare. Set per skill.
- A rare card that has to keep an old id is moved to level 3 by building it with its old skill name and then giving it the skill it is drilled with: `skill("set-ops", 3, ...).map((card) => ({ ...card, skill: "set-more-ops" }))`.
- **`kind`** is `"recall"` unless the card id is in `THINK_IDS` in `src/cards/thinking.ts`, which makes it `"think"`. Cards are moved by editing that list, never by editing the card.
- Standard classes (`ListNode`, `TreeNode`, `Point`) come from `src/cards/python/given.ts`, so every card shows the same definition.

## After answering
Right or wrong, the card stays up and shows the solution and `explain`; Enter moves on.

- **`explain` is one sentence naming the trap**: what people type by mistake and why it is wrong ("heapq.heappop(h), not h.heappop()").

## Housekeeping
- `id` is unique, kebab-case, and never changes once used, because history is stored against it **(tested)**.
- One topic tag per card. Trap cards also get the `traps` tag by being listed in `src/cards/traps.ts`, not by editing the card.
- A card is added to the topic file it belongs to; a new topic gets its own file and a line in `src/cards/index.ts`.

## Example

```ts
{
  id: "counter-new",
  prompt: "`nums` is a list. Count how many times each item appears and store the result in `freq`.",
  setup: "nums = [1, 1, 2]",
  expect: "freq is {1: 2, 2: 1}",
  solution: "from collections import Counter\nfreq = Counter(nums)",
  explain: "Counter takes any iterable, including a string.",
  check: "isinstance(freq, Counter) and freq == {1: 2, 2: 1}",
}
```
