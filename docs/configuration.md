# Ionify 0.1.39 configuration coverage

Every property in the SDK's `IonifyConfig` declaration and its config object
types is optional unless marked **required** below. Defaults refer to ordinary
CLI use without command-line or environment overrides. Each property row points
to the example in the same section or to the live
[`ionify.config.ts`](../ionify.config.ts). Select one variant of a property at a
time. The SDK's type declarations include some fields without a corresponding
effect in the standard CLI. Those rows describe the limitation explicitly.

## Project, environment and constants

```ts
import { defineConfig } from '@ionify/ionify';

// Object form
export default defineConfig({
  root: '.',
  publicDir: false,
  entry: ['/src/main.tsx'],
  envPrefix: ['VITE_', 'IONIFY_', 'PUBLIC_'],
  define: { __APP_VERSION__: JSON.stringify('1.0.0'), __CANARY__: false },
});

// Alternatively, export a sync or async callback.
// export default defineConfig(async ({ mode, env }) => ({
//   define: { __APP_VERSION__: JSON.stringify(env.PUBLIC_VERSION ?? mode) },
// }));
```

| Property | Accepted type | Default and behavior |
| --- | --- | --- |
| `root` | `string` | Directory containing the config. Without a config, the CLI discovers the nearest package directory or uses the working directory. A relative root is relative to the config file and must be an existing directory. |
| `publicDir` | `string \| false` | `'public'`. Serves static files unchanged in development and copies them into production output. Use `false` to opt out. |
| `entry` | `string \| string[]` | Omitted for normal HTML entry discovery. Supply project-relative module paths, with or without a leading slash. For multiple real entry documents, declare their module entries and use the corresponding HTML documents. |
| `base` | `string` | Unset. Typed in the SDK. Do not rely on this field alone to rewrite output for a subpath. Test paths on the target host. |
| `mode` | `string` | Unset in the object. Use `ionify dev --mode staging` or `ionify build --mode staging` to select env-file and callback mode. Defaults are development and production respectively. Production transforms still use production `NODE_ENV`. |
| `envPrefix` | `string \| string[]` | `['VITE_', 'IONIFY_']`. A supplied list replaces the defaults. An empty list or an empty prefix string fails validation. Every matching value can become visible to browser code. |
| `define` | `Record<string, any>` in `IonifyConfig` | Unset. Use a plain object of compile-time replacements, normally written as `JSON.stringify(value)`. Identifiers and supported dotted references such as `process.env.NODE_ENV` and `import.meta.env.PUBLIC_NAME` work. Env keys accept strings, booleans, finite numbers, null, arrays and plain JSON objects. A full `'import.meta.env'` replacement accepts an object or a serialized JSON object. It replaces the normal environment object, so include any built-in values your app needs. Per-key values must agree with overlapping keys. Invalid keys, conflicting env definitions and writes to a replaced binding can fail by name. Locally bound names and property keys are preserved. Dev transforms JavaScript-family ES modules only. See [release notes](https://ionify.cloud/releases/0.1.39) for supported substitution forms and diagnostics. |
| Callback `mode` | `string`, **required** in `IonifyConfigEnv` | CLI-selected application mode. |
| Callback `env` | `Record<string, string>`, **required** in `IonifyConfigEnv` | Values from `.env`, `.env.local`, `.env.<mode>` and `.env.<mode>.local`, with shell-provided `VITE_` and `IONIFY_` values. It is available in the config callback. Client exposure follows `envPrefix`. |

## Module resolution

```ts
import type { IonifyResolveConfig } from '@ionify/ionify';

const resolve: IonifyResolveConfig = {
  alias: { '@core': '/core' },
  extensions: ['.mjs', '.js', '.mts', '.ts', '.jsx', '.tsx', '.json'],
  conditions: ['import', 'module', 'browser', 'default'],
  mainFields: ['module', 'jsnext:main', 'jsnext', 'main'],
  // Optional browser replacements. Install any referenced provider first.
  // builtinFallback: { fs: false, buffer: 'buffer' },
  // runtimeGlobals: { Buffer: ['buffer', 'Buffer'], process: 'process/browser' },
};
// Configure TypeScript paths in tsconfig.json too. See baseUrl and paths below.
```

| Property | Accepted type | Default and behavior |
| --- | --- | --- |
| `resolve` | `IonifyResolveConfig` | Unset. Uses normal module resolution. |
| `resolve.alias` | `Record<string, string>` | Unset. Replace a specifier or prefix. Use root-relative paths for app aliases. Match TypeScript's aliases separately. |
| `resolve.baseUrl` | `string` | Unset. Typed in the SDK. Use `compilerOptions.baseUrl` in `tsconfig.json` for the verified TypeScript path-alias behavior. |
| `resolve.paths` | `Record<string, string[]>` | Unset. Typed in the SDK. For example use `"paths": { "@core/*": ["./core/*"] }` in `tsconfig.json` alongside the Ionify alias. |
| `resolve.extensions` | `string[]` | `['.mjs', '.js', '.mts', '.ts', '.jsx', '.tsx', '.json']`. Ordered extension candidates. |
| `resolve.conditions` | `string[]` | `['import', 'module', 'browser', 'default']`. Conditions for package exports. A package must publish a usable selected export. |
| `resolve.mainFields` | `string[]` | `['module', 'jsnext:main', 'jsnext', 'main']`. Fallback package entry fields. |
| `resolve.builtinFallback` | `Record<string, string \| false>` | Unset. Opt in to a browser provider or use `false` for an empty module. An empty module is appropriate only if the browser code can run without that API. |
| `resolve.runtimeGlobals` | `Record<string, string \| [string, string]>` | Unset. Opt in to a browser global backed by a dependency. A string selects the provider module value. A tuple selects a named export. The provider and export must resolve. |

## Dependency preparation

```ts
import type { IonifyConfig } from '@ionify/ionify';

const optimizeDeps: NonNullable<IonifyConfig['optimizeDeps']> = {
  include: ['lodash', '@radix-ui/react-dialog'],
  exclude: ['clsx'],
  sourcemap: false,
  bundleEsm: true,
  sharedChunks: 'auto',
  packSlimming: 'auto',
  vendorPacks: { ui: ['@radix-ui/react-dialog', 'react', 'react-dom/client'] },
  vendorPackMaxBytes: 614400,
  vendorPackMaxMembers: 25,
  vendor: ['react', 'react-dom/client'],
};
```

| Property | Accepted type | Default and behavior |
| --- | --- | --- |
| `optimizeDeps` | `IonifyConfig['optimizeDeps']` | Unset. Uses SDK dependency optimization defaults. |
| `optimizeDeps.include` | `string[]` | No explicit entries. Pre-optimize selected dependencies on dev startup. Install all included packages. |
| `optimizeDeps.exclude` | `string[]` | No exclusions. Exclude specifiers from optimizer selection. Avoid excluding CommonJS dependencies the browser cannot load directly. Keep lists disjoint. |
| `optimizeDeps.sourcemap` | `boolean` | `false`. Enable dependency sourcemaps for debugging. Shared chunking requires this to be off. |
| `optimizeDeps.bundleEsm` | `boolean` | `true`. Bundle ESM dependencies. `false` can help inspect package sources and disables the eligible shared-chunk path. |
| `optimizeDeps.sharedChunks` | `'auto' \| boolean` | `'auto'`. Choose automatically, request shared chunks, or disable them. Requires the native runtime, ESM bundling and disabled dependency sourcemaps. |
| `optimizeDeps.vendorPacks` | `'auto' \| boolean \| Record<string, string[]>` | `false`. Opt in to heuristic selection, force packing where supported, or give pack names and member specifiers. Manual members accept exact names and `*` patterns such as `'@radix-ui/*'`. Requires eligible shared chunks. |
| `optimizeDeps.packSlimming` | `'auto' \| boolean` | `'auto'`. Applies with active vendor packs and native chunking. Usage-driven variants can appear on a subsequent reload. |
| `optimizeDeps.vendorPackMaxBytes` | positive `number` | `614400` uncompressed bytes. Cap automatic pack selection. |
| `optimizeDeps.vendorPackMaxMembers` | positive `number` | `25`. Cap automatic pack membership. |
| `optimizeDeps.vendor` | `'auto' \| string[] \| false` | `'auto'`. Detect framework preloader entries, explicitly list installed specifiers, or disable the preloader. Independent of manual pack definitions. |
| `optimizeDeps.esbuildOptions` | `Record<string, unknown>` | Deprecated and ignored with a warning. Omit it. |

Install project dependencies before starting the SDK. To prepare dependencies
explicitly, run `npx ionify optimize-all --env development` or use
`--env production` for production. This is a CLI operation with local state.
The SDK configuration has no package-manager preinstall property.

## Dev server and startup

```ts
import type { IonifyServerConfig, IonifyStartupPolicyConfig } from '@ionify/ionify';

const server: IonifyServerConfig = {
  host: '127.0.0.1',
  port: 5173,
  https: false,
  spaFallback: { enabled: true, entry: '/index.html', disableDotRule: false },
  // Typed settings with CLI limitations below:
  // cors: true, hmr: { timeout: 30000, overlay: true }, watch: { ignored: ['**/tmp/**'] },
};
const startupPolicy: IonifyStartupPolicyConfig = {
  mode: 'observe',
  observeEvaluations: false,
  minRouteDocuments: 3,
  maxEagerDepAssets: 4,
  maxEagerSourceAssets: 4,
  maxEagerTotalAssets: 6,
  maxEagerDepBytes: 256 * 1024,
  maxEagerSourceBytes: 128 * 1024,
  maxEagerTotalBytes: 384 * 1024,
};
```

| Property | Accepted type | Default and behavior |
| --- | --- | --- |
| `server` | `IonifyServerConfig` | Unset. Uses the standard dev listener. |
| `server.host` | `string` | `'127.0.0.1'`. Interface to bind. Explicit LAN binding makes the dev server reachable on that interface. |
| `server.port` | `number` | `5173`. Listener port. The CLI `--port` flag overrides it. |
| `server.https` | `boolean` | `false`. Opt in to locally generated HTTPS and trust the local certificate as appropriate. |
| `server.spaFallback` | `'auto' \| boolean \| object` | `'auto'`. Fall back when an HTML document exists. `true` explicitly requests fallback. `false` disables it. Applies to document navigations only. Existing files, assets, HMR and dependency endpoints stay strict. |
| `server.spaFallback.enabled` | `boolean` | Auto when omitted from the object. Requires the fallback file to exist. |
| `server.spaFallback.entry` | `string` | `'/index.html'`. The fallback HTML document, relative to project root. |
| `server.spaFallback.disableDotRule` | `boolean` | `false`. Opt in only if dotted client routes need document fallback. |
| `server.cors` | `boolean` | Unset. Typed setting. The standard dev listener does not expose a configurable CORS policy through this flag in this version. |
| `server.hmr` | object | Unset. Typed settings. Built-in HMR operates independently of this object in the standard dev CLI. |
| `server.hmr.timeout` | `number` | No documented configurable timeout from this setting. |
| `server.hmr.overlay` | `boolean` | No documented configurable overlay switch from this setting. |
| `server.watch` | object | Unset. Typed settings. |
| `server.watch.ignored` | `string[]` | No documented CLI watch ignore override from this setting. |
| `startupPolicy` | `boolean \| IonifyStartupPolicyMode \| IonifyStartupPolicyConfig` | `'auto'`. Mode can be `'auto'`, `'observe'` (collect observations without applying preload changes), `'enforce'`, or `'off'`. `false` disables and `true` keeps automatic behavior. The policy requires enough observed routes. |
| `startupPolicy.mode` | `IonifyStartupPolicyMode` | `'auto'`. Same modes as the shorthand. |
| `startupPolicy.observeEvaluations` | `boolean` | `false`. Opt in to evaluation observation. |
| `startupPolicy.minRouteDocuments` | positive `number` | `3`. Minimum observed route documents. |
| `startupPolicy.maxEagerDepAssets` | positive `number` | `4`. Cap eager dependency assets per route. |
| `startupPolicy.maxEagerSourceAssets` | positive `number` | `4`. Cap eager source assets per route. |
| `startupPolicy.maxEagerTotalAssets` | positive `number` | `6`. Cap combined eager assets. |
| `startupPolicy.maxEagerDepBytes` | positive `number` | `262144`. Cap eager dependency bytes. |
| `startupPolicy.maxEagerSourceBytes` | positive `number` | `131072`. Cap eager source bytes. |
| `startupPolicy.maxEagerTotalBytes` | positive `number` | `393216`. Cap combined eager bytes. |

## Production output

```ts
import type {
  IonifyBuildConfig, IonifyScopeHoistConfig, IonifyTreeShakeConfig,
} from '@ionify/ionify';

const build: IonifyBuildConfig = {
  outDir: 'dist',
  minify: true,
  vendorChunkMaxBytes: 4 * 1024 * 1024,
  // external: ['remote-app/widget.js', 'remote-app/'],
  // precompress: { thresholdBytes: 1024, gzipLevel: 9, brotliQuality: 11,
  //   largeFileBytes: 1048576, largeFileBrotliQuality: 9, manifest: true, concurrency: 4 },
  precompress: false,
};
const treeshake: IonifyTreeShakeConfig = { mode: 'safe', include: [], exclude: [] };
const scopeHoist: IonifyScopeHoistConfig = {
  inlineFunctions: true, constantFolding: true, combineVariables: true,
};
```

| Property | Accepted type | Default and behavior |
| --- | --- | --- |
| `outDir` | optional nonempty `string` in the npm README's object form | Unset. Legacy top-level output directory supported by the CLI and absent from the `IonifyConfig` declaration. Write `export default { outDir: 'dist' }` as an alternative to the typed `build.outDir` form. Precedence is CLI override, nested setting, then top-level setting. |
| `build` | `IonifyBuildConfig` | Unset. Uses production defaults. |
| `build.target` | `string` | Unset. Typed field. Do not use it to promise downlevel output. Lazy-route CSS can require top-level `await`. |
| `build.outDir` | `string` | `'dist'`. Use a nonempty path outside the project state directory that does not encompass the source root. Set the directory in config or use `ionify build --out-dir dist-other` to override it. Keep the selected directory aligned with the configured path if using Cloud push. |
| `build.sourcemap` | `boolean` | Unset. Typed field. The standard build command does not guarantee production sourcemaps from this flag. |
| `build.minify` | `boolean` | `true`. Minify production JavaScript. Turn off for readable output. |
| `build.external` | `string[]` | No explicit externals. Exact entries or trailing-slash prefixes are preserved for runtime resolution. Supply a runtime mapping or host provider. |
| `build.vendorChunkMaxBytes` | positive `number \| false` | `4194304` estimated bytes. Limits vendor chunk planning. `false` selects a single vendor chunk. |
| `build.precompress` | `boolean \| object` | `false` in 0.1.39. Opt in with `true` or an object. Enable when the deploy host serves sidecars. Disabling removes stale sidecars. |
| `build.precompress.thresholdBytes` | `number` | `1024`. Include eligible files at or above this size. |
| `build.precompress.gzipLevel` | `number` | `9`. Gzip compression level from 0 to 9. |
| `build.precompress.brotliQuality` | `number` | `11`. Brotli quality from 0 to 11. Explicit quality without a large-file cutoff applies uniformly. |
| `build.precompress.largeFileBytes` | `number \| false` | `1048576` when no explicit Brotli quality is set. `false` uses one quality. Files above a configured cutoff take the large-file quality. |
| `build.precompress.largeFileBrotliQuality` | `number` | `9`. Brotli quality from 0 to 11 above the cutoff. |
| `build.precompress.manifest` | `boolean` | `true` when enabled. Write a compression manifest. |
| `build.precompress.concurrency` | positive `number` | Available parallelism or CPU count. Limit concurrent compression jobs. |
| `minifier` | `'auto' \| 'oxc' \| 'swc'` | `'auto'`. Select automatically or request a minifier. The native Oxc runtime must be available for Oxc. |
| `treeshake` | `boolean \| IonifyTreeShakeMode \| IonifyTreeShakeConfig` | `'safe'`. `true` uses safe, `false` disables. `'aggressive'` is opt-in. Test packages with side effects before upgrading. |
| `treeshake.mode` | `'safe' \| 'aggressive'` | `'safe'`. Select the strategy. |
| `treeshake.include` | `string[]` | `[]`. Select dependency entries for targeted shaking. |
| `treeshake.exclude` | `string[]` | `[]`. Skip matching dependency entries. |
| `scopeHoist` | `boolean \| IonifyScopeHoistConfig` | Enabled with each pass on. Use `false` to disable all passes or an object to select individual passes. |
| `scopeHoist.inlineFunctions` | `boolean` | `true`. Inline eligible functions. |
| `scopeHoist.constantFolding` | `boolean` | `true`. Simplify eligible constant expressions. |
| `scopeHoist.combineVariables` | `boolean` | `true`. Combine eligible variable declarations. |

### Production publishing during development

```ts
import type { IonifyProductionPublishingConfig } from '@ionify/ionify';

const productionArtifactPublishing: IonifyProductionPublishingConfig = {
  level: 'auto', idleDelayMs: 2500, artifactsIdleDelayMs: 10000,
  cpuLoadFactor: 1.5, mode: 'production',
  // deepIdleDelayMs: 10000, // alias. Set one artifact delay key.
};
```

| Property | Accepted type | Default and behavior |
| --- | --- | --- |
| `productionArtifactPublishing` | `IonifyProductionPublishingLevel \| false \| IonifyProductionPublishingConfig` | `'auto'`. Prepare reusable production work while dev is idle. `'contracts'` prepares contracts only. `'artifacts'` also prepares chunk outputs. `false` disables it. This prepares local build work. |
| `productionArtifactPublishing.level` | `'auto' \| 'contracts' \| 'artifacts'` | `'auto'`. Select preparation depth. |
| `productionArtifactPublishing.idleDelayMs` | `number` | `2500` ms. Clamped between 500 and 60000. |
| `productionArtifactPublishing.artifactsIdleDelayMs` | `number` | Four times the contract delay. Normally clamped below 120000 ms and at least 500 ms above the contract delay. |
| `productionArtifactPublishing.deepIdleDelayMs` | `number` | Unset. Alias used when `artifactsIdleDelayMs` is absent. |
| `productionArtifactPublishing.cpuLoadFactor` | positive finite `number` | `1.5`. Postpone artifact preparation above this factor times available CPU parallelism. |
| `productionArtifactPublishing.mode` | `string` | `'production'`. Use the same mode as the later production build to reuse preparation. |

## CSS and extension points

```ts
import type { IonifyConfig, IonifyCSSConfig } from '@ionify/ionify';

const css: IonifyCSSConfig = {
  modules: {
    localsConvention: 'camelCaseOnly',
    generateScopedName: '[name]__[local]__[hash:base64:5]',
    // Alternative: generateScopedName: (name, filename, source) => nameForCss(name, filename, source),
  },
  // Used only when present in the project. Install the corresponding compiler.
  preprocessorOptions: {
    scss: { style: 'expanded' },
    sass: { style: 'expanded' },
    less: { math: 'parens-division' },
  },
};
const plugins: NonNullable<IonifyConfig['plugins']> = [{
  name: 'react-config-reference',
  setup: async () => {
    // Optional dev loader registration for projects with a supported loader.
  },
}];
```

| Property | Accepted type | Default and behavior |
| --- | --- | --- |
| `css` | `IonifyCSSConfig` | Unset. Built-in CSS processing. Add PostCSS or Tailwind through ordinary project dependencies and tooling config. |
| `css.modules` | object | Unset. CSS Modules are selected by filename, such as `Button.module.css`. |
| `css.modules.localsConvention` | `'camelCase' \| 'camelCaseOnly' \| 'dashes' \| 'dashesOnly'` | Unset. Preserve original names by default. Camel-case or dash conversion controls JS export keys. `Only` keeps just the converted key. |
| `css.modules.generateScopedName` | `string \| ((name: string, filename: string, css: string) => string)` | Built-in deterministic scoped naming. Opt in to a pattern or a deterministic callback. Keep output unique across modules. |
| `css.preprocessorOptions` | `Record<string, any>` | Unset. `scss` and `sass` options are passed to Sass, with `scss` as fallback for `sass`. `less` options go to Less. Accepted nested options are those of the installed compiler. |
| `plugins` | `any[]` in `IonifyConfig` | Unset. React, CSS and assets work with built-in handling. The SDK exposes the config field but a public strongly typed plugin interface is absent from the package entry. The dev loader extension accepts named entries with an optional `setup` callback or `loaders` array. The extension API is in development. Treat third-party plugin compatibility as unverified and use the built-in React and stylesheet integration for production. |

### Documented shell overrides

The normal configuration leaves these variables unset. Set them in the shell
when testing a different pipeline. For example, run
`IONIFY_MINIFIER=swc npx ionify build`.

| Shell variable | Values | Default and behavior |
| --- | --- | --- |
| `IONIFY_PARSER` | `hybrid`, `oxc`, `swc` | `hybrid`. Select a parser path. |
| `IONIFY_MINIFIER` | `auto`, `oxc`, `swc` | `auto` when no minifier is configured. Overrides the configured choice. |
| `IONIFY_OPTIMIZATION_LEVEL` | `0`, `1`, `2`, `3` | Unset. `0` disables minification, tree-shaking and scope hoisting. `1` selects safe shaking and inlining. `2` adds the other scope-hoist passes. `3` enables aggressive shaking. A preset overrides the individual options. |

## Federation and Cloud

```ts
import type { IonifyConfig, IonifyFederationConfig } from '@ionify/ionify';

const federation: IonifyFederationConfig = {
  host: 'react-ionify',
  remotes: {
    example: 'https://widgets.example.com/ionify.manifest.json',
    admin: {
      entry: 'https://admin.example.com/ionify.manifest.json',
      external: ['admin/'],
      // version: '1.0.0', integrity: '<producer integrity>', hash: '<producer hash>',
    },
  },
  exposes: { './Profile': './src/screens/Profile.tsx' },
  shared: {
    react: { singleton: true, requiredVersion: '^19.0.0', strictVersion: true, eager: false, shareScope: 'default' },
    'react-dom': true,
  },
};
// Optional Cloud example. Use only with a project you control and valid login.
const cloud: NonNullable<IonifyConfig['cloud']> = {
  apiUrl: 'https://api.ionify.cloud',
  projectId: 'your-project-id',
  namespace: 'main',
  uploadConcurrency: 8,
};
```

| Property | Accepted type | Default and behavior |
| --- | --- | --- |
| `federation` | `IonifyFederationConfig` | Unset. Opt in to sharing modules across deployed apps. The example URLs are placeholders. Supply real compatible remotes before importing from them. |
| `federation.host` | `string` | Package name or project directory name. Identifies the app in its manifest. |
| `federation.remotes` | `Record<string, string \| IonifyFederationRemoteConfig>` | No remotes. Use a manifest URL or an object. |
| `federation.remotes.*.entry` | `string`, **required** for the object | Remote entry or manifest URL. |
| `federation.remotes.*.external` | `string \| string[]` | Remote name. Preserve matching runtime specifiers. |
| `federation.remotes.*.version` | `string` | Unset. Declare the remote version. |
| `federation.remotes.*.integrity` | `string` | Unset. Provide integrity metadata expected from the remote. |
| `federation.remotes.*.hash` | `string` | Unset. Provide hash metadata from the remote. |
| `federation.exposes` | `Record<string, string>` | No exposed modules. Map a public module key to an existing source file. |
| `federation.shared` | `Record<string, boolean \| IonifyFederationSharedConfig>` | No shared entries. `true` enables defaults and `false` excludes a package. |
| `federation.shared.*.singleton` | `boolean` | `false`. Use one provider in a share scope. Consider this for React. |
| `federation.shared.*.requiredVersion` | `string` | Unset. Set a compatible version range for the consumer. |
| `federation.shared.*.version` | `string` | Unset in the config. Explicit provider version. |
| `federation.shared.*.strictVersion` | `boolean` | `false`. Require version compatibility. |
| `federation.shared.*.eager` | `boolean` | `false`. Request eager sharing. |
| `federation.shared.*.shareScope` | `string` | Unset in config. Normal runtime scope is `'default'`. Configure compatible scopes consistently on producers and consumers. |
| `cloud` | `IonifyConfig['cloud']` | Unset. Opt in to Cloud operations. Cloud availability depends on access to a provisioned project. With that access, authenticate using `ionify login` or the documented shell credential. Keep credentials out of the config file. |
| `cloud.apiUrl` | `string` | Configured binding/profile endpoint or `https://api.ionify.cloud`. |
| `cloud.projectId` | `string` | No project ID in the config by default. Must match the logged-in project binding. |
| `cloud.namespace` | `string` | Unset. Tier-1 publication can derive a namespace from the branch or workspace. Set one for a fixed destination. |
| `cloud.uploadConcurrency` | `number` | `8` for push unless overridden by the CLI. Maximum simultaneous uploads. |
