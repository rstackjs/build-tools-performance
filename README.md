# Build Tools Comparison

Benchmark comparing JavaScript bundlers and build tools ([Rspack](https://github.com/web-infra-dev/rspack), [Rsbuild](https://github.com/web-infra-dev/rsbuild), [webpack](https://github.com/webpack/webpack), [Vite](https://github.com/vitejs/vite), [Rolldown](https://github.com/rolldown/rolldown), [esbuild](https://github.com/evanw/esbuild), [Rollup](https://github.com/rollup/rollup), [Parcel](https://github.com/parcel-bundler/parcel), [Farm](https://github.com/farm-fe/farm), [Utoo](https://github.com/utooland/utoo) and [Bun](https://bun.com)) for dev server startup time, build performance and bundle size for applications with different module sizes.

## Results

See [metrics](#metrics) and [notes](#notes) for details.

> Data from [GitHub Actions](https://github.com/rstackjs/build-tools-performance/actions/runs/52893259822) (2026-12-31 UTC+8, benchmark commit `2f2ac3b8`). Memory uses macOS process-tree physical footprint.

---

### react-dashboard

A synthetic enterprise operations dashboard with 60 lazy routes across 8 business domains, CSS Modules, and 37 common libraries, including React, TanStack Router, Zod, and Recharts.

See [case details](cases/react-dashboard/README.md).

```bash
CASE=react-dashboard pnpm benchmark
```

<!-- benchmark-chart:start -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/charts/react-dashboard-dark.svg">
  <img alt="react-dashboard" src="assets/charts/react-dashboard-light.svg" width="1040">
</picture>
<!-- benchmark-chart:end -->

<details>
<summary>Full benchmark data</summary>

Development metrics:

| Name                 | Startup (no cache) | Startup (with cache) | HMR    |
| -------------------- | ------------------ | -------------------- | ------ |
| Rspack CLI 2.4.0     | 1652ms🥇           | 1208ms🥈             | 76ms🥈 |
| Rsbuild 2.4.0        | 1771ms🥈           | 1155ms🥇             | 53ms🥇 |
| Vite 8.4.6           | 8908ms             | 3046ms               | 86ms🥉 |
| webpack 5.114.5      | 9339ms             | 7027ms               | 600ms  |
| Utoo 1.6.26          | 5555ms             | 2711ms🥉             | 88ms   |
| Parcel 3.0.0-alpha.5 | 5469ms🥉           | 3851ms               | 275ms  |

Build metrics:

| Name                 | Build (no cache) | Build (with cache) | Output size | Gzipped size |
| -------------------- | ---------------- | ------------------ | ----------- | ------------ |
| Rspack CLI 2.4.0     | 4551ms🥉         | 1649ms🥇           | 8454.4kB🥈  | 1134.5kB     |
| Rsbuild 2.4.0        | 5287ms           | 2178ms🥈           | 8515.5kB    | 1129.6kB🥉   |
| Vite 8.4.6           | 4288ms🥈         | 3942ms             | 8387.2kB🥇  | 1023.9kB🥈   |
| webpack 5.114.5      | 51047ms          | 16135ms            | 8463.2kB🥉  | 1140.9kB     |
| Utoo 1.6.26          | 39329ms          | 2973ms             | 8800.3kB    | 1012.0kB🥇   |
| Parcel 3.0.0-alpha.5 | 3014ms🥇         | 2867ms🥉           | 12514.9kB   | 1162.3kB     |

Dev memory (MiB):

| Name                 | Steady (no cache) | Steady (with cache) | Peak (no cache) | Peak (with cache) |
| -------------------- | ----------------- | ------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0     | 296.4             | 263.1               | 297.2🥉         | 265.4🥈           |
| Rsbuild 2.4.0        | 276.7🥉           | 245.4🥉             | 288.1🥈         | 247.2🥇           |
| Vite 8.4.6           | 247.4🥈           | 136.5🥈             | 1136.6          | 283.1             |
| webpack 5.114.5      | 778.2             | 735.1               | 888.8           | 782.3             |
| Utoo 1.6.26          | 180.1🥇           | 98.9🥇              | 503.3           | 272.2🥉           |
| Parcel 3.0.0-alpha.5 | 282.1             | 277.4               | 282.1🥇         | 277.5             |

Build memory (MiB):

| Name                 | Peak (no cache) | Peak (with cache) |
| -------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0     | 872.8🥉         | 666.5             |
| Rsbuild 2.4.0        | 854.8🥈         | 646.1🥉           |
| Vite 8.4.6           | 965.4           | 967.0             |
| webpack 5.114.5      | 3066.4          | 2053.5            |
| Utoo 1.6.26          | 2089.9          | 501.4🥇           |
| Parcel 3.0.0-alpha.5 | 628.2🥇         | 628.4🥈           |

</details>

---

### react-1k

A React app with 1,000 components and 1,500 modules from node_modules, using dynamic imports to simulate SPA.

```bash
CASE=react-1k pnpm benchmark
```

<!-- benchmark-chart:start -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/charts/react-1k-dark.svg">
  <img alt="react-1k" src="assets/charts/react-1k-light.svg" width="1040">
</picture>
<!-- benchmark-chart:end -->

<details>
<summary>Full benchmark data</summary>

Development metrics:

| Name                 | Startup (no cache) | Startup (with cache) | HMR    |
| -------------------- | ------------------ | -------------------- | ------ |
| Rspack CLI 2.4.0     | 821ms🥉            | 752ms                | 77ms🥉 |
| Rsbuild 2.4.0        | 964ms              | 713ms🥉              | 72ms🥈 |
| Vite 8.4.6           | 3121ms             | 3066ms               | 147ms  |
| webpack 5.114.5      | 6399ms             | 3799ms               | 259ms  |
| Farm 2.0.2           | 1384ms             | 961ms                | 254ms  |
| Parcel 3.0.0-alpha.5 | 728ms🥇            | 651ms🥈              | 182ms  |
| Utoo 1.6.26          | 2603ms             | 1172ms               | 81ms   |
| Bun 1.5.0            | 792ms🥈            | 614ms🥇              | 10ms🥇 |

Build metrics:

| Name                 | Build (no cache) | Build (with cache) | Output size | Gzipped size |
| -------------------- | ---------------- | ------------------ | ----------- | ------------ |
| Rspack CLI 2.4.0     | 497ms            | 241ms🥈            | 829.7kB🥉   | 228.6kB🥉    |
| Rsbuild 2.4.0        | 441ms            | 298ms              | 829.9kB     | 221.6kB🥇    |
| Vite 8.4.6           | 420ms🥉          | 391ms              | 808.2kB🥇   | 225.1kB🥈    |
| webpack 5.114.5      | 3545ms           | 1322ms             | 830.5kB     | 230.1kB      |
| Farm 2.0.2           | 1436ms           | 1393ms             | 992.9kB     | 254.2kB      |
| Parcel 3.0.0-alpha.5 | 267ms🥈          | 273ms🥉            | 1069.5kB    | 249.4kB      |
| Utoo 1.6.26          | 1750ms           | 335ms              | 868.4kB     | 244.3kB      |
| Bun 1.5.0            | 199ms🥇          | 196ms🥇            | 822.9kB🥈   | 240.7kB      |

Dev memory (MiB):

| Name                 | Steady (no cache) | Steady (with cache) | Peak (no cache) | Peak (with cache) |
| -------------------- | ----------------- | ------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0     | 230.4             | 192.5               | 232.3           | 195.1             |
| Rsbuild 2.4.0        | 189.0             | 181.9               | 189.0🥉         | 184.3🥉           |
| Vite 8.4.6           | 104.4🥉           | 101.7🥉             | 320.5           | 271.1             |
| webpack 5.114.5      | 628.2             | 651.0               | 735.6           | 711.7             |
| Farm 2.0.2           | 336.6             | 307.2               | 414.9           | 389.8             |
| Parcel 3.0.0-alpha.5 | 59.6🥇            | 56.0🥇              | 70.9🥇          | 66.8🥇            |
| Utoo 1.6.26          | 109.3             | 166.0               | 366.3           | 187.9             |
| Bun 1.5.0            | 63.9🥈            | 64.0🥈              | 143.9🥈         | 144.1🥈           |

Build memory (MiB):

| Name                 | Peak (no cache) | Peak (with cache) |
| -------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0     | 150.8           | 84.3🥈            |
| Rsbuild 2.4.0        | 145.0🥉         | 115.3             |
| Vite 8.4.6           | 158.9           | 164.7             |
| webpack 5.114.5      | 571.7           | 381.2             |
| Farm 2.0.2           | 245.7           | 231.4             |
| Parcel 3.0.0-alpha.5 | 68.6🥇          | 68.8🥇            |
| Utoo 1.6.26          | 303.4           | 121.6             |
| Bun 1.5.0            | 90.5🥈          | 97.3🥉            |

</details>

---

### react-5k

A React app with 5,000 components and 5,000 modules from node_modules, using dynamic imports to simulate SPA.

```bash
CASE=react-5k pnpm benchmark
```

<!-- benchmark-chart:start -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/charts/react-5k-dark.svg">
  <img alt="react-5k" src="assets/charts/react-5k-light.svg" width="1040">
</picture>
<!-- benchmark-chart:end -->

<details>
<summary>Full benchmark data</summary>

Development metrics:

| Name                 | Startup (no cache) | Startup (with cache) | HMR    |
| -------------------- | ------------------ | -------------------- | ------ |
| Rspack CLI 2.4.0     | 1476ms🥈           | 1012ms🥉             | 61ms🥇 |
| Rsbuild 2.4.0        | 926ms🥇            | 691ms🥇              | 62ms🥈 |
| Vite 8.4.6           | 4244ms             | 3250ms               | 126ms  |
| webpack 5.114.5      | 12363ms            | 8985ms               | 533ms  |
| Farm 2.0.2           | 1789ms             | 1255ms               | 269ms  |
| Parcel 3.0.0-alpha.5 | 1501ms🥉           | 1097ms               | 191ms  |
| Utoo 1.6.26          | 2626ms             | 878ms🥈              | 92ms🥉 |

Build metrics:

| Name                 | Build (no cache) | Build (with cache) | Output size | Gzipped size |
| -------------------- | ---------------- | ------------------ | ----------- | ------------ |
| Rspack CLI 2.4.0     | 1755ms           | 794ms🥉            | 2642.1kB    | 678.4kB🥈    |
| Rsbuild 2.4.0        | 1177ms🥈         | 643ms🥇            | 2584.6kB🥉  | 676.3kB🥇    |
| Vite 8.4.6           | 1208ms🥉         | 1006ms             | 2489.7kB🥇  | 689.6kB      |
| webpack 5.114.5      | 12029ms          | 3288ms             | 2656.5kB    | 681.4kB🥉    |
| Farm 2.0.2           | 6456ms           | 5124ms             | 3137.3kB    | 759.8kB      |
| Parcel 3.0.0-alpha.5 | 782ms🥇          | 669ms🥈            | 3560.4kB    | 790.2kB      |
| Utoo 1.6.26          | 8350ms           | 873ms              | 2550.8kB🥈  | 700.2kB      |

Dev memory (MiB):

| Name                 | Steady (no cache) | Steady (with cache) | Peak (no cache) | Peak (with cache) |
| -------------------- | ----------------- | ------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0     | 174.0             | 163.1               | 174.0🥉         | 165.1             |
| Rsbuild 2.4.0        | 157.0             | 149.2               | 157.2🥈         | 149.2🥈           |
| Vite 8.4.6           | 104.5🥉           | 87.2🥇              | 555.8           | 232.6             |
| webpack 5.114.5      | 1658.8            | 1288.8              | 1736.1          | 1525.8            |
| Farm 2.0.2           | 276.8             | 252.8               | 331.1           | 316.7             |
| Parcel 3.0.0-alpha.5 | 99.4🥈            | 108.1🥈             | 108.0🥇         | 108.1🥇           |
| Utoo 1.6.26          | 95.9🥇            | 147.2🥉             | 294.8           | 164.4🥉           |

Build memory (MiB):

| Name                 | Peak (no cache) | Peak (with cache) |
| -------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0     | 293.7🥈         | 251.3🥉           |
| Rsbuild 2.4.0        | 298.3🥉         | 261.7             |
| Vite 8.4.6           | 328.0           | 326.7             |
| webpack 5.114.5      | 1124.0          | 784.9             |
| Farm 2.0.2           | 522.2           | 511.7             |
| Parcel 3.0.0-alpha.5 | 158.5🥇         | 161.4🥇           |
| Utoo 1.6.26          | 763.6           | 228.1🥈           |

</details>

---

### react-10k

A React app with 10,000 components and 10,000 modules from node_modules, using dynamic imports to simulate SPA.

```bash
CASE=react-10k pnpm benchmark
```

<!-- benchmark-chart:start -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/charts/react-10k-dark.svg">
  <img alt="react-10k" src="assets/charts/react-10k-light.svg" width="1040">
</picture>
<!-- benchmark-chart:end -->

<details>
<summary>Full benchmark data</summary>

Development metrics:

| Name                 | Startup (no cache) | Startup (with cache) | HMR    |
| -------------------- | ------------------ | -------------------- | ------ |
| Rspack CLI 2.4.0     | 1025ms🥈           | 893ms🥈              | 77ms🥈 |
| Rsbuild 2.4.0        | 986ms🥇            | 712ms🥇              | 65ms🥇 |
| Vite 8.4.6           | 5525ms             | 4019ms               | 133ms  |
| webpack 5.114.5      | 16384ms            | 14594ms              | 1091ms |
| Farm 2.0.2           | 2618ms             | 1280ms               | 264ms  |
| Parcel 3.0.0-alpha.5 | 1649ms🥉           | 1430ms               | 188ms  |
| Utoo 1.6.26          | 2301ms             | 1166ms🥉             | 88ms🥉 |

Build metrics:

| Name                 | Build (no cache) | Build (with cache) | Output size | Gzipped size |
| -------------------- | ---------------- | ------------------ | ----------- | ------------ |
| Rspack CLI 2.4.0     | 1769ms🥉         | 817ms🥇            | 5479.0kB    | 1345.3kB🥈   |
| Rsbuild 2.4.0        | 2270ms           | 822ms🥈            | 5339.4kB🥉  | 1338.1kB🥇   |
| Vite 8.4.6           | 1734ms🥈         | 1460ms             | 5125.4kB🥇  | 1399.9kB     |
| webpack 5.114.5      | 15940ms          | 4612ms             | 5524.2kB    | 1359.4kB🥉   |
| Farm 2.0.2           | 10570ms          | 8240ms             | 6712.3kB    | 1550.0kB     |
| Parcel 3.0.0-alpha.5 | 1043ms🥇         | 975ms🥉            | 6800.3kB    | 1454.8kB     |
| Utoo 1.6.26          | 12519ms          | 1319ms             | 5237.0kB🥈  | 1411.3kB     |

Dev memory (MiB):

| Name                 | Steady (no cache) | Steady (with cache) | Peak (no cache) | Peak (with cache) |
| -------------------- | ----------------- | ------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0     | 200.7             | 198.6               | 204.7🥉         | 198.6             |
| Rsbuild 2.4.0        | 189.1             | 185.5               | 189.1🥈         | 185.5🥈           |
| Vite 8.4.6           | 122.3🥈           | 101.1🥇             | 882.3           | 281.1             |
| webpack 5.114.5      | 2464.4            | 2111.8              | 2793.4          | 2228.9            |
| Farm 2.0.2           | 354.1             | 320.3               | 412.7           | 386.2             |
| Parcel 3.0.0-alpha.5 | 167.8🥉           | 161.9🥈             | 174.4🥇         | 168.4🥇           |
| Utoo 1.6.26          | 113.2🥇           | 165.5🥉             | 373.6           | 188.2🥉           |

Build memory (MiB):

| Name                 | Peak (no cache) | Peak (with cache) |
| -------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0     | 522.9🥈         | 458.7🥉           |
| Rsbuild 2.4.0        | 531.6🥉         | 464.7             |
| Vite 8.4.6           | 538.3           | 543.1             |
| webpack 5.114.5      | 1758.5          | 1155.1            |
| Farm 2.0.2           | 983.0           | 942.8             |
| Parcel 3.0.0-alpha.5 | 284.6🥇         | 289.4🥇           |
| Utoo 1.6.26          | 1348.8          | 357.5🥈           |

</details>

---

### ui-components

A React app that imports UI components from several popular UI libraries.

Including [@mui/material](https://npmjs.com/package/@mui/material), [@radix-ui/themes](https://npmjs.com/package/@radix-ui/themes), [antd](https://npmjs.com/package/antd), [antd-mobile](https://npmjs.com/package/antd-mobile), [@chakra-ui/react](https://npmjs.com/package/@chakra-ui/react), [@fluentui/react](https://npmjs.com/package/@fluentui/react), [@headlessui/react](https://npmjs.com/package/@headlessui/react), [@mantine/core](https://npmjs.com/package/@mantine/core), [react-bootstrap](https://npmjs.com/package/react-bootstrap), [primereact](https://npmjs.com/package/primereact), [rsuite](https://npmjs.com/package/rsuite), [@arco-design/web-react](https://npmjs.com/package/@arco-design/web-react), [@coreui/react](https://npmjs.com/package/@coreui/react), [element-plus](https://npmjs.com/package/element-plus), [ant-design-vue](https://npmjs.com/package/ant-design-vue), [naive-ui](https://npmjs.com/package/naive-ui), [primevue](https://npmjs.com/package/primevue), [vant](https://npmjs.com/package/vant), and [vuetify](https://npmjs.com/package/vuetify).

```bash
CASE=ui-components pnpm benchmark
```

<!-- benchmark-chart:start -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/charts/ui-components-dark.svg">
  <img alt="ui-components" src="assets/charts/ui-components-light.svg" width="1040">
</picture>
<!-- benchmark-chart:end -->

<details>
<summary>Full benchmark data</summary>

Build metrics:

| Name             | Build (no cache) | Build (with cache) | Output size | Gzipped size |
| ---------------- | ---------------- | ------------------ | ----------- | ------------ |
| Rspack CLI 2.4.0 | 4064ms🥇         | 1078ms🥈           | 4996.3kB🥈  | 1456.3kB🥈   |
| Rsbuild 2.4.0    | 4728ms🥉         | 1423ms🥉           | 4996.8kB🥉  | 1456.5kB🥉   |
| Vite 8.4.6       | 4334ms🥈         | 5291ms             | 4986.9kB🥇  | 1454.6kB🥇   |
| webpack 5.114.5  | 22476ms          | 5472ms             | 5022.7kB    | 1460.0kB     |
| esbuild 0.28.2   | 7420ms           | 6820ms             | 6310.3kB    | 1832.4kB     |
| Farm 2.0.2       | 31250ms          | 16392ms            | 7246.7kB    | 2210.1kB     |
| Utoo 1.6.26      | 13173ms          | 1041ms🥇           | 5076.2kB    | 1483.3kB     |

Build memory (MiB):

| Name             | Peak (no cache) | Peak (with cache) |
| ---------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0 | 584.5🥇         | 350.2🥈           |
| Rsbuild 2.4.0    | 623.2🥈         | 378.2🥉           |
| Vite 8.4.6       | 913.8🥉         | 915.3             |
| webpack 5.114.5  | 1518.7          | 888.8             |
| esbuild 0.28.2   | 1355.3          | 1426.0            |
| Farm 2.0.2       | 3160.1          | 2058.3            |
| Utoo 1.6.26      | 919.8           | 243.5🥇           |

</details>

---

### popular-libs

A browser app that imports a small number of live exports from 50 popular,
modern frontend libraries to compare tree-shaking quality across bundlers.

It keeps the original React/Vue/state/data set and adds 30 more mainstream
frontend packages with ESM-friendly entry points where practical, including
[axios](https://npmjs.com/package/axios),
[dayjs](https://npmjs.com/package/dayjs),
[clsx](https://npmjs.com/package/clsx),
[tailwind-merge](https://npmjs.com/package/tailwind-merge),
[class-variance-authority](https://npmjs.com/package/class-variance-authority),
[i18next](https://npmjs.com/package/i18next),
[react-i18next](https://npmjs.com/package/react-i18next),
[vue-i18n](https://npmjs.com/package/vue-i18n),
[immer](https://npmjs.com/package/immer),
[swr](https://npmjs.com/package/swr),
[framer-motion](https://npmjs.com/package/framer-motion),
[three](https://npmjs.com/package/three),
[lucide-react](https://npmjs.com/package/lucide-react),
[@headlessui/react](https://npmjs.com/package/@headlessui/react),
[@headlessui/vue](https://npmjs.com/package/@headlessui/vue),
[@heroicons/react](https://npmjs.com/package/@heroicons/react),
[@heroicons/vue](https://npmjs.com/package/@heroicons/vue),
[@radix-ui/react-slot](https://npmjs.com/package/@radix-ui/react-slot),
[query-string](https://npmjs.com/package/query-string),
[mitt](https://npmjs.com/package/mitt),
[fuse.js](https://npmjs.com/package/fuse.js),
[idb](https://npmjs.com/package/idb),
[dexie](https://npmjs.com/package/dexie),
[ky](https://npmjs.com/package/ky),
[lit](https://npmjs.com/package/lit),
[xstate](https://npmjs.com/package/xstate),
[preact](https://npmjs.com/package/preact),
[solid-js](https://npmjs.com/package/solid-js),
[swiper](https://npmjs.com/package/swiper), and
[remeda](https://npmjs.com/package/remeda).

```bash
CASE=popular-libs pnpm benchmark
```

<!-- benchmark-chart:start -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/charts/popular-libs-dark.svg">
  <img alt="popular-libs" src="assets/charts/popular-libs-light.svg" width="1040">
</picture>
<!-- benchmark-chart:end -->

<details>
<summary>Full benchmark data</summary>

Build metrics:

| Name                 | Build (no cache) | Build (with cache) | Output size | Gzipped size |
| -------------------- | ---------------- | ------------------ | ----------- | ------------ |
| Rspack CLI 2.4.0     | 1377ms           | 227ms🥇            | 1843.8kB🥉  | 565.9kB🥉    |
| Rsbuild 2.4.0        | 1459ms           | 408ms🥉            | 1843.5kB🥈  | 565.8kB🥈    |
| Vite 8.4.6           | 1134ms           | 909ms              | 1852.4kB    | 568.3kB      |
| Rollup 4.71.1        | 8569ms           | 8539ms             | 1809.5kB🥇  | 556.9kB🥇    |
| Rolldown 1.6.0       | 830ms🥈          | 746ms              | 1882.1kB    | 571.4kB      |
| webpack 5.114.5      | 6039ms           | 1445ms             | 1850.1kB    | 567.5kB      |
| esbuild 0.28.2       | 1119ms🥉         | 992ms              | 2195.5kB    | 646.9kB      |
| Utoo 1.6.26          | 3847ms           | 338ms🥈            | 1934.7kB    | 594.9kB      |
| Parcel 3.0.0-alpha.5 | 681ms🥇          | 548ms              | 2503.6kB    | 722.1kB      |

Build memory (MiB):

| Name                 | Peak (no cache) | Peak (with cache) |
| -------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0     | 271.9🥈         | 105.2🥇           |
| Rsbuild 2.4.0        | 288.7🥉         | 131.8🥉           |
| Vite 8.4.6           | 379.6           | 380.7             |
| Rollup 4.71.1        | 1109.7          | 1161.8            |
| Rolldown 1.6.0       | 350.1           | 354.6             |
| webpack 5.114.5      | 705.8           | 391.3             |
| esbuild 0.28.2       | 446.6           | 405.6             |
| Utoo 1.6.26          | 377.6           | 117.8🥈           |
| Parcel 3.0.0-alpha.5 | 189.8🥇         | 191.8             |

</details>

---

## Metrics

| Name                     | Description                                                                            |
| ------------------------ | -------------------------------------------------------------------------------------- |
| **Startup (no cache)**   | Time from starting the dev server to page loaded                                       |
| **Startup (with cache)** | Time from starting the dev server to page loaded with cache                            |
| **HMR**                  | Time to HMR after changing a module                                                    |
| **Build (no cache)**     | Time taken to build the production bundles                                             |
| **Build (with cache)**   | Time taken to build the production bundles with cache                                  |
| **Memory steady**        | Dev server memory after 10 HMR updates and a fixed idle window, with and without cache |
| **Memory peak**          | Sampled peak memory during dev or a production build, with and without cache           |
| **Output size**          | Total size of the output bundle, minified with the configured minifier                 |
| **Gzipped size**         | Gzipped size of the output bundle, represents actual network transfer size             |

## Notes

- Build targets are `Chrome >= 93` or `es2022`.
- Minification is enabled in production for all tools.
- Source map is enabled in development and disabled in production for all tools.
- Benchmarks run on GitHub Actions with variable hardware, which may cause inconsistent results.

Tooling details:

- webpack is configured to use SWC instead of Babel / Terser.
- Vite uses Rolldown and Oxc.

## Run locally

To regenerate the charts from the current README tables without running benchmarks:

```bash
pnpm charts
```

Run the `benchmark.ts` script to get the results (requires Node.js >= 22):

```bash
# Run the benchmark for the react-5k case
pnpm benchmark

# Run the benchmark for the react-10k case
CASE=react-10k pnpm benchmark
```

If you want to start the project with the specified tool, try:

```bash
pnpm i # install dependencies

# Cd to the case directory
cd cases/react-5k
cd cases/react-10k
cd cases/popular-libs

# Dev server
pnpm start:rspack # Start Rspack
pnpm start:rsbuild # Start Rsbuild
pnpm start:webpack # Start webpack
pnpm start:vite # Start Vite
pnpm start:farm # Start Farm

# Build
pnpm build:rspack # Build Rspack
pnpm build:rsbuild # Build Rsbuild
pnpm build:webpack # Build webpack
pnpm build:vite # Build Vite
pnpm build:farm # Build Farm
```

### Options

Use `CASE` to switch the benchmark case:

```bash
CASE=react-1k pnpm benchmark
CASE=react-5k pnpm benchmark
CASE=react-10k pnpm benchmark
CASE=popular-libs pnpm benchmark
```

Use `TOOLS` to specify the build tools or bundlers:

```bash
# Run with all tools
TOOLS=all pnpm benchmark

# Run Rspack and Rsbuild
TOOLS=rspack,rsbuild pnpm benchmark
```

Use `RUN_TIMES` to specify the number of runs (defaults to `3`):

```bash
RUN_TIMES=3 pnpm benchmark
```

Use `WARMUP_TIMES` to specify the number of warmup runs (defaults to `2`):

```bash
WARMUP_TIMES=2 pnpm benchmark
```

Use `FARM=true` to run Farm:

```bash
FARM=true pnpm benchmark
```

## Credits

Forked from [farm-fe/performance-compare](https://github.com/farm-fe/performance-compare), thanks to the Farm team!

## Memory methodology

- Sample the command process tree every ~50 ms, excluding the browser and benchmark driver. Use macOS **physical footprint** (requires Xcode Command Line Tools) or Linux **RSS**; these metrics are not comparable across platforms.
- Measure timing and memory in separate passes, each with cold/warm caches and natural GC.
- **Dev steady:** load `/`, perform 10 root/leaf HMR updates, then idle for 5 seconds and take the median over 2 seconds. **Peak:** the largest sampled process-tree total during dev startup through this window, or during a build.
- Report **MiB** as the median across runs. Raw samples and summaries are saved in `results/` and uploaded as CI artifacts.
