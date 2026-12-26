<div align="left">

<samp>

# object-identity [![licenses](https://licenses.dev/b/npm/object-identity?style=dark)](https://licenses.dev/npm/object-identity)

</samp>

**A tiny, fast utility that canonicalizes any value into a stable identity, for structurally
equality.**

<br>
<br>

<sup>

This is free to use software, but if you do like it, consider supporting me ❤️

[![sponsor me](https://badgen.net/badge/icon/sponsor?icon=github&label&color=gray)](https://github.com/sponsors/maraisr)
[![buy me a coffee](https://badgen.net/badge/icon/buymeacoffee?icon=buymeacoffee&label&color=gray)](https://www.buymeacoffee.com/marais)

</sup>

</div>

## ⚡ Features

- 🧬 **Canonical.** The same shape always produces the same id.
- 🌀 **Deep and cycle-safe.** Handles nested objects, arrays, sets, maps, and circular references.
- 🏎 **Fast.** See the [benchmarks](#-benchmark).
- 🪶 **Tiny.** Around 793B minified and gzipped, with zero
  [dependencies](https://npm.anvaka.com/#/view/2d/object-identity/).

## ⚙️ Install

```sh
npm add object-identity
```

## 🚀 Usage

```ts
import { identify } from 'object-identity';

// same shape, different key order, same id
identify({ a: 1, b: 2 }) === identify({ b: 2, a: 1 }); // true

// a plain object and an equivalent Map produce the same id
identify({ a: 'b' }) === identify(new Map([['a', 'b']])); // true

// nesting, Sets, Dates, and RegExps are all supported
const key = identify({ user: 7, filters: new Set(['active', 'new']) });
```

## 💨 Benchmark

- **simple** a nested object with arrays and mixed primitives.
- **varying keys** a flat object cycling through 4,096 sets of keys to miss the sorted-key cache.
- **deep** a long, narrow nesting chain.
- **deep circular** the deep chain, but every node points back and the tail closes the loop.
- **big** a wide object: hundreds of keys, but with small values.
- **leafy** a large flat array of mixed primitives.

<!-- BEGIN BENCHMARK -->

```
✔ simple         1,281,850 ops/sec
✔ varying keys   1,219,649 ops/sec
✔ deep             103,318 ops/sec
✔ deep circular    153,012 ops/sec
✔ big               16,708 ops/sec
✔ leafy             46,545 ops/sec
```

<details><summary>All candidates</summary>

```diff
simple
+ ✔ object-identity               1,281,850 ops/sec
  ✔ safe-stable-stringify           556,318 ops/sec   2.30x
  ✔ ohash                           501,265 ops/sec   2.56x
  ✔ object-hash                      79,331 ops/sec  16.16x
  ✔ hash-it †                       526,061 ops/sec   2.44x
  ✔ json-stable-stringify           303,424 ops/sec   4.22x
  ✔ fast-json-stable-stringify      433,946 ops/sec   2.95x
  ✔ tiny-stable-stringify           395,338 ops/sec   3.24x
  ✔ json-stringify-deterministic    303,810 ops/sec   4.22x
  ✔ json-sorted-stringify           359,890 ops/sec   3.56x
  ✔ canonicalize                    209,612 ops/sec   6.12x
  ✔ swr/_internal/stableHash        103,981 ops/sec  12.33x
  ✘ @tufjs/canonical-json

varying keys
  ✔ object-identity               1,219,649 ops/sec
  ✔ safe-stable-stringify         1,412,572 ops/sec   0.86x
  ✔ ohash                         1,316,086 ops/sec   0.93x
  ✔ object-hash                      45,590 ops/sec  26.75x
+ ✔ hash-it †                     1,718,891 ops/sec   0.71x
  ✔ json-stable-stringify           953,463 ops/sec   1.28x
  ✔ fast-json-stable-stringify    1,132,986 ops/sec   1.08x
  ✔ tiny-stable-stringify           449,338 ops/sec   2.71x
  ✔ json-stringify-deterministic  1,051,595 ops/sec   1.16x
  ✔ json-sorted-stringify           455,288 ops/sec   2.68x
  ✔ canonicalize                    776,682 ops/sec   1.57x
  ✔ swr/_internal/stableHash        696,488 ops/sec   1.75x
  ✔ @tufjs/canonical-json           723,223 ops/sec   1.69x

deep
+ ✔ object-identity               103,318 ops/sec
  ✔ safe-stable-stringify          47,251 ops/sec   2.19x
  ✔ ohash                          45,950 ops/sec   2.25x
  ✔ object-hash                    12,146 ops/sec   8.51x
  ✔ hash-it †                      49,802 ops/sec   2.07x
  ✔ json-stable-stringify          28,683 ops/sec   3.60x
  ✔ fast-json-stable-stringify     44,907 ops/sec   2.30x
  ✔ tiny-stable-stringify          41,804 ops/sec   2.47x
  ✔ json-stringify-deterministic   31,292 ops/sec   3.30x
  ✔ json-sorted-stringify          41,122 ops/sec   2.51x
  ✔ canonicalize                   27,099 ops/sec   3.81x
  ✔ swr/_internal/stableHash        9,910 ops/sec  10.43x
  ✔ @tufjs/canonical-json          21,255 ops/sec   4.86x

deep circular
+ ✔ object-identity               153,012 ops/sec
  ✔ safe-stable-stringify          79,944 ops/sec  1.91x
  ✔ ohash                          67,433 ops/sec  2.27x
  ✔ object-hash                    16,882 ops/sec  9.06x
  ✔ hash-it †                      95,161 ops/sec  1.61x
  ✘ json-stable-stringify
  ✔ fast-json-stable-stringify     86,431 ops/sec  1.77x
  ✘ tiny-stable-stringify
  ✔ json-stringify-deterministic   59,027 ops/sec  2.59x
  ✘ json-sorted-stringify
  ✘ canonicalize
  ✔ swr/_internal/stableHash       31,020 ops/sec  4.93x
  ✘ @tufjs/canonical-json

big
+ ✔ object-identity               16,708 ops/sec
  ✔ safe-stable-stringify          6,939 ops/sec  2.41x
  ✔ ohash                          6,172 ops/sec  2.71x
  ✔ object-hash                    1,700 ops/sec  9.83x
  ✔ hash-it †                      7,407 ops/sec  2.26x
  ✔ json-stable-stringify          4,394 ops/sec  3.80x
  ✔ fast-json-stable-stringify     6,105 ops/sec  2.74x
  ✔ tiny-stable-stringify          5,439 ops/sec  3.07x
  ✔ json-stringify-deterministic   4,409 ops/sec  3.79x
  ✔ json-sorted-stringify          5,449 ops/sec  3.07x
  ✔ canonicalize                   3,526 ops/sec  4.74x
  ✔ swr/_internal/stableHash       1,880 ops/sec  8.89x
  ✔ @tufjs/canonical-json          2,327 ops/sec  7.18x

leafy
+ ✔ object-identity               46,545 ops/sec
  ✔ safe-stable-stringify         17,113 ops/sec   2.72x
  ✔ ohash                         31,261 ops/sec   1.49x
  ✔ object-hash                    9,481 ops/sec   4.91x
  ✔ hash-it †                     23,353 ops/sec   1.99x
  ✔ json-stable-stringify          8,372 ops/sec   5.56x
  ✔ fast-json-stable-stringify    15,953 ops/sec   2.92x
  ✔ tiny-stable-stringify          8,932 ops/sec   5.21x
  ✔ json-stringify-deterministic   7,981 ops/sec   5.83x
  ✔ json-sorted-stringify          8,974 ops/sec   5.19x
  ✔ canonicalize                  10,337 ops/sec   4.50x
  ✔ swr/_internal/stableHash       6,456 ops/sec   7.21x
  ✔ @tufjs/canonical-json          4,206 ops/sec  11.07x
```

</details>
<!-- END BENCHMARK -->

> `object-identity` only handles mainly JSON-like data by design. It won't fingerprint functions or
> every Node builtin the way some alternatives do, so these numbers only reflect the payloads it
> targets.

## License

MIT © [Marais Rossouw](https://marais.io)
