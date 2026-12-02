# Build Tools Comparison

Benchmark comparing JavaScript bundlers and build tools ([Rspack](https://github.com/web-infra-dev/rspack), [Rsbuild](https://github.com/web-infra-dev/rsbuild), [webpack](https://github.com/webpack/webpack), [Vite](https://github.com/vitejs/vite), [Rolldown](https://github.com/rolldown/rolldown), [esbuild](https://github.com/evanw/esbuild), [Rollup](https://github.com/rollup/rollup), [Parcel](https://github.com/parcel-bundler/parcel), [Farm](https://github.com/farm-fe/farm), [Utoo](https://github.com/utooland/utoo) and [Bun](https://bun.com)) for dev server startup time, build performance and bundle size for applications with different module sizes.

## Results

See [metrics](#metrics) and [notes](#notes) for details.

> Data from [GitHub Actions](https://github.com/rstackjs/build-tools-performance/actions/runs/46654790070) (2026-12-01 UTC+8, benchmark commit `8453e654`). Memory uses macOS process-tree physical footprint.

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

| Name                 | Startup (no cache) | Startup (with cache) | HMR     |
| -------------------- | ------------------ | -------------------- | ------- |
| Rspack CLI 2.3.5     | 1904ms🥇           | 1657ms🥈             | 100ms🥇 |
| Rsbuild 2.3.7        | 2484ms🥈           | 1333ms🥇             | 107ms🥉 |
| Vite 8.3.8           | 9549ms             | 2841ms               | 127ms   |
| webpack 5.112.2      | 7210ms             | 3367ms               | 445ms   |
| Utoo 1.6.4           | 8055ms             | 2632ms🥉             | 100ms🥈 |
| Parcel 3.0.0-alpha.5 | 4085ms🥉           | 3606ms               | 257ms   |

Build metrics:

| Name                 | Build (no cache) | Build (with cache) | Output size | Gzipped size |
| -------------------- | ---------------- | ------------------ | ----------- | ------------ |
| Rspack CLI 2.3.5     | 7293ms🥉         | 2521ms🥇           | 8535.2kB🥈  | 1074.2kB     |
| Rsbuild 2.3.7        | 7624ms           | 2819ms🥈           | 8607.3kB    | 1067.7kB🥉   |
| Vite 8.3.8           | 4902ms🥈         | 3580ms🥉           | 8648.2kB    | 1040.8kB🥈   |
| webpack 5.112.2      | 42207ms          | 11012ms            | 8508.1kB🥇  | 1070.5kB     |
| Utoo 1.6.4           | 39212ms          | 5294ms             | 8582.0kB🥉  | 929.0kB🥇    |
| Parcel 3.0.0-alpha.5 | 3385ms🥇         | 4141ms             | 12262.0kB   | 1081.7kB     |

Dev memory (MiB):

| Name                 | Steady (no cache) | Steady (with cache) | Peak (no cache) | Peak (with cache) |
| -------------------- | ----------------- | ------------------- | --------------- | ----------------- |
| Rspack CLI 2.3.5     | 297.4🥉           | 286.5               | 357.5🥈         | 309.2             |
| Rsbuild 2.3.7        | 307.9             | 282.5               | 368.9🥉         | 309.0             |
| Vite 8.3.8           | 1790.0            | 266.8🥈             | 1858.3          | 274.1🥈           |
| webpack 5.112.2      | 800.2             | 744.7               | 909.0           | 838.4             |
| Utoo 1.6.4           | 245.3🥇           | 136.2🥇             | 552.6           | 279.1🥉           |
| Parcel 3.0.0-alpha.5 | 269.6🥈           | 267.2🥉             | 269.6🥇         | 268.5🥇           |

Build memory (MiB):

| Name                 | Peak (no cache) | Peak (with cache) |
| -------------------- | --------------- | ----------------- |
| Rspack CLI 2.3.5     | 1362.5🥉        | 730.0🥉           |
| Rsbuild 2.3.7        | 1336.4🥈        | 772.9             |
| Vite 8.3.8           | 1969.4          | 1958.3            |
| webpack 5.112.2      | 3117.8          | 2580.7            |
| Utoo 1.6.4           | 2275.3          | 486.3🥇           |
| Parcel 3.0.0-alpha.5 | 616.3🥇         | 615.8🥈           |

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
| Rspack CLI 2.3.5     | 1409ms🥉           | 1330ms               | 92ms🥈 |
| Rsbuild 2.3.7        | 1348ms🥈           | 1028ms🥈             | 107ms  |
| Vite 8.3.8           | 5687ms             | 5256ms               | 128ms  |
| webpack 5.112.2      | 6555ms             | 4853ms               | 408ms  |
| Farm 1.7.11          | 2272ms             | 1458ms               | 144ms  |
| Parcel 3.0.0-alpha.5 | 1275ms🥇           | 1100ms🥉             | 142ms  |
| Utoo 1.6.4           | 4498ms             | 1440ms               | 93ms🥉 |
| Bun 1.4.5            | 1571ms             | 983ms🥇              | 9ms🥇  |

Build metrics:

| Name                 | Build (no cache) | Build (with cache) | Output size | Gzipped size |
| -------------------- | ---------------- | ------------------ | ----------- | ------------ |
| Rspack CLI 2.3.5     | 817ms            | 400ms🥉            | 847.1kB     | 229.2kB🥉    |
| Rsbuild 2.3.7        | 798ms            | 415ms              | 846.5kB🥉   | 221.5kB🥇    |
| Vite 8.3.8           | 584ms🥉          | 756ms              | 825.8kB🥈   | 226.2kB🥈    |
| webpack 5.112.2      | 5313ms           | 2066ms             | 847.3kB     | 230.3kB      |
| Farm 1.7.11          | 2716ms           | 1234ms             | 1094.9kB    | 266.6kB      |
| Parcel 3.0.0-alpha.5 | 292ms🥈          | 334ms🥈            | 1068.7kB    | 249.2kB      |
| Utoo 1.6.4           | 3893ms           | 508ms              | 851.3kB     | 240.2kB      |
| Bun 1.4.5            | 242ms🥇          | 263ms🥇            | 822.1kB🥇   | 240.6kB      |

Dev memory (MiB):

| Name                 | Steady (no cache) | Steady (with cache) | Peak (no cache) | Peak (with cache) |
| -------------------- | ----------------- | ------------------- | --------------- | ----------------- |
| Rspack CLI 2.3.5     | 231.0             | 221.2               | 256.4           | 231.7             |
| Rsbuild 2.3.7        | 208.6             | 212.3               | 211.5🥉         | 212.3             |
| Vite 8.3.8           | 431.1             | 295.5               | 431.1           | 295.5             |
| webpack 5.112.2      | 688.4             | 688.7               | 845.5           | 775.7             |
| Farm 1.7.11          | 346.8             | 305.8               | 375.9           | 310.2             |
| Parcel 3.0.0-alpha.5 | 59.3🥈            | 58.3🥈              | 67.4🥇          | 69.6🥇            |
| Utoo 1.6.4           | 153.0🥉           | 179.9🥉             | 391.0           | 180.2🥉           |
| Bun 1.4.5            | 51.4🥇            | 50.9🥇              | 137.7🥈         | 137.6🥈           |

Build memory (MiB):

| Name                 | Peak (no cache) | Peak (with cache) |
| -------------------- | --------------- | ----------------- |
| Rspack CLI 2.3.5     | 184.7           | 114.9🥉           |
| Rsbuild 2.3.7        | 177.9🥉         | 139.5             |
| Vite 8.3.8           | 243.0           | 240.1             |
| webpack 5.112.2      | 588.0           | 427.9             |
| Farm 1.7.11          | 284.4           | 260.4             |
| Parcel 3.0.0-alpha.5 | 69.0🥇          | 69.6🥇            |
| Utoo 1.6.4           | 343.5           | 136.3             |
| Bun 1.4.5            | 85.7🥈          | 92.5🥈            |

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

| Name                 | Startup (no cache) | Startup (with cache) | HMR     |
| -------------------- | ------------------ | -------------------- | ------- |
| Rspack CLI 2.3.5     | 1633ms🥉           | 1098ms🥉             | 87ms🥇  |
| Rsbuild 2.3.7        | 1239ms🥇           | 1016ms🥇             | 87ms🥈  |
| Vite 8.3.8           | 5978ms             | 3787ms               | 138ms   |
| webpack 5.112.2      | 12973ms            | 12516ms              | 1306ms  |
| Farm 1.7.11          | 1725ms             | 1026ms🥈             | 130ms🥉 |
| Parcel 3.0.0-alpha.5 | 1440ms🥈           | 1616ms               | 192ms   |

Build metrics:

| Name                 | Build (no cache) | Build (with cache) | Output size | Gzipped size |
| -------------------- | ---------------- | ------------------ | ----------- | ------------ |
| Rspack CLI 2.3.5     | 2505ms           | 915ms🥇            | 2707.4kB🥉  | 682.3kB🥉    |
| Rsbuild 2.3.7        | 2330ms🥉         | 1085ms🥈           | 2639.1kB🥈  | 676.0kB🥇    |
| Vite 8.3.8           | 1640ms🥈         | 2013ms             | 2541.9kB🥇  | 693.8kB      |
| webpack 5.112.2      | 16517ms          | 5127ms             | 2710.7kB    | 682.2kB🥈    |
| Farm 1.7.11          | 7577ms           | 2669ms             | 3459.4kB    | 803.2kB      |
| Parcel 3.0.0-alpha.5 | 791ms🥇          | 1122ms🥉           | 3559.5kB    | 789.9kB      |

Dev memory (MiB):

| Name                 | Steady (no cache) | Steady (with cache) | Peak (no cache) | Peak (with cache) |
| -------------------- | ----------------- | ------------------- | --------------- | ----------------- |
| Rspack CLI 2.3.5     | 182.8🥉           | 180.2🥉             | 209.6🥉         | 184.4🥉           |
| Rsbuild 2.3.7        | 167.8🥈           | 163.1🥈             | 168.0🥈         | 164.8🥈           |
| Vite 8.3.8           | 663.9             | 237.6               | 670.1           | 237.6             |
| webpack 5.112.2      | 1828.4            | 1681.1              | 1867.7          | 1763.0            |
| Farm 1.7.11          | 348.4             | 319.4               | 354.8           | 322.4             |
| Parcel 3.0.0-alpha.5 | 101.5🥇           | 104.3🥇             | 104.0🥇         | 107.4🥇           |

Build memory (MiB):

| Name                 | Peak (no cache) | Peak (with cache) |
| -------------------- | --------------- | ----------------- |
| Rspack CLI 2.3.5     | 404.8🥈         | 252.5🥈           |
| Rsbuild 2.3.7        | 405.8🥉         | 266.6🥉           |
| Vite 8.3.8           | 621.8           | 629.6             |
| webpack 5.112.2      | 1143.9          | 927.8             |
| Farm 1.7.11          | 426.7           | 375.6             |
| Parcel 3.0.0-alpha.5 | 158.5🥇         | 160.0🥇           |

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

| Name             | Startup (no cache) | Startup (with cache) | HMR     |
| ---------------- | ------------------ | -------------------- | ------- |
| Rspack CLI 2.3.5 | 1203ms🥈           | 1117ms🥈             | 87ms🥇  |
| Rsbuild 2.3.7    | 793ms🥇            | 686ms🥇              | 101ms🥈 |
| Vite 8.3.8       | 5348ms🥉           | 3279ms🥉             | 137ms🥉 |
| webpack 5.112.2  | 16522ms            | 9542ms               | 1661ms  |

Build metrics:

| Name             | Build (no cache) | Build (with cache) | Output size | Gzipped size |
| ---------------- | ---------------- | ------------------ | ----------- | ------------ |
| Rspack CLI 2.3.5 | 2769ms🥉         | 1094ms🥇           | 5630.3kB🥉  | 1361.0kB🥈   |
| Rsbuild 2.3.7    | 2553ms🥈         | 1427ms🥈           | 5454.0kB🥈  | 1337.8kB🥇   |
| Vite 8.3.8       | 1828ms🥇         | 1764ms🥉           | 5232.5kB🥇  | 1407.5kB     |
| webpack 5.112.2  | 19684ms          | 5530ms             | 5638.2kB    | 1361.1kB🥉   |

Dev memory (MiB):

| Name             | Steady (no cache) | Steady (with cache) | Peak (no cache) | Peak (with cache) |
| ---------------- | ----------------- | ------------------- | --------------- | ----------------- |
| Rspack CLI 2.3.5 | 224.4🥈           | 217.7🥈             | 227.5🥈         | 226.5🥈           |
| Rsbuild 2.3.7    | 213.5🥇           | 207.4🥇             | 213.5🥇         | 207.5🥇           |
| Vite 8.3.8       | 1103.2🥉          | 284.5🥉             | 1127.4🥉        | 284.6🥉           |
| webpack 5.112.2  | 2900.1            | 2718.5              | 3380.4          | 2850.2            |

Build memory (MiB):

| Name             | Peak (no cache) | Peak (with cache) |
| ---------------- | --------------- | ----------------- |
| Rspack CLI 2.3.5 | 742.8🥇         | 412.3🥇           |
| Rsbuild 2.3.7    | 743.8🥈         | 431.8🥈           |
| Vite 8.3.8       | 1186.0🥉        | 1202.9🥉          |
| webpack 5.112.2  | 1739.4          | 1538.0            |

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
| Rspack CLI 2.3.5 | 5828ms🥈         | 1308ms🥇           | 4961.3kB🥈  | 1442.6kB🥈   |
| Rsbuild 2.3.7    | 6012ms🥉         | 1569ms🥉           | 4961.1kB🥇  | 1442.1kB🥇   |
| Vite 8.3.8       | 5799ms🥇         | 4634ms             | 4963.0kB🥉  | 1448.9kB     |
| webpack 5.112.2  | 26280ms          | 10806ms            | 4974.9kB    | 1443.9kB🥉   |
| esbuild 0.28.2   | 6141ms           | 8193ms             | 6178.5kB    | 1798.4kB     |
| Farm 1.7.11      | 20579ms          | 5865ms             | 8510.5kB    | 2907.9kB     |
| Utoo 1.6.4       | 17018ms          | 1326ms🥈           | 5006.5kB    | 1456.3kB     |

Build memory (MiB):

| Name             | Peak (no cache) | Peak (with cache) |
| ---------------- | --------------- | ----------------- |
| Rspack CLI 2.3.5 | 1049.2🥇        | 548.9🥈           |
| Rsbuild 2.3.7    | 1084.4🥈        | 575.1🥉           |
| Vite 8.3.8       | 1797.0          | 1765.9            |
| webpack 5.112.2  | 1823.4          | 1441.9            |
| esbuild 0.28.2   | 1345.1          | 1310.3            |
| Farm 1.7.11      | 1748.5          | 1384.8            |
| Utoo 1.6.4       | 1104.6🥉        | 246.7🥇           |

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
| Rspack CLI 2.3.5     | 1817ms           | 459ms🥇            | 1830.2kB    | 557.2kB🥉    |
| Rsbuild 2.3.7        | 2840ms           | 660ms🥉            | 1829.8kB🥉  | 557.1kB🥈    |
| Vite 8.3.8           | 1762ms           | 1780ms             | 1826.0kB🥈  | 558.2kB      |
| Rollup 4.68.3        | 12915ms          | 12714ms            | 1770.7kB🥇  | 545.4kB🥇    |
| Rolldown 1.3.2       | 1475ms🥉         | 1368ms             | 1857.4kB    | 561.2kB      |
| webpack 5.112.2      | 8500ms           | 2131ms             | 1850.1kB    | 565.6kB      |
| esbuild 0.28.2       | 1339ms🥈         | 1158ms             | 2147.7kB    | 631.6kB      |
| Farm 1.7.11          | 6641ms           | 2159ms             | 2326.6kB    | 778.8kB      |
| Utoo 1.6.4           | 5541ms           | 563ms🥈            | 1889.0kB    | 577.8kB      |
| Parcel 3.0.0-alpha.5 | 778ms🥇          | 709ms              | 2454.0kB    | 706.2kB      |

Build memory (MiB):

| Name                 | Peak (no cache) | Peak (with cache) |
| -------------------- | --------------- | ----------------- |
| Rspack CLI 2.3.5     | 362.4🥈         | 198.2🥉           |
| Rsbuild 2.3.7        | 367.7🥉         | 210.8             |
| Vite 8.3.8           | 545.3           | 543.8             |
| Rollup 4.68.3        | 1186.8          | 1154.7            |
| Rolldown 1.3.2       | 537.9           | 528.8             |
| webpack 5.112.2      | 750.8           | 413.0             |
| esbuild 0.28.2       | 428.7           | 432.7             |
| Farm 1.7.11          | 577.9           | 513.7             |
| Utoo 1.6.4           | 422.4           | 129.0🥇           |
| Parcel 3.0.0-alpha.5 | 189.2🥇         | 188.6🥈           |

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
