# Plan: core operations only, no shortcuts

The point of the deck: take the few operations of each data structure that are used by far the most, and practise those in many different situations. Not memorise 2,000 helper methods.

The rule itself is "Core first, no shortcuts" in `CARD_RULES.md`. Read that section before starting a section and again before moving to the next one. This file is how to apply it across the deck, and where that work has got to.

Written 2026-10-13.

## The test

For every answer that uses a shortcut (a helper that only saves typing):

1. **Is the section about that shortcut?** (`defaultdict`, `counter`, `itertools`, `bisect`.) Leave it.
2. **Can it be done in a very simple 2 lines (3 at most) of core operations**, like a plain loop that calls `append`? Then the answer becomes those lines. The id and the question stay. The shortcut moves to `accepted`.
3. **Would the plain version be long or fiddly** (rebuilding `enumerate`, `zip`, `sorted`, `max(d, key=d.get)`)? Keep the shortcut.
4. **Not core, cannot be rewritten, and rare?** Level 3. Never deleted.

Also for every section:

5. **Imports are typed.** List the import as a line of the given code; `topic()` moves it into the answer. Nothing else to do.
6. **Core variety.** If the core operations have few situations, add situations, not methods.

## How to do one section

1. Read "Core first, no shortcuts" in `CARD_RULES.md`.
2. `node scripts/audit.mjs <topic>` lists every card in the topic with its answer.
3. Write down the section's core (5 to 8 operations). Add it to the table in `CARD_RULES.md` if it is not there.
4. Go down the list. Every answer that is not built from the core gets the test above.
5. Rewrite, move to level 3, or leave. Keep ids.
6. A rewritten card that the counter puts at 3 or 4 ideas, and that is nothing but core lines, goes in `BASIC_FORMS` in `src/cards/thinking.ts`. A rewrite that really does stack 3 things (`sorted(..., reverse=True)[:k]`) goes in `THINK_IDS`.
7. `npx vitest run tests/cards.test.ts`. Every answer and every `accepted` line is run in Python by the tests.
8. Fill in the row below.

## Status

| Section | State | Notes |
|---|---|---|
| stack | **done** | Was already core. 5 core variants added |
| deque (queue) | **done** | `extend`, `rotate` rewritten; `maxlen` to level 3; new `queue-basic` skill, 8 cards; creation cards type the import |
| heaps | **done** | `heappushpop`, `heapreplace`, `nlargest`, `nsmallest`, `merge` rewritten; every card whose answer calls `heapq` types the import |
| dicts | **done** | `fromkeys`, `update`, the merge operator, `setdefault`, `pop(k, None)` rewritten; `popitem` and the chained `get` to level 3 |
| sets | **done** | `update`, `isdisjoint`, the `dict.fromkeys` dedupe trick, spread `union` / `intersection` rewritten; `frozenset`, `^`, `pop` to level 3 |
| lists | **done** | `extend`, `extend(range(n))`, `math.prod` rewritten; `clear` and `index(x, start)` to level 3 |
| strings | **done** | `"".join(map(str, ...))` rewritten; `zfill` and the padding and case skill to level 3. `find`, `count`, `startswith`, the `is...` tests kept as core |
| conversion | **done** | `list(map(int, ...))`, `list(map(str, ...))` rewritten as comprehensions |
| iteration | **done** | `list(reversed(a))`, `"".join(reversed(s))`, `sum(map(abs, ...))` rewritten; the `map` and `filter` skills to level 3. `enumerate`, `zip`, `any`, `all` kept |
| math | **done** | `divmod` rewritten to `//` and `%`. The `math` module skill is about the module and stays; 3-argument `pow` stays (the plain form is slower) |
| grids | **done** | `sum(map(sum, grid))`, `max(map(max, grid))`, `min(map(min, grid))` rewritten as row loops |
| sorting | **done** | `attrgetter` to level 3 (`itemgetter`, `cmp_to_key` already were) |
| objects | **done** | `getattr` with a default and `copy.copy` to level 3 |
| trees | **done** | `"->".join(map(str, path))` rewritten |
| tuples, slicing, loops, basics, conditionals, bits, misc, linked-lists, graphs, intervals, two-pointers, prefix-sums, dp, backtracking | **done** | Checked; no everyday card had a shortcut answer. What is rare was already level 3 |
| calling, functions, classes | **done** | Answers are calls to functions defined on the card; nothing to rewrite |
| defaultdict, counter, itertools, bisect, comprehensions | exempt | The section is the tool. Imports are typed here too |
| every section | **done** | Imports are typed: 128 cards now start their answer with the import line |

Thinking cards (off by default) were not rewritten in any section.

## What changed, first five sections

### Answers rewritten to core operations

| Card | Was | Now |
|---|---|---|
| `deque-ends--extend` | `q.extend(nbrs)` | `for x in nbrs:` / `q.append(x)` |
| `deque-misc--rotate-right` | `q.rotate(1)` | `q.appendleft(q.pop())` |
| `deque-misc--rotate-left` | `q.rotate(-1)` | `q.append(q.popleft())` |
| `heap-size-k--pushpop` | `heapq.heappushpop(h, x)` | `heapq.heappush(h, x)` / `heapq.heappop(h)` |
| `heap-size-k--replace` | `heapq.heapreplace(h, x)` | `heapq.heappop(h)` / `heapq.heappush(h, x)` |
| `heap-simulations--replace-if-larger` | `if x > h[0]:` / `heapq.heapreplace(h, x)` | `if x > h[0]:` / pop / push |
| `heap-n-best--nsmallest` | `heapq.nsmallest(k, a)` | `sorted(a)[:k]` |
| `heap-n-best--nlargest` | `heapq.nlargest(k, a)` | `sorted(a, reverse=True)[:k]` |
| `heap-n-best--with-key`, `--top-k-frequent`, `--closest-points` | `heapq.nlargest` / `nsmallest` with `key=` | `sorted(..., key=...)[:k]` |
| `heap-shapes--largest-pairs` | `heapq.nlargest(k, pairs)` | `sorted(pairs, reverse=True)[:k]` |
| `heap-merge--two-sorted` | `list(heapq.merge(a, b))` | `sorted(a + b)` |
| `dict-create--fromkeys` | `d = dict.fromkeys(keys, 0)` | `for k in keys:` / `d[k] = 0` |
| `dict-merge--update` | `d.update(other)` | `for k in other:` / `d[k] = other[k]` |
| `dict-merge--merge-new` | `d \| other` | `m = d.copy()` / `for k in other:` / `m[k] = other[k]` |
| `dict-setdefault--value` | `d.setdefault(k, 0)` | `if k not in d:` / `d[k] = 0` |
| `dict-setdefault--append` | `d.setdefault(k, []).append(x)` | `if k not in d:` / `d[k] = []` / `d[k].append(x)` |
| `dict-remove--pop-default` | `d.pop(k, None)` | `if k in d:` / `del d[k]` |
| `set-add--many` | `seen.update(nums)` | `for x in nums:` / `seen.add(x)` |
| `set-compare--disjoint` | `a.isdisjoint(b)` | `not a & b` |
| `set-convert--dedupe-keep-order` | `list(dict.fromkeys(nums))` | `for x in nums:` / `if x not in out:` / `out.append(x)` |
| `set-more-ops--union-many` | `set().union(*groups)` | `for g in groups:` / `out \|= g` |
| `set-more-ops--intersect-many` | `set.intersection(*groups)` | `for g in groups:` / `out &= g` |

The old shortcut is in `accepted` on each of these, so typing it is still marked right.

### Moved to level 3 (rare)

`deque-create--maxlen`, `dict-patterns--popitem`, `dict-value-shapes--nested-safe-get`, `set-convert--frozenset`, `set-ops--symmetric`, `set-remove--pop`.

### Now in the main deck as plain forms

`dict-in--init-if-missing` and `heap-size-k--push-then-trim` were thinking cards. They are the plain form of a shortcut, so they are recall cards now, with the rewritten `setdefault`, `pop(k, None)` and dedupe cards.

### Now thinking cards

The rewrites that stack three things: `dict-merge--merge-new`, `heap-n-best--nlargest`, `--with-key`, `--top-k-frequent`, `heap-shapes--largest-pairs`.

### New core cards

- `stack-basic`: `size`, `pop-into`, `push-char`, `push-two`, `not-empty`.
- `queue-basic` (new, level 1): `enqueue`, `dequeue`, `dequeue-into`, `push-front`, `pop-back`, `next-in-line`, `is-empty`, `size`.

### Kept on purpose

- `d.get(k, default)`: core. It is in almost every hashmap solution.
- `max(d, key=d.get)`, `min(d, key=d.get)`: the plain version is a 4-line loop.
- `d.copy()`, `d.pop(k)`, `sorted(d)`, set operators `&`, `|`, `-`, `<=`: one core call or operator each.
- Thinking cards in these sections were not rewritten. They are off by default.

## What changed, the other sections

| Card | Was | Now |
|---|---|---|
| `list-extend--extend` | `a.extend(b)` | `for x in b:` / `a.append(x)` |
| `list-edits--extend-range` | `nums.extend(range(n))` | `for i in range(n):` / `nums.append(i)` |
| `list-questions--product` | `math.prod(nums)` | `for x in nums:` / `total *= x` |
| `convert-each--strs-to-ints` | `list(map(int, strs))` | `[int(s) for s in strs]` |
| `convert-each--ints-to-strs` | `list(map(str, nums))` | `[str(x) for x in nums]` |
| `reversed-use--to-list` | `list(reversed(a))` | `a[::-1]` |
| `reversed-use--to-string` | `"".join(reversed(s))` | `s[::-1]` |
| `iteration-combos--sum-of-abs` | `sum(map(abs, nums))` | `for x in nums:` / `total += abs(x)` |
| `grid-fold--total` | `sum(map(sum, grid))` | `for row in grid:` / `total += sum(row)` |
| `grid-fold--max`, `--min` | `max(map(max, grid))` | `for row in grid:` / `best = max(best, max(row))` |
| `division--divmod` | `divmod(a, b)` | `a // b, a % b` |
| `division--divmod-unpack` | `m, s = divmod(total, 60)` | `m = total // 60` / `s = total % 60` |
| `str-join--ints` | `"".join(map(str, nums))` | `"".join(str(x) for x in nums)` |
| `tree-paths--path-string` | `"->".join(map(str, path))` | `"->".join(str(x) for x in path)` |

Moved to level 3: `list-remove--clear`, `list-questions--index-after`, `obj-compare--getattr-default`, `obj-more--shallow-copy`, `sort-objects--attrgetter`, `str-format--zero-pad`, and the skills `map-use`, `filter-use`, `map-filter-lambda`, `str-pad-case`.

