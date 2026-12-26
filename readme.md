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
- 🪶 **Tiny.** Around 733B minified and gzipped, with zero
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

- **simple** a complete nested object, with an arrays and other mixed primitives.
- **deep** a long, narrow nesting chain.
- **deep circular** the deep chain, but every node points back and the tail closes the loop.
- **big** a wide object: hundreds of keys, but with small values.
- **leafy** a large flat array of mixed primitives.

<!-- BEGIN BENCHMARK -->

```
✔ simple         1,051,153 ops/sec
✔ deep             123,170 ops/sec
✔ deep circular    193,421 ops/sec
✔ big               16,121 ops/sec
✔ leafy             66,915 ops/sec
```

<details><summary>All candidates</summary>

```diff
simple
+ ✔ object-identity               1,051,153 ops/sec
  ✔ safe-stable-stringify           450,468 ops/sec   2.33x
  ✔ ohash                           379,492 ops/sec   2.77x
  ✔ object-hash                      61,774 ops/sec  17.02x
  ✔ hash-it †                       373,887 ops/sec   2.81x
  ✔ json-stable-stringify           199,169 ops/sec   5.28x
  ✔ fast-json-stable-stringify      349,258 ops/sec   3.01x
  ✔ tiny-stable-stringify           319,659 ops/sec   3.29x
  ✔ json-stringify-deterministic    241,805 ops/sec   4.35x
  ✔ json-sorted-stringify           297,896 ops/sec   3.53x
  ✔ canonicalize                    184,402 ops/sec   5.70x
  ✔ swr/_internal/stableHash        131,952 ops/sec   7.97x

deep
+ ✔ object-identity               123,170 ops/sec
  ✔ safe-stable-stringify          57,034 ops/sec   2.16x
  ✔ ohash                          41,740 ops/sec   2.95x
  ✔ object-hash                    10,995 ops/sec  11.20x
  ✔ hash-it †                      49,206 ops/sec   2.50x
  ✔ json-stable-stringify          27,051 ops/sec   4.55x
  ✔ fast-json-stable-stringify     50,793 ops/sec   2.42x
  ✔ tiny-stable-stringify          44,074 ops/sec   2.79x
  ✔ json-stringify-deterministic   27,291 ops/sec   4.51x
  ✔ json-sorted-stringify          44,341 ops/sec   2.78x
  ✔ canonicalize                   25,180 ops/sec   4.89x
  ✔ swr/_internal/stableHash       12,717 ops/sec   9.69x
  ✔ @tufjs/canonical-json          18,943 ops/sec   6.50x

deep circular
+ ✔ object-identity               193,421 ops/sec
  ✔ safe-stable-stringify          99,059 ops/sec   1.95x
  ✔ ohash                          69,694 ops/sec   2.78x
  ✔ object-hash                    13,168 ops/sec  14.69x
  ✔ hash-it †                      81,272 ops/sec   2.38x
  ✔ fast-json-stable-stringify     60,880 ops/sec   3.18x
  ✔ json-stringify-deterministic   43,877 ops/sec   4.41x
  ✔ swr/_internal/stableHash       18,920 ops/sec  10.22x

big
+ ✔ object-identity               16,121 ops/sec
  ✔ safe-stable-stringify          7,112 ops/sec   2.27x
  ✔ ohash                          4,700 ops/sec   3.43x
  ✔ object-hash                    1,343 ops/sec  12.00x
  ✔ hash-it †                      7,078 ops/sec   2.28x
  ✔ json-stable-stringify          2,780 ops/sec   5.80x
  ✔ fast-json-stable-stringify     4,337 ops/sec   3.72x
  ✔ tiny-stable-stringify          4,121 ops/sec   3.91x
  ✔ json-stringify-deterministic   3,629 ops/sec   4.44x
  ✔ json-sorted-stringify          4,234 ops/sec   3.81x
  ✔ canonicalize                   2,551 ops/sec   6.32x
  ✔ swr/_internal/stableHash       1,416 ops/sec  11.38x
  ✔ @tufjs/canonical-json          1,898 ops/sec   8.49x

leafy
+ ✔ object-identity               66,915 ops/sec
  ✔ safe-stable-stringify         15,121 ops/sec   4.43x
  ✔ ohash                         28,794 ops/sec   2.32x
  ✔ object-hash                    9,762 ops/sec   6.85x
  ✔ hash-it †                     23,042 ops/sec   2.90x
  ✔ json-stable-stringify          8,242 ops/sec   8.12x
  ✔ fast-json-stable-stringify    14,331 ops/sec   4.67x
  ✔ tiny-stable-stringify          8,468 ops/sec   7.90x
  ✔ json-stringify-deterministic   7,117 ops/sec   9.40x
  ✔ json-sorted-stringify          8,781 ops/sec   7.62x
  ✔ canonicalize                   9,006 ops/sec   7.43x
  ✔ swr/_internal/stableHash       5,588 ops/sec  11.97x
  ✔ @tufjs/canonical-json          3,396 ops/sec  19.70x
```

</details>
<!-- END BENCHMARK -->

> `object-identity` only handles mainly JSON-like data by design. It won't fingerprint functions or
> every Node builtin the way some alternatives do, so these numbers only reflect the payloads it
> targets.

## License

MIT © [Marais Rossouw](https://marais.io)
