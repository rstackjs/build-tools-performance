# Build Tools Comparison

Benchmark comparing JavaScript bundlers and build tools ([Rspack](https://github.com/web-infra-dev/rspack), [Rsbuild](https://github.com/web-infra-dev/rsbuild), [webpack](https://github.com/webpack/webpack), [Vite](https://github.com/vitejs/vite), [Rolldown](https://github.com/rolldown/rolldown), [esbuild](https://github.com/evanw/esbuild), [Rollup](https://github.com/rollup/rollup), [Parcel](https://github.com/parcel-bundler/parcel), [Farm](https://github.com/farm-fe/farm), [Utoo](https://github.com/utooland/utoo) and [Bun](https://bun.com)) for dev server startup time, build performance and bundle size for applications with different module sizes.

## Results

See [metrics](#metrics) and [notes](#notes) for details.

> Data from [GitHub Actions](https://github.com/rstackjs/build-tools-performance/actions/runs/50232052590) (2026-12-18 UTC+8, benchmark commit `e3be1e37`). Memory uses macOS process-tree physical footprint.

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
| Rspack CLI 2.4.0-beta.0 | 2146ms🥇           | 1600ms🥇             | 103ms🥈 |
| Rsbuild 2.4.0-beta.0    | 2332ms🥈           | 1924ms🥈             | 104ms🥉 |
| Vite 8.4.4              | 9729ms             | 2854ms🥉             | 123ms   |
| webpack 5.114.0         | 9060ms             | 5245ms               | 547ms   |
| Utoo 1.6.22             | 4695ms             | 3307ms               | 85ms🥇  |
| Parcel 3.0.0-alpha.5    | 4664ms🥉           | 3436ms               | 260ms   |

Build metrics:

| Name                    | Build (no cache) | Build (with cache) | Output size | Gzipped size |
| ----------------------- | ---------------- | ------------------ | ----------- | ------------ |
| Rspack CLI 2.4.0-beta.0 | 6905ms🥉         | 2461ms🥇           | 8431.9kB🥇  | 1126.0kB     |
| Rsbuild 2.4.0-beta.0    | 6913ms           | 2748ms🥈           | 8499.5kB🥉  | 1123.8kB🥉   |
| Vite 8.4.4              | 5013ms🥈         | 4344ms             | 8476.4kB🥈  | 1046.8kB🥈   |
| webpack 5.114.0         | 55971ms          | 14342ms            | 8738.0kB    | 1140.8kB     |
| Utoo 1.6.22             | 37870ms          | 4817ms             | 8764.6kB    | 1000.2kB🥇   |
| Parcel 3.0.0-alpha.5    | 3421ms🥇         | 3439ms🥉           | 12471.4kB   | 1148.2kB     |

Dev memory (MiB):

| Name                    | Steady (no cache) | Steady (with cache) | Peak (no cache) | Peak (with cache) |
| ----------------------- | ----------------- | ------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0-beta.0 | 328.8             | 291.4               | 333.7🥉         | 291.4             |
| Rsbuild 2.4.0-beta.0    | 325.2             | 296.8               | 326.2🥈         | 296.8             |
| Vite 8.4.4              | 255.0🥈           | 132.7🥈             | 1476.6          | 268.5🥇           |
| webpack 5.114.0         | 769.2             | 646.0               | 853.8           | 748.4             |
| Utoo 1.6.22             | 153.4🥇           | 91.2🥇              | 492.6           | 270.9🥈           |
| Parcel 3.0.0-alpha.5    | 279.9🥉           | 275.9🥉             | 279.9🥇         | 277.0🥉           |

Build memory (MiB):

| Name                    | Peak (no cache) | Peak (with cache) |
| ----------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0-beta.0 | 966.9🥉         | 733.1             |
| Rsbuild 2.4.0-beta.0    | 941.0🥈         | 718.3🥉           |
| Vite 8.4.4              | 1435.4          | 1435.2            |
| webpack 5.114.0         | 2974.5          | 2038.6            |
| Utoo 1.6.22             | 2104.3          | 504.1🥇           |
| Parcel 3.0.0-alpha.5    | 626.2🥇         | 625.0🥈           |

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
| Rspack CLI 2.4.0-beta.0 | 1698ms             | 1462ms               | 84ms   |
| Rsbuild 2.4.0-beta.0    | 1440ms🥉           | 999ms🥉              | 66ms🥈 |
| Vite 8.4.4              | 7112ms             | 5432ms               | 88ms   |
| webpack 5.114.0         | 7401ms             | 4938ms               | 379ms  |
| Farm 1.7.11             | 2236ms             | 1491ms               | 135ms  |
| Parcel 3.0.0-alpha.5    | 1167ms🥇           | 966ms🥈              | 175ms  |
| Utoo 1.6.22             | 3760ms             | 1559ms               | 81ms🥉 |
| Bun 1.4.5               | 1181ms🥈           | 797ms🥇              | 7ms🥇  |

Build metrics:

| Name                    | Build (no cache) | Build (with cache) | Output size | Gzipped size |
| ----------------------- | ---------------- | ------------------ | ----------- | ------------ |
| Rspack CLI 2.4.0-beta.0 | 971ms            | 394ms              | 829.7kB🥉   | 228.6kB🥉    |
| Rsbuild 2.4.0-beta.0    | 612ms🥉          | 545ms              | 829.9kB     | 221.6kB🥇    |
| Vite 8.4.4              | 886ms            | 668ms              | 809.4kB🥇   | 225.4kB🥈    |
| webpack 5.114.0         | 4113ms           | 1439ms             | 847.6kB     | 230.4kB      |
| Farm 1.7.11             | 2694ms           | 1427ms             | 1095.7kB    | 269.3kB      |
| Parcel 3.0.0-alpha.5    | 393ms🥈          | 349ms🥈            | 1069.5kB    | 249.4kB      |
| Utoo 1.6.22             | 2648ms           | 354ms🥉            | 868.4kB     | 244.3kB      |
| Bun 1.4.5               | 286ms🥇          | 295ms🥇            | 822.9kB🥈   | 240.7kB      |

Dev memory (MiB):

| Name                    | Steady (no cache) | Steady (with cache) | Peak (no cache) | Peak (with cache) |
| ----------------------- | ----------------- | ------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0-beta.0 | 223.2             | 243.2               | 223.2           | 253.7             |
| Rsbuild 2.4.0-beta.0    | 202.6             | 192.8               | 202.6🥉         | 193.0             |
| Vite 8.4.4              | 112.6             | 100.7🥉             | 299.6           | 284.2             |
| webpack 5.114.0         | 646.5             | 647.2               | 737.9           | 718.3             |
| Farm 1.7.11             | 254.0             | 217.6               | 355.4           | 311.6             |
| Parcel 3.0.0-alpha.5    | 66.2🥈            | 61.0🥈              | 68.1🥇          | 62.8🥇            |
| Utoo 1.6.22             | 106.9🥉           | 163.3               | 370.9           | 183.6🥉           |
| Bun 1.4.5               | 51.4🥇            | 51.2🥇              | 135.2🥈         | 140.2🥈           |

Build memory (MiB):

| Name                    | Peak (no cache) | Peak (with cache) |
| ----------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0-beta.0 | 152.9🥉         | 115.5🥉           |
| Rsbuild 2.4.0-beta.0    | 155.7           | 126.1             |
| Vite 8.4.4              | 189.9           | 188.3             |
| webpack 5.114.0         | 579.5           | 387.8             |
| Farm 1.7.11             | 281.3           | 256.0             |
| Parcel 3.0.0-alpha.5    | 69.4🥇          | 69.0🥇            |
| Utoo 1.6.22             | 306.9           | 122.9             |
| Bun 1.4.5               | 82.1🥈          | 90.8🥈            |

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
| Rspack CLI 2.4.0-beta.0 | 1567ms🥉           | 978ms🥇              | 87ms🥈  |
| Rsbuild 2.4.0-beta.0    | 1423ms🥇           | 1157ms🥈             | 66ms🥇  |
| Vite 8.4.4              | 5565ms             | 4224ms               | 145ms   |
| webpack 5.114.0         | 17342ms            | 11673ms              | 1495ms  |
| Farm 1.7.11             | 2065ms             | 1317ms               | 109ms🥉 |
| Parcel 3.0.0-alpha.5    | 1456ms🥈           | 1263ms🥉             | 137ms   |

Build metrics:

| Name                    | Build (no cache) | Build (with cache) | Output size | Gzipped size |
| ----------------------- | ---------------- | ------------------ | ----------- | ------------ |
| Rspack CLI 2.4.0-beta.0 | 1852ms🥉         | 978ms🥈            | 2642.1kB🥉  | 678.4kB🥈    |
| Rsbuild 2.4.0-beta.0    | 2461ms           | 988ms🥉            | 2584.5kB🥈  | 676.2kB🥇    |
| Vite 8.4.4              | 1354ms🥈         | 1364ms             | 2490.3kB🥇  | 689.7kB      |
| webpack 5.114.0         | 13891ms          | 5320ms             | 2711.8kB    | 682.5kB🥉    |
| Farm 1.7.11             | 7458ms           | 3012ms             | 3460.2kB    | 812.3kB      |
| Parcel 3.0.0-alpha.5    | 1263ms🥇         | 974ms🥇            | 3560.4kB    | 790.2kB      |

Dev memory (MiB):

| Name                    | Steady (no cache) | Steady (with cache) | Peak (no cache) | Peak (with cache) |
| ----------------------- | ----------------- | ------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0-beta.0 | 180.8             | 179.5               | 188.4🥉         | 179.7🥉           |
| Rsbuild 2.4.0-beta.0    | 165.8🥉           | 159.3🥉             | 168.0🥈         | 159.3🥈           |
| Vite 8.4.4              | 107.7🥈           | 92.2🥇              | 613.8           | 238.2             |
| webpack 5.114.0         | 1629.2            | 1469.1              | 1706.5          | 1662.4            |
| Farm 1.7.11             | 228.4             | 193.9               | 360.9           | 328.5             |
| Parcel 3.0.0-alpha.5    | 106.4🥇           | 104.2🥈             | 109.4🥇         | 104.2🥇           |

Build memory (MiB):

| Name                    | Peak (no cache) | Peak (with cache) |
| ----------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0-beta.0 | 319.2🥈         | 268.9🥈           |
| Rsbuild 2.4.0-beta.0    | 329.5🥉         | 286.5🥉           |
| Vite 8.4.4              | 427.7           | 432.5             |
| webpack 5.114.0         | 1166.2          | 809.0             |
| Farm 1.7.11             | 435.1           | 379.2             |
| Parcel 3.0.0-alpha.5    | 160.2🥇         | 157.7🥇           |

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
| Rspack CLI 2.4.0-beta.0 | 1828ms🥈           | 1306ms🥇             | 90ms🥈  |
| Rsbuild 2.4.0-beta.0    | 1234ms🥇           | 1482ms🥈             | 79ms🥇  |
| Vite 8.4.4              | 7593ms🥉           | 4568ms🥉             | 144ms🥉 |
| webpack 5.114.0         | 23993ms            | 15811ms              | 2505ms  |

Build metrics:

| Name                    | Build (no cache) | Build (with cache) | Output size | Gzipped size |
| ----------------------- | ---------------- | ------------------ | ----------- | ------------ |
| Rspack CLI 2.4.0-beta.0 | 2885ms🥉         | 1336ms🥇           | 5479.0kB🥉  | 1345.3kB🥈   |
| Rsbuild 2.4.0-beta.0    | 2705ms🥈         | 1871ms🥉           | 5339.4kB🥈  | 1338.1kB🥇   |
| Vite 8.4.4              | 1983ms🥇         | 1797ms🥈           | 5125.9kB🥇  | 1400.4kB     |
| webpack 5.114.0         | 20185ms          | 5905ms             | 5639.5kB    | 1361.5kB🥉   |

Dev memory (MiB):

| Name                    | Steady (no cache) | Steady (with cache) | Peak (no cache) | Peak (with cache) |
| ----------------------- | ----------------- | ------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0-beta.0 | 226.6🥉           | 218.7🥉             | 235.3🥈         | 226.5🥈           |
| Rsbuild 2.4.0-beta.0    | 204.3🥈           | 193.9🥈             | 204.3🥇         | 199.4🥇           |
| Vite 8.4.4              | 112.4🥇           | 106.5🥇             | 1047.0🥉        | 290.1🥉           |
| webpack 5.114.0         | 2503.5            | 2208.1              | 2662.8          | 2307.0            |

Build memory (MiB):

| Name                    | Peak (no cache) | Peak (with cache) |
| ----------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0-beta.0 | 569.0🥇         | 484.9🥇           |
| Rsbuild 2.4.0-beta.0    | 586.7🥈         | 506.9🥈           |
| Vite 8.4.4              | 733.4🥉         | 744.6🥉           |
| webpack 5.114.0         | 1946.4          | 1161.1            |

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
| Rspack CLI 2.4.0-beta.0 | 5146ms🥈         | 2223ms🥈           | 4988.1kB🥇  | 1453.9kB🥇   |
| Rsbuild 2.4.0-beta.0    | 6595ms           | 4044ms             | 4988.6kB🥈  | 1454.1kB🥈   |
| Vite 8.4.4              | 4186ms🥇         | 3765ms🥉           | 4992.1kB🥉  | 1458.4kB     |
| webpack 5.114.0         | 19586ms          | 5152ms             | 5011.8kB    | 1457.0kB🥉   |
| esbuild 0.28.2          | 6474ms🥉         | 6870ms             | 6299.2kB    | 1829.1kB     |
| Farm 1.7.11             | 22039ms          | 6590ms             | 8655.4kB    | 2956.3kB     |
| Utoo 1.6.22             | 17475ms          | 1265ms🥇           | 5065.2kB    | 1480.6kB     |

Build memory (MiB):

| Name                    | Peak (no cache) | Peak (with cache) |
| ----------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0-beta.0 | 616.7🥇         | 439.1🥈           |
| Rsbuild 2.4.0-beta.0    | 659.6🥈         | 641.3🥉           |
| Vite 8.4.4              | 1371.0          | 1393.4            |
| webpack 5.114.0         | 1656.1          | 850.4             |
| esbuild 0.28.2          | 1442.6          | 1422.9            |
| Farm 1.7.11             | 1646.0          | 1418.0            |
| Utoo 1.6.22             | 931.7🥉         | 242.1🥇           |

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
| Rspack CLI 2.4.0-beta.0 | 2333ms           | 471ms🥇            | 1845.8kB    | 562.7kB      |
| Rsbuild 2.4.0-beta.0    | 2106ms           | 526ms🥉            | 1845.4kB    | 562.6kB🥉    |
| Vite 8.4.4              | 1872ms           | 1298ms             | 1843.9kB🥉  | 565.0kB      |
| Rollup 4.71.1           | 13865ms          | 14455ms            | 1792.4kB🥇  | 551.4kB🥇    |
| Rolldown 1.5.1          | 1567ms🥈         | 1140ms             | 1873.5kB    | 567.8kB      |
| webpack 5.114.0         | 8779ms           | 1637ms             | 1832.4kB🥈  | 561.8kB🥈    |
| esbuild 0.28.2          | 1644ms🥉         | 1463ms             | 2175.2kB    | 640.6kB      |
| Farm 1.7.11             | 6856ms           | 2443ms             | 2356.6kB    | 791.6kB      |
| Utoo 1.6.22             | 4273ms           | 483ms🥈            | 1917.7kB    | 589.8kB      |
| Parcel 3.0.0-alpha.5    | 923ms🥇          | 689ms              | 2486.5kB    | 716.2kB      |

Build memory (MiB):

| Name                    | Peak (no cache) | Peak (with cache) |
| ----------------------- | --------------- | ----------------- |
| Rspack CLI 2.4.0-beta.0 | 291.5🥈         | 133.5🥈           |
| Rsbuild 2.4.0-beta.0    | 307.6🥉         | 151.3🥉           |
| Vite 8.4.4              | 437.7           | 445.0             |
| Rollup 4.71.1           | 1196.5          | 1232.7            |
| Rolldown 1.5.1          | 418.6           | 416.2             |
| webpack 5.114.0         | 756.4           | 384.5             |
| esbuild 0.28.2          | 419.3           | 432.9             |
| Farm 1.7.11             | 576.1           | 512.7             |
| Utoo 1.6.22             | 382.7           | 118.1🥇           |
| Parcel 3.0.0-alpha.5    | 188.9🥇         | 188.2             |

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
