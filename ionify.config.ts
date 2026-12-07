import { defineConfig } from '@ionify/ionify';

// All settings are optional unless marked required within an alternative.
// See docs/configuration.md for the public types and the full coverage inventory.
// defineConfig also accepts an object or an async callback. In the callback,
// mode: string is the CLI-selected mode; env: Record<string, string> contains
// the loaded env files and shell-provided VITE_/IONIFY_ values.
export default defineConfig(({ mode, env }) => ({
  // root: '.', // string; defaults to the directory of this config. Must exist.
  // string | string[]; defaults to HTML entry discovery. A leading slash is project-relative.
  entry: '/src/main.tsx',
  // Alternative: entry: ['/src/main.tsx', '/src/admin.tsx'], with matching HTML entries.
  // string | false; default 'public'. Serve/copy static files unchanged; false disables.
  publicDir: 'public',
  // base: '/', // string; unset by default. Typed; does not guarantee subpath asset rewrites.
  // mode: 'staging', // string; unset in config. Select the effective mode with CLI --mode.
  // minifier: 'auto', // 'auto' (default) | 'oxc' | 'swc'; Oxc needs the native runtime.

  // IonifyResolveConfig; defaults to built-in resolution.
  resolve: {
    // Record<string, string>; unset by default. Rewrite import specifiers or prefixes.
    alias: { '@core': '/core' },
    // baseUrl: '.', // string; unset by default. Typed; configure verified TS behavior in tsconfig.
    // paths: { '@core/*': ['./core/*'] }, // Record<string, string[]>; unset. Same TS limitation.
    // builtinFallback: { fs: false, buffer: 'buffer' }, // Record<string, string | false>; unset.
    // Make a Node builtin browser-resolvable. false supplies an empty module. Install providers.
    // runtimeGlobals: { Buffer: ['buffer', 'Buffer'], process: 'process/browser' },
    // Record<string, string | [string, string]>; unset. Install the provider of each requested global.

    // string[]; the defaults below select extension candidates, exports conditions
    // and legacy package fields, respectively.
    extensions: ['.mjs', '.js', '.mts', '.ts', '.jsx', '.tsx', '.json'],
    conditions: ['import', 'module', 'browser', 'default'],
    mainFields: ['module', 'jsnext:main', 'jsnext', 'main'],
  },

  // IonifyConfig['optimizeDeps']; defaults to built-in optimizer settings.
  optimizeDeps: {
    // string[]; no default entries. Prepare these installed dependencies at dev startup.
    include: ['lodash', '@radix-ui/react-dialog'],
    // exclude: ['clsx'], // string[]; no exclusions. Keep disjoint from include.
    // sourcemap: false, // boolean; default false. Generate dependency maps for debugging.
    // bundleEsm: true, // boolean; default true. Bundle ESM packages to reduce requests.
    // 'auto' (default) | boolean; requires native runtime, ESM bundling, and no deps sourcemaps.
    sharedChunks: 'auto',
    // 'auto' (default) | boolean; build usage-reduced variants when packs are active.
    packSlimming: 'auto',
    // 'auto' | boolean | Record<string, string[]>; default false. Requires eligible shared chunks.
    vendorPacks: 'auto',
    // Manual alternative: vendorPacks: { ui: ['@radix-ui/*', 'react', 'react-dom/client'] },
    // vendorPackMaxBytes: 614400, // positive number; default 614400. Automatic pack byte cap.
    // vendorPackMaxMembers: 25, // positive number; default 25. Automatic pack member cap.
    // vendor: ['react', 'react-dom/client'], // 'auto' (default) | string[] | false. Dev preloader.
    // esbuildOptions: {}, // Record<string, unknown>; deprecated and ignored. Leave unset.
  },
  // For explicit dependency preparation, run `npx ionify optimize-all --env development`
  // or use `--env production`. Package-manager preinstall is outside SDK configuration.

  // IonifyServerConfig; defaults to the standard local listener.
  server: {
    host: '127.0.0.1', // string; default '127.0.0.1'. Address that accepts requests.
    port: 5173, // number; default 5173. CLI --port overrides it.
    // https: false, // boolean; default false. Opt in to local HTTPS and certificate setup.
    // cors: true, // boolean; unset. Typed; no configurable dev CORS policy from this option.
    // 'auto' (default) | boolean | object; fallback applies to HTML document navigation.
    spaFallback: 'auto',
    // Object alternative with the standard document and dot rule:
    // spaFallback: {
    //   enabled: true, // boolean; omitted means auto. The document must exist.
    //   entry: '/index.html', // string; default '/index.html'. Project-relative document.
    //   disableDotRule: false, // boolean; default false. true allows dotted navigation routes.
    // },
    // hmr: { timeout: 30000, overlay: true }, // Optional typed object, unset by default.
    // timeout: number; overlay: boolean. The standard HMR path ignores these settings.
    // watch: { ignored: ['**/tmp/**'] }, // Optional typed object, unset by default.
    // ignored: string[]; no configurable CLI value through this option.
  },

  // boolean | 'auto' | 'observe' | 'enforce' | 'off' | IonifyStartupPolicyConfig.
  // Default 'auto'; choose false/'off' to disable or 'observe' for observations only.
  // startupPolicy: {
  //   mode: 'observe', // 'auto' (default) | 'observe' | 'enforce' | 'off'.
  //   observeEvaluations: false, // boolean; default false. Opt in to evaluation observation.
  //   minRouteDocuments: 3, // positive number; default 3. Minimum observed documents.
  //   maxEagerDepAssets: 4, // positive number; default 4. Dependency asset cap.
  //   maxEagerSourceAssets: 4, // positive number; default 4. Source asset cap.
  //   maxEagerTotalAssets: 6, // positive number; default 6. Combined asset cap.
  //   maxEagerDepBytes: 262144, // positive number; default 262144. Dependency byte cap.
  //   maxEagerSourceBytes: 131072, // positive number; default 131072. Source byte cap.
  //   maxEagerTotalBytes: 393216, // positive number; default 393216. Combined byte cap.
  // },

  // IonifyBuildConfig; defaults to the standard production pipeline.
  build: {
    // target: 'es2022', // string; unset. Typed; does not guarantee downlevel output.
    outDir: 'dist', // nonempty string; default 'dist'. CLI --out-dir takes precedence.
    // sourcemap: true, // boolean; unset. Typed; production sourcemaps are not guaranteed.
    minify: true, // boolean; default true. Minify production JavaScript.
    // external: ['remote-app/widget.js', 'remote-app/'], // string[]; unset.
    // Keep exact or prefix imports external; the deployment must resolve them.
    // vendorChunkMaxBytes: 4194304, // positive number | false; 4 MiB default. false uses one chunk.
    // boolean | object; default false. Opt in only when the host serves compressed sidecars.
    precompress: false,
    // precompress: {
    //   thresholdBytes: 1024, // nonnegative number; default 1024. Only compress larger assets.
    //   gzipLevel: 9, // number 0–9; default 9.
    //   brotliQuality: 11, // number 0–11; default 11. Explicit quality alone applies uniformly.
    //   largeFileBytes: 1048576, // number | false; default 1 MiB unless quality is explicit.
    //   largeFileBrotliQuality: 9, // number 0–11; default 9. Above the large-file cutoff.
    //   manifest: true, // boolean; default true when enabled. Write a sidecar manifest.
    //   concurrency: 4, // positive number; default available CPU parallelism. Limit parallel jobs.
    // },
  },
  // Plain-object alternative only: export default { outDir: 'dist' }.
  // Legacy top-level outDir is a nonempty string and unset by default. It ranks below build.outDir.

  // boolean | 'safe' | 'aggressive' | IonifyTreeShakeConfig; default 'safe'.
  // treeshake: false, // false disables; true selects 'safe'. Aggressive mode is opt-in.
  // treeshake: {
  //   mode: 'safe', // 'safe' (default) | 'aggressive'. Check package side effects first.
  //   include: [], // string[]; default []. Target selected dependency entries.
  //   exclude: [], // string[]; default []. Leave selected dependency entries alone.
  // },
  // boolean | IonifyScopeHoistConfig; default true. false disables all passes.
  // scopeHoist: {
  //   inlineFunctions: true, // boolean; default true. Inline eligible functions.
  //   constantFolding: true, // boolean; default true. Fold eligible expressions.
  //   combineVariables: true, // boolean; default true. Merge eligible declarations.
  // },

  // 'auto' | 'contracts' | 'artifacts' | false | IonifyProductionPublishingConfig.
  // Default 'auto'. Prepare local build work during dev idle; false disables.
  // productionArtifactPublishing: {
  //   level: 'auto', // 'auto' (default) | 'contracts' | 'artifacts'. Preparation depth.
  //   idleDelayMs: 2500, // number; default 2500 ms. Delay contracts; clamped to 500–60000.
  //   artifactsIdleDelayMs: 10000, // number; default 4 × idleDelayMs. Delay artifact work.
  //   deepIdleDelayMs: 10000, // number; unset. Alias for artifactsIdleDelayMs; choose one.
  //   cpuLoadFactor: 1.5, // positive finite number; default 1.5. Delay on CPU pressure.
  //   mode: 'production', // string; default 'production'. Match the later build's --mode.
  // },

  // IonifyCSSConfig; unset by default. PostCSS and Tailwind use their own project setup.
  // css: {
  //   modules: { // optional object; unset. Configure *.module.css exports.
  //     localsConvention: 'camelCaseOnly', // 'camelCase' | 'camelCaseOnly' | 'dashes' | 'dashesOnly'.
  //     // Defaults to original export names. 'Only' keeps the converted key alone.
  //     generateScopedName: '[name]__[local]__[hash:base64:5]',
  //     // string | (name, filename, css) => string; defaults to deterministic built-in names.
  //   },
  //   preprocessorOptions: { scss: { style: 'expanded' }, sass: { style: 'expanded' }, less: { math: 'parens-division' } },
  //   // Record<string, any>; unset. Options are passed to installed Sass/Less compilers.
  // },
  // plugins: [{ name: 'react-reference', setup: async () => {} }], // any[]; unset.
  // Dev extensions are in development. Plugin entries can register dev loaders with setup
  // or a loaders array. React's built-in integration requires neither.

  // string | string[]; defaults to ['VITE_', 'IONIFY_']. A custom list replaces
  // the defaults. Prefix strings and the list cannot be empty. Values reach the browser.
  envPrefix: ['IONIFY_', 'VITE_'],
  // Record<string, any>; unset. Replaces identifiers or dotted identifiers.
  // Env entries accept JSON values. A whole 'import.meta.env' override replaces
  // built-ins and must agree with any overlapping per-key overrides.
  define: {
    __APP_VERSION__: JSON.stringify('1.0.0'),
    __API_URL__: JSON.stringify(env.IONIFY_API_URL ?? 'https://api.example.com'),
    __APP_MODE__: JSON.stringify(mode),
    // 'import.meta.env.PUBLIC_FEATURE': true,
  },

  // IonifyFederationConfig; unset by default. Opt in with compatible deployed remotes.
  // federation: {
  //   host: 'react-ionify', // string; defaults to package name or project directory.
  //   remotes: { // Record<string, string | IonifyFederationRemoteConfig>; default no remotes.
  //     example: 'https://widgets.example.com/ionify.manifest.json',
  //     admin: { // IonifyFederationRemoteConfig
  //       entry: 'https://admin.example.com/ionify.manifest.json', // string; required for object form.
  //       external: ['admin/'], // string | string[]; defaults to the remote name.
  //       version: '1.0.0', // string; unset. Remote version metadata.
  //       integrity: '<producer integrity>', // string; unset. Remote integrity metadata.
  //       hash: '<producer hash>', // string; unset. Remote hash metadata.
  //     },
  //   },
  //   exposes: { './Profile': './src/screens/Profile.tsx' }, // Record<string, string>; no default entries.
  //   shared: { // Record<string, boolean | IonifyFederationSharedConfig>; no default entries.
  //     'react-dom': true, // true uses defaults; false omits this shared package.
  //     react: {
  //       singleton: true, // boolean; default false. Use one compatible provider.
  //       requiredVersion: '^19.0.0', // string; unset. Consumer's compatible version range.
  //       version: '19.0.0', // string; unset. Explicit provider version.
  //       strictVersion: true, // boolean; default false. Require compatibility.
  //       eager: false, // boolean; default false. Request eager loading.
  //       shareScope: 'default', // string; unset in config. Runtime defaults to 'default'.
  //     },
  //   },
  // },

  // IonifyConfig['cloud']; unset. Requires access to a provisioned project.
  // This placeholder documents client config and does not imply Cloud availability.
  // cloud: {
  //   apiUrl: 'https://api.ionify.cloud', // string; binding/profile endpoint or this default.
  //   projectId: 'your-project-id', // string; unset. Must match the project binding.
  //   namespace: 'main', // string; unset. Use a fixed namespace instead of the derived one.
  //   uploadConcurrency: 8, // positive number; default 8 for push.
  // },
}));

// Documented shell overrides (unset here):
// IONIFY_PARSER: hybrid (default) | oxc | swc.
// IONIFY_MINIFIER: auto (default) | oxc | swc; overrides minifier.
// IONIFY_OPTIMIZATION_LEVEL: 0 | 1 | 2 | 3; overrides individual production settings.
