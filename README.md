# Build Tools Comparison

Benchmark comparing JavaScript bundlers and build tools ([Rspack](https://github.com/web-infra-dev/rspack), [Rsbuild](https://github.com/web-infra-dev/rsbuild), [webpack](https://github.com/webpack/webpack), [Vite](https://github.com/vitejs/vite), [Rolldown](https://github.com/rolldown/rolldown), [esbuild](https://github.com/evanw/esbuild), [Rollup](https://github.com/rollup/rollup), [Parcel](https://github.com/parcel-bundler/parcel), [Farm](https://github.com/farm-fe/farm), [Utoo](https://github.com/utooland/utoo) and [Bun](https://bun.com)) for dev server startup time, build performance and bundle size for applications with different module sizes.

## Results

See [metrics](#metrics) and [notes](#notes) for details.

> Data from [GitHub Actions](https://github.com/rstackjs/build-tools-performance/actions/runs/49989458677) (2026-12-17 UTC+8, benchmark commit `a02eb3d7`). Memory uses macOS process-tree physical footprint.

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

| Name                    | Startup (no cache) | Startup (with cache) | HMR     |
| ----------------------- | ------------------ | -------------------- | ------- |
| Rspack CLI 2.4.0-beta.0 | 2353ms🥇           | 1656ms🥇             | 103ms🥉 |
| Rsbuild 2.4.0-beta.0    | 2452ms🥈           | 2291ms🥈             | 85ms🥇  |
| Vite 8.3.8              | 9755ms             | 3573ms               | 133ms   |
| webpack 5.112.2         | 8052ms             | 4650ms               | 453ms   |
| Utoo 1.6.12             | 6254ms             | 2941ms🥉             | 95ms🥈  |
| Parcel 3.0.0-alpha.5    | 3918ms🥉           | 3027ms               | 264ms   |

Build metrics:

| Name                    | Build (no cache) | Build (with cache) | Output size | Gzipped size |
| ----------------------- | ---------------- | ------------------ | ----------- | ------------ |
| Rspack CLI 2.4.0-beta.0 | 7018ms🥉         | 2434ms🥇           | 8361.1kB🥇  | 1106.7kB     |
| Rsbuild 2.4.0-beta.0    | 6922ms🥈         | 4582ms🥉           | 8429.0kB🥈  | 1104.6kB🥉   |
| Vite 8.3.8              | 7695ms           | 5803ms             | 8699.9kB    | 1064.7kB🥈   |
| webpack 5.112.2         | 66601ms          | 16961ms            | 8662.4kB🥉  | 1120.5kB     |
| Utoo 1.6.12             | 35303ms          | 4823ms             | 8697.3kB    | 981.9kB🥇    |
| Parcel 3.0.0-alpha.5    | 3348ms🥇         | 3459ms🥈           | 12390.4kB   | 1127.1kB     |

Dev memory (MiB):

| Name                    | Steady (no cache) | Steady (with cache) | Peak (no cache) | Peak (with cache) |
| ----------------------- | ----------------- | ------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0-beta.0 | 311.7🥉           | 310.9               | 316.2🥉         | 311.2             |
| Rsbuild 2.4.0-beta.0    | 314.5             | 285.6               | 314.5🥈         | 285.6             |
| Vite 8.3.8              | 1384.4            | 271.3🥉             | 1711.8          | 271.4🥈           |
| webpack 5.112.2         | 781.4             | 773.7               | 874.7           | 887.5             |
| Utoo 1.6.12             | 189.6🥇           | 128.8🥇             | 516.7           | 279.6🥉           |
| Parcel 3.0.0-alpha.5    | 270.8🥈           | 270.5🥈             | 270.8🥇         | 270.5🥇           |

Build memory (MiB):

| Name                    | Peak (no cache) | Peak (with cache) |
| ----------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0-beta.0 | 966.1🥉         | 734.2             |
| Rsbuild 2.4.0-beta.0    | 944.1🥈         | 714.5🥉           |
| Vite 8.3.8              | 1978.9          | 1990.8            |
| webpack 5.112.2         | 3178.8          | 2492.2            |
| Utoo 1.6.12             | 2094.9          | 503.7🥇           |
| Parcel 3.0.0-alpha.5    | 617.5🥇         | 617.3🥈           |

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

| Name                    | Startup (no cache) | Startup (with cache) | HMR    |
| ----------------------- | ------------------ | -------------------- | ------ |
| Rspack CLI 2.4.0-beta.0 | 1398ms             | 1378ms               | 91ms   |
| Rsbuild 2.4.0-beta.0    | 1216ms🥉           | 1098ms               | 71ms🥈 |
| Vite 8.3.8              | 4914ms             | 5473ms               | 141ms  |
| webpack 5.112.2         | 6294ms             | 4607ms               | 408ms  |
| Farm 1.7.11             | 1862ms             | 944ms🥉              | 149ms  |
| Parcel 3.0.0-alpha.5    | 993ms🥈            | 750ms🥇              | 149ms  |
| Utoo 1.6.12             | 4553ms             | 1983ms               | 85ms🥉 |
| Bun 1.4.5               | 897ms🥇            | 844ms🥈              | 10ms🥇 |

Build metrics:

| Name                    | Build (no cache) | Build (with cache) | Output size | Gzipped size |
| ----------------------- | ---------------- | ------------------ | ----------- | ------------ |
| Rspack CLI 2.4.0-beta.0 | 688ms            | 278ms🥈            | 828.9kB🥉   | 228.3kB🥉    |
| Rsbuild 2.4.0-beta.0    | 540ms🥉          | 332ms🥉            | 829.2kB     | 221.3kB🥇    |
| Vite 8.3.8              | 592ms            | 723ms              | 825.8kB🥈   | 226.2kB🥈    |
| webpack 5.112.2         | 4383ms           | 1576ms             | 847.3kB     | 230.3kB      |
| Farm 1.7.11             | 1982ms           | 1068ms             | 1094.9kB    | 266.6kB      |
| Parcel 3.0.0-alpha.5    | 354ms🥈          | 343ms              | 1068.7kB    | 249.2kB      |
| Utoo 1.6.12             | 2397ms           | 436ms              | 867.3kB     | 243.9kB      |
| Bun 1.4.5               | 204ms🥇          | 233ms🥇            | 822.1kB🥇   | 240.6kB      |

Dev memory (MiB):

| Name                    | Steady (no cache) | Steady (with cache) | Peak (no cache) | Peak (with cache) |
| ----------------------- | ----------------- | ------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0-beta.0 | 225.5             | 227.4               | 237.7           | 229.6             |
| Rsbuild 2.4.0-beta.0    | 197.3             | 190.1               | 198.5🥉         | 191.1             |
| Vite 8.3.8              | 431.5             | 283.1               | 431.5           | 283.1             |
| webpack 5.112.2         | 697.8             | 709.8               | 865.6           | 779.3             |
| Farm 1.7.11             | 351.3             | 311.5               | 373.1           | 312.6             |
| Parcel 3.0.0-alpha.5    | 60.4🥈            | 57.3🥈              | 69.3🥇          | 67.0🥇            |
| Utoo 1.6.12             | 121.6🥉           | 183.1🥉             | 385.2           | 183.7🥉           |
| Bun 1.4.5               | 51.3🥇            | 50.9🥇              | 139.7🥈         | 141.6🥈           |

Build memory (MiB):

| Name                    | Peak (no cache) | Peak (with cache) |
| ----------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0-beta.0 | 152.1🥉         | 118.4🥉           |
| Rsbuild 2.4.0-beta.0    | 156.4           | 127.7             |
| Vite 8.3.8              | 243.2           | 244.3             |
| webpack 5.112.2         | 582.2           | 428.7             |
| Farm 1.7.11             | 285.0           | 258.0             |
| Parcel 3.0.0-alpha.5    | 69.8🥇          | 69.0🥇            |
| Utoo 1.6.12             | 304.4           | 123.7             |
| Bun 1.4.5               | 90.1🥈          | 85.1🥈            |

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

| Name                    | Startup (no cache) | Startup (with cache) | HMR     |
| ----------------------- | ------------------ | -------------------- | ------- |
| Rspack CLI 2.4.0-beta.0 | 959ms🥈            | 872ms🥈              | 81ms🥈  |
| Rsbuild 2.4.0-beta.0    | 875ms🥇            | 634ms🥇              | 64ms🥇  |
| Vite 8.3.8              | 4842ms             | 3307ms               | 138ms🥉 |
| webpack 5.112.2         | 14573ms            | 11658ms              | 1598ms  |
| Farm 1.7.11             | 1205ms🥉           | 897ms🥉              | 151ms   |
| Parcel 3.0.0-alpha.5    | 1382ms             | 1251ms               | 167ms   |

Build metrics:

| Name                    | Build (no cache) | Build (with cache) | Output size | Gzipped size |
| ----------------------- | ---------------- | ------------------ | ----------- | ------------ |
| Rspack CLI 2.4.0-beta.0 | 1396ms🥉         | 623ms🥇            | 2641.3kB🥉  | 678.2kB🥈    |
| Rsbuild 2.4.0-beta.0    | 1278ms🥈         | 753ms🥈            | 2583.8kB🥈  | 676.0kB🥇    |
| Vite 8.3.8              | 1630ms           | 1255ms             | 2541.9kB🥇  | 693.8kB      |
| webpack 5.112.2         | 15225ms          | 3727ms             | 2710.7kB    | 682.2kB🥉    |
| Farm 1.7.11             | 4854ms           | 1971ms             | 3459.4kB    | 803.2kB      |
| Parcel 3.0.0-alpha.5    | 797ms🥇          | 781ms🥉            | 3559.5kB    | 789.9kB      |

Dev memory (MiB):

| Name                    | Steady (no cache) | Steady (with cache) | Peak (no cache) | Peak (with cache) |
| ----------------------- | ----------------- | ------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0-beta.0 | 181.1🥉           | 175.8🥉             | 188.4🥉         | 180.7🥉           |
| Rsbuild 2.4.0-beta.0    | 168.6🥈           | 157.2🥈             | 168.6🥈         | 157.2🥈           |
| Vite 8.3.8              | 681.0             | 239.4               | 696.6           | 239.5             |
| webpack 5.112.2         | 1236.0            | 1814.0              | 1951.4          | 1904.8            |
| Farm 1.7.11             | 356.3             | 321.3               | 370.9           | 322.9             |
| Parcel 3.0.0-alpha.5    | 106.4🥇           | 104.2🥇             | 108.1🥇         | 112.1🥇           |

Build memory (MiB):

| Name                    | Peak (no cache) | Peak (with cache) |
| ----------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0-beta.0 | 318.6🥈         | 274.0🥈           |
| Rsbuild 2.4.0-beta.0    | 322.9🥉         | 289.0🥉           |
| Vite 8.3.8              | 626.5           | 627.4             |
| webpack 5.112.2         | 1125.0          | 928.5             |
| Farm 1.7.11             | 431.9           | 378.6             |
| Parcel 3.0.0-alpha.5    | 159.0🥇         | 161.0🥇           |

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

| Name                    | Startup (no cache) | Startup (with cache) | HMR     |
| ----------------------- | ------------------ | -------------------- | ------- |
| Rspack CLI 2.4.0-beta.0 | 2101ms🥈           | 1871ms🥈             | 100ms🥈 |
| Rsbuild 2.4.0-beta.0    | 1446ms🥇           | 1264ms🥇             | 80ms🥇  |
| Vite 8.3.8              | 11850ms🥉          | 8533ms🥉             | 131ms🥉 |
| webpack 5.112.2         | 35856ms            | 21075ms              | 4252ms  |

Build metrics:

| Name                    | Build (no cache) | Build (with cache) | Output size | Gzipped size |
| ----------------------- | ---------------- | ------------------ | ----------- | ------------ |
| Rspack CLI 2.4.0-beta.0 | 3238ms🥇         | 2376ms🥈           | 5478.2kB🥉  | 1345.1kB🥈   |
| Rsbuild 2.4.0-beta.0    | 3436ms🥈         | 1860ms🥇           | 5338.6kB🥈  | 1337.8kB🥇   |
| Vite 8.3.8              | 3813ms🥉         | 3085ms🥉           | 5232.5kB🥇  | 1407.5kB     |
| webpack 5.112.2         | 31010ms          | 9130ms             | 5638.2kB    | 1361.1kB🥉   |

Dev memory (MiB):

| Name                    | Steady (no cache) | Steady (with cache) | Peak (no cache) | Peak (with cache) |
| ----------------------- | ----------------- | ------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0-beta.0 | 243.8🥈           | 226.1🥈             | 247.6🥈         | 247.2🥈           |
| Rsbuild 2.4.0-beta.0    | 202.4🥇           | 216.8🥇             | 202.4🥇         | 219.2🥇           |
| Vite 8.3.8              | 675.2🥉           | 283.8🥉             | 1087.2🥉        | 290.8🥉           |
| webpack 5.112.2         | 2834.4            | 2731.0              | 3022.5          | 2840.9            |

Build memory (MiB):

| Name                    | Peak (no cache) | Peak (with cache) |
| ----------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0-beta.0 | 568.5🥇         | 481.8🥇           |
| Rsbuild 2.4.0-beta.0    | 593.7🥈         | 509.4🥈           |
| Vite 8.3.8              | 1160.8🥉        | 1167.1🥉          |
| webpack 5.112.2         | 1789.3          | 1496.6            |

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

| Name                    | Build (no cache) | Build (with cache) | Output size | Gzipped size |
| ----------------------- | ---------------- | ------------------ | ----------- | ------------ |
| Rspack CLI 2.4.0-beta.0 | 4767ms🥈         | 1729ms🥈           | 4930.6kB🥇  | 1434.3kB🥇   |
| Rsbuild 2.4.0-beta.0    | 4518ms🥇         | 3797ms🥉           | 4931.1kB🥈  | 1434.5kB🥈   |
| Vite 8.3.8              | 5419ms🥉         | 5732ms             | 4963.0kB🥉  | 1448.9kB     |
| webpack 5.112.2         | 24762ms          | 13140ms            | 4974.9kB    | 1443.9kB🥉   |
| esbuild 0.28.2          | 6353ms           | 6101ms             | 6178.5kB    | 1798.4kB     |
| Farm 1.7.11             | 22899ms          | 7570ms             | 8510.6kB    | 2907.7kB     |
| Utoo 1.6.12             | 15015ms          | 1066ms🥇           | 5006.7kB    | 1460.9kB     |

Build memory (MiB):

| Name                    | Peak (no cache) | Peak (with cache) |
| ----------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0-beta.0 | 617.5🥇         | 437.3🥈           |
| Rsbuild 2.4.0-beta.0    | 660.4🥈         | 663.8🥉           |
| Vite 8.3.8              | 1783.8          | 1785.3            |
| webpack 5.112.2         | 1804.0          | 1453.9            |
| esbuild 0.28.2          | 1334.8          | 1329.0            |
| Farm 1.7.11             | 1715.1          | 1390.0            |
| Utoo 1.6.12             | 925.5🥉         | 240.1🥇           |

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

| Name                    | Build (no cache) | Build (with cache) | Output size | Gzipped size |
| ----------------------- | ---------------- | ------------------ | ----------- | ------------ |
| Rspack CLI 2.4.0-beta.0 | 1531ms           | 350ms🥇            | 1820.3kB🥉  | 555.0kB🥈    |
| Rsbuild 2.4.0-beta.0    | 1786ms           | 423ms🥈            | 1820.0kB🥈  | 555.0kB🥉    |
| Vite 8.3.8              | 1302ms🥉         | 1176ms             | 1828.9kB    | 559.3kB      |
| Rollup 4.68.3           | 11570ms          | 10457ms            | 1773.7kB🥇  | 546.5kB🥇    |
| Rolldown 1.3.2          | 1304ms           | 1484ms             | 1860.4kB    | 562.4kB      |
| webpack 5.112.2         | 8474ms           | 1973ms             | 1852.9kB    | 566.8kB      |
| esbuild 0.28.2          | 967ms🥈          | 1117ms             | 2150.7kB    | 632.8kB      |
| Farm 1.7.11             | 5306ms           | 1577ms             | 2329.5kB    | 781.6kB      |
| Utoo 1.6.12             | 5485ms           | 467ms🥉            | 1891.9kB    | 581.9kB      |
| Parcel 3.0.0-alpha.5    | 709ms🥇          | 593ms              | 2456.8kB    | 707.4kB      |

Build memory (MiB):

| Name                    | Peak (no cache) | Peak (with cache) |
| ----------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0-beta.0 | 287.1🥈         | 133.9🥈           |
| Rsbuild 2.4.0-beta.0    | 305.3🥉         | 258.8             |
| Vite 8.3.8              | 558.7           | 536.9             |
| Rollup 4.68.3           | 1173.6          | 1251.2            |
| Rolldown 1.3.2          | 531.0           | 538.3             |
| webpack 5.112.2         | 768.9           | 413.1             |
| esbuild 0.28.2          | 441.9           | 428.6             |
| Farm 1.7.11             | 595.9           | 513.2             |
| Utoo 1.6.12             | 372.6           | 117.0🥇           |
| Parcel 3.0.0-alpha.5    | 187.0🥇         | 188.1🥉           |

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
