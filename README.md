# Build Tools Comparison

Benchmark comparing JavaScript bundlers and build tools ([Rspack](https://github.com/web-infra-dev/rspack), [Rsbuild](https://github.com/web-infra-dev/rsbuild), [webpack](https://github.com/webpack/webpack), [Vite](https://github.com/vitejs/vite), [Rolldown](https://github.com/rolldown/rolldown), [esbuild](https://github.com/evanw/esbuild), [Rollup](https://github.com/rollup/rollup), [Parcel](https://github.com/parcel-bundler/parcel), [Farm](https://github.com/farm-fe/farm), [Utoo](https://github.com/utooland/utoo) and [Bun](https://bun.com)) for dev server startup time, build performance and bundle size for applications with different module sizes.

## Results

See [metrics](#metrics) and [notes](#notes) for details.

> Data from [GitHub Actions](https://github.com/rstackjs/build-tools-performance/actions/runs/51263990743) (2026-12-23 UTC+8, benchmark commit `63e94026`). Memory uses macOS process-tree physical footprint.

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

| Name                  | Startup (no cache) | Startup (with cache) | HMR    |
| --------------------- | ------------------ | -------------------- | ------ |
| Rspack CLI 2.4.0-rc.0 | 2178ms🥈           | 1738ms🥈             | 97ms🥉 |
| Rsbuild 2.4.0-rc.0    | 1632ms🥇           | 1327ms🥇             | 77ms🥇 |
| Vite 8.4.4            | 8931ms             | 2363ms               | 131ms  |
| webpack 5.114.0       | 9321ms             | 3980ms               | 482ms  |
| Utoo 1.6.22           | 4711ms             | 1844ms🥉             | 89ms🥈 |
| Parcel 3.0.0-alpha.5  | 3486ms🥉           | 3394ms               | 262ms  |

Build metrics:

| Name                  | Build (no cache) | Build (with cache) | Output size | Gzipped size |
| --------------------- | ---------------- | ------------------ | ----------- | ------------ |
| Rspack CLI 2.4.0-rc.0 | 5137ms           | 2142ms🥈           | 8430.7kB🥇  | 1125.9kB     |
| Rsbuild 2.4.0-rc.0    | 5069ms🥉         | 1801ms🥇           | 8498.4kB🥉  | 1123.8kB🥉   |
| Vite 8.4.4            | 4601ms🥈         | 2935ms             | 8476.4kB🥈  | 1046.8kB🥈   |
| webpack 5.114.0       | 35419ms          | 15822ms            | 8738.0kB    | 1140.8kB     |
| Utoo 1.6.22           | 25964ms          | 3265ms             | 8764.6kB    | 1000.2kB🥇   |
| Parcel 3.0.0-alpha.5  | 2909ms🥇         | 2720ms🥉           | 12471.4kB   | 1148.2kB     |

Dev memory (MiB):

| Name                  | Steady (no cache) | Steady (with cache) | Peak (no cache) | Peak (with cache) |
| --------------------- | ----------------- | ------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0-rc.0 | 284.8             | 271.4               | 297.2🥈         | 271.4🥈           |
| Rsbuild 2.4.0-rc.0    | 275.3🥉           | 255.8🥉             | 298.0🥉         | 284.1             |
| Vite 8.4.4            | 254.1🥈           | 132.6🥇             | 1469.9          | 259.2🥇           |
| webpack 5.114.0       | 770.6             | 696.7               | 880.6           | 850.8             |
| Utoo 1.6.22           | 153.4🥇           | 234.4🥈             | 493.5           | 272.4🥉           |
| Parcel 3.0.0-alpha.5  | 277.5             | 279.9               | 278.1🥇         | 280.5             |

Build memory (MiB):

| Name                  | Peak (no cache) | Peak (with cache) |
| --------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0-rc.0 | 930.7🥉         | 718.4             |
| Rsbuild 2.4.0-rc.0    | 914.8🥈         | 703.5🥉           |
| Vite 8.4.4            | 1434.0          | 1422.0            |
| webpack 5.114.0       | 3176.2          | 2026.1            |
| Utoo 1.6.22           | 2084.0          | 502.7🥇           |
| Parcel 3.0.0-alpha.5  | 624.2🥇         | 626.4🥈           |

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

| Name                  | Startup (no cache) | Startup (with cache) | HMR    |
| --------------------- | ------------------ | -------------------- | ------ |
| Rspack CLI 2.4.0-rc.0 | 1652ms             | 1185ms               | 100ms  |
| Rsbuild 2.4.0-rc.0    | 1226ms🥇           | 1154ms🥉             | 82ms🥉 |
| Vite 8.4.4            | 6517ms             | 6807ms               | 140ms  |
| webpack 5.114.0       | 7485ms             | 6680ms               | 425ms  |
| Farm 1.7.11           | 2246ms             | 1247ms               | 138ms  |
| Parcel 3.0.0-alpha.5  | 1469ms🥈           | 895ms🥈              | 177ms  |
| Utoo 1.6.22           | 4464ms             | 1305ms               | 81ms🥈 |
| Bun 1.5.0             | 1572ms🥉           | 815ms🥇              | 7ms🥇  |

Build metrics:

| Name                  | Build (no cache) | Build (with cache) | Output size | Gzipped size |
| --------------------- | ---------------- | ------------------ | ----------- | ------------ |
| Rspack CLI 2.4.0-rc.0 | 680ms            | 284ms🥈            | 829.7kB🥉   | 228.6kB🥉    |
| Rsbuild 2.4.0-rc.0    | 799ms            | 400ms🥉            | 830.0kB     | 221.6kB🥇    |
| Vite 8.4.4            | 637ms🥉          | 655ms              | 809.4kB🥇   | 225.4kB🥈    |
| webpack 5.114.0       | 5735ms           | 2241ms             | 847.6kB     | 230.4kB      |
| Farm 1.7.11           | 2684ms           | 1988ms             | 1095.7kB    | 269.3kB      |
| Parcel 3.0.0-alpha.5  | 415ms🥈          | 468ms              | 1069.5kB    | 249.4kB      |
| Utoo 1.6.22           | 2696ms           | 465ms              | 868.4kB     | 244.3kB      |
| Bun 1.5.0             | 238ms🥇          | 225ms🥇            | 822.9kB🥈   | 240.7kB      |

Dev memory (MiB):

| Name                  | Steady (no cache) | Steady (with cache) | Peak (no cache) | Peak (with cache) |
| --------------------- | ----------------- | ------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0-rc.0 | 208.8             | 207.9               | 212.9           | 212.3             |
| Rsbuild 2.4.0-rc.0    | 199.3             | 188.6               | 199.3🥉         | 190.6             |
| Vite 8.4.4            | 110.8             | 102.7🥉             | 313.1           | 274.3             |
| webpack 5.114.0       | 647.4             | 616.5               | 731.4           | 732.8             |
| Farm 1.7.11           | 257.9             | 202.4               | 377.2           | 307.6             |
| Parcel 3.0.0-alpha.5  | 60.0🥇            | 61.4🥇              | 69.4🥇          | 70.9🥇            |
| Utoo 1.6.22           | 108.0🥉           | 164.0               | 359.7           | 175.3🥉           |
| Bun 1.5.0             | 64.0🥈            | 64.2🥈              | 144.4🥈         | 144.7🥈           |

Build memory (MiB):

| Name                  | Peak (no cache) | Peak (with cache) |
| --------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0-rc.0 | 150.5🥉         | 102.2🥈           |
| Rsbuild 2.4.0-rc.0    | 152.5           | 122.8             |
| Vite 8.4.4            | 190.0           | 192.4             |
| webpack 5.114.0       | 571.8           | 391.5             |
| Farm 1.7.11           | 285.3           | 257.4             |
| Parcel 3.0.0-alpha.5  | 69.0🥇          | 68.9🥇            |
| Utoo 1.6.22           | 303.3           | 122.9             |
| Bun 1.5.0             | 109.0🥈         | 102.9🥉           |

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

| Name                  | Startup (no cache) | Startup (with cache) | HMR    |
| --------------------- | ------------------ | -------------------- | ------ |
| Rspack CLI 2.4.0-rc.0 | 938ms🥈            | 706ms🥉              | 71ms🥈 |
| Rsbuild 2.4.0-rc.0    | 923ms🥇            | 620ms🥈              | 66ms🥇 |
| Vite 8.4.4            | 4337ms             | 3309ms               | 140ms  |
| webpack 5.114.0       | 10848ms            | 7220ms               | 1084ms |
| Farm 1.7.11           | 1309ms             | 619ms🥇              | 119ms  |
| Parcel 3.0.0-alpha.5  | 1270ms🥉           | 1853ms               | 193ms  |
| Utoo 1.6.22           | 2330ms             | 1026ms               | 86ms🥉 |

Build metrics:

| Name                  | Build (no cache) | Build (with cache) | Output size | Gzipped size |
| --------------------- | ---------------- | ------------------ | ----------- | ------------ |
| Rspack CLI 2.4.0-rc.0 | 1167ms🥉         | 555ms🥇            | 2642.1kB    | 678.4kB🥈    |
| Rsbuild 2.4.0-rc.0    | 1350ms           | 695ms              | 2584.6kB🥉  | 676.3kB🥇    |
| Vite 8.4.4            | 1128ms🥈         | 907ms              | 2490.3kB🥇  | 689.7kB      |
| webpack 5.114.0       | 10569ms          | 3373ms             | 2711.8kB    | 682.5kB🥉    |
| Farm 1.7.11           | 5303ms           | 2043ms             | 3460.2kB    | 812.3kB      |
| Parcel 3.0.0-alpha.5  | 771ms🥇          | 608ms🥈            | 3560.4kB    | 790.2kB      |
| Utoo 1.6.22           | 7378ms           | 690ms🥉            | 2550.8kB🥈  | 700.2kB      |

Dev memory (MiB):

| Name                  | Steady (no cache) | Steady (with cache) | Peak (no cache) | Peak (with cache) |
| --------------------- | ----------------- | ------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0-rc.0 | 182.1             | 167.5               | 185.7🥉         | 170.6             |
| Rsbuild 2.4.0-rc.0    | 163.4             | 157.6               | 166.0🥈         | 157.9🥈           |
| Vite 8.4.4            | 103.1🥈           | 91.0🥇              | 635.1           | 240.5             |
| webpack 5.114.0       | 1031.9            | 1597.4              | 1864.1          | 1692.7            |
| Farm 1.7.11           | 232.2             | 199.3               | 349.5           | 321.6             |
| Parcel 3.0.0-alpha.5  | 107.0🥉           | 103.5🥈             | 107.3🥇         | 107.9🥇           |
| Utoo 1.6.22           | 93.2🥇            | 143.9🥉             | 285.8           | 161.2🥉           |

Build memory (MiB):

| Name                  | Peak (no cache) | Peak (with cache) |
| --------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0-rc.0 | 316.5🥈         | 266.5🥉           |
| Rsbuild 2.4.0-rc.0    | 317.3🥉         | 278.0             |
| Vite 8.4.4            | 428.5           | 434.5             |
| webpack 5.114.0       | 1144.0          | 805.8             |
| Farm 1.7.11           | 429.2           | 380.6             |
| Parcel 3.0.0-alpha.5  | 159.4🥇         | 158.6🥇           |
| Utoo 1.6.22           | 761.4           | 227.9🥈           |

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

| Name                  | Startup (no cache) | Startup (with cache) | HMR    |
| --------------------- | ------------------ | -------------------- | ------ |
| Rspack CLI 2.4.0-rc.0 | 1135ms🥇           | 919ms🥇              | 86ms🥈 |
| Rsbuild 2.4.0-rc.0    | 1285ms🥈           | 960ms🥈              | 72ms🥇 |
| Vite 8.4.4            | 6746ms             | 4592ms               | 134ms  |
| webpack 5.114.0       | 18690ms            | 14202ms              | 2219ms |
| Parcel 3.0.0-alpha.5  | 1743ms🥉           | 2029ms               | 182ms  |
| Utoo 1.6.22           | 3319ms             | 1308ms🥉             | 86ms🥉 |

Build metrics:

| Name                  | Build (no cache) | Build (with cache) | Output size | Gzipped size |
| --------------------- | ---------------- | ------------------ | ----------- | ------------ |
| Rspack CLI 2.4.0-rc.0 | 2110ms           | 1223ms🥉           | 5479.1kB    | 1345.3kB🥈   |
| Rsbuild 2.4.0-rc.0    | 2059ms🥉         | 1103ms🥇           | 5339.4kB🥉  | 1338.1kB🥇   |
| Vite 8.4.4            | 1824ms🥈         | 1505ms             | 5125.9kB🥇  | 1400.4kB     |
| webpack 5.114.0       | 19220ms          | 5581ms             | 5639.5kB    | 1361.5kB🥉   |
| Parcel 3.0.0-alpha.5  | 1156ms🥇         | 1181ms🥈           | 6800.3kB    | 1454.8kB     |
| Utoo 1.6.22           | 14502ms          | 1410ms             | 5237.0kB🥈  | 1411.3kB     |

Dev memory (MiB):

| Name                  | Steady (no cache) | Steady (with cache) | Peak (no cache) | Peak (with cache) |
| --------------------- | ----------------- | ------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0-rc.0 | 212.4             | 211.9               | 212.4🥉         | 212.0             |
| Rsbuild 2.4.0-rc.0    | 194.5             | 191.3               | 195.1🥈         | 195.9🥉           |
| Vite 8.4.4            | 110.3🥈           | 103.4🥇             | 1036.3          | 296.1             |
| webpack 5.114.0       | 2490.0            | 2184.9              | 2922.7          | 2324.5            |
| Parcel 3.0.0-alpha.5  | 162.5🥉           | 160.9🥈             | 168.4🥇         | 170.4🥇           |
| Utoo 1.6.22           | 108.1🥇           | 162.8🥉             | 372.6           | 184.1🥈           |

Build memory (MiB):

| Name                  | Peak (no cache) | Peak (with cache) |
| --------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0-rc.0 | 560.0🥈         | 481.4🥉           |
| Rsbuild 2.4.0-rc.0    | 570.1🥉         | 485.3             |
| Vite 8.4.4            | 738.6           | 738.4             |
| webpack 5.114.0       | 1929.5          | 1176.6            |
| Parcel 3.0.0-alpha.5  | 289.7🥇         | 284.9🥇           |
| Utoo 1.6.22           | 1321.3          | 361.2🥈           |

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

| Name                  | Build (no cache) | Build (with cache) | Output size | Gzipped size |
| --------------------- | ---------------- | ------------------ | ----------- | ------------ |
| Rspack CLI 2.4.0-rc.0 | 4392ms🥇         | 1314ms🥇           | 4985.3kB🥇  | 1453.4kB🥇   |
| Rsbuild 2.4.0-rc.0    | 4598ms🥈         | 1503ms🥉           | 4985.8kB🥈  | 1453.6kB🥈   |
| Vite 8.4.4            | 4962ms🥉         | 4724ms             | 4992.1kB🥉  | 1458.4kB     |
| webpack 5.114.0       | 23639ms          | 5968ms             | 5011.8kB    | 1457.0kB🥉   |
| esbuild 0.28.2        | 7354ms           | 7680ms             | 6299.2kB    | 1829.1kB     |
| Farm 1.7.11           | 23480ms          | 6976ms             | 8655.4kB    | 2956.3kB     |
| Utoo 1.6.22           | 15281ms          | 1382ms🥈           | 5065.2kB    | 1480.6kB     |

Build memory (MiB):

| Name                  | Peak (no cache) | Peak (with cache) |
| --------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0-rc.0 | 619.2🥈         | 376.9🥈           |
| Rsbuild 2.4.0-rc.0    | 606.5🥇         | 384.4🥉           |
| Vite 8.4.4            | 1410.8          | 1402.2            |
| webpack 5.114.0       | 1649.2          | 850.2             |
| esbuild 0.28.2        | 1340.1          | 1408.0            |
| Farm 1.7.11           | 1646.8          | 1421.7            |
| Utoo 1.6.22           | 864.1🥉         | 241.7🥇           |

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

| Name                  | Build (no cache) | Build (with cache) | Output size | Gzipped size |
| --------------------- | ---------------- | ------------------ | ----------- | ------------ |
| Rspack CLI 2.4.0-rc.0 | 1302ms           | 226ms🥇            | 1843.4kB    | 561.7kB🥈    |
| Rsbuild 2.4.0-rc.0    | 1646ms           | 345ms🥈            | 1843.1kB🥉  | 561.7kB🥉    |
| Vite 8.4.4            | 873ms🥉          | 848ms              | 1843.9kB    | 565.0kB      |
| Rollup 4.71.1         | 9326ms           | 8319ms             | 1792.4kB🥇  | 551.4kB🥇    |
| Rolldown 1.5.1        | 798ms🥈          | 780ms              | 1873.5kB    | 567.8kB      |
| webpack 5.114.0       | 6112ms           | 1385ms             | 1832.4kB🥈  | 561.8kB      |
| esbuild 0.28.2        | 957ms            | 715ms              | 2175.2kB    | 640.6kB      |
| Farm 1.7.11           | 6709ms           | 1369ms             | 2356.6kB    | 791.9kB      |
| Utoo 1.6.22           | 3951ms           | 375ms🥉            | 1917.7kB    | 589.8kB      |
| Parcel 3.0.0-alpha.5  | 750ms🥇          | 469ms              | 2486.5kB    | 716.2kB      |

Build memory (MiB):

| Name                  | Peak (no cache) | Peak (with cache) |
| --------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0-rc.0 | 289.3🥈         | 115.3🥇           |
| Rsbuild 2.4.0-rc.0    | 295.0🥉         | 136.4🥉           |
| Vite 8.4.4            | 440.4           | 442.6             |
| Rollup 4.71.1         | 1139.4          | 1163.7            |
| Rolldown 1.5.1        | 405.9           | 416.5             |
| webpack 5.114.0       | 771.8           | 386.2             |
| esbuild 0.28.2        | 443.9           | 405.1             |
| Farm 1.7.11           | 585.1           | 509.9             |
| Utoo 1.6.22           | 383.5           | 116.7🥈           |
| Parcel 3.0.0-alpha.5  | 190.0🥇         | 190.6             |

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
