# rollup-plugin-webpack-stats type issues


When using `{"module": "nodenext", "moduleResolution": "node16"}` in a typescript config, types are very strictly checked, and an issue is found int `rollup-plugin-webpack-stats`.

I discovered this issue when I switched my tsconfig for my tooling code (i.e. vite.config.ts) to use {"module": "nodenext", "moduleResolution": "node16"} instead of {"module": "esnext", "moduleResolution": "bundler"}.

The issue is that the types are `export default webpackPlugin` which maps to the behaviour the esm module. However the  commonjs module uses `module.exports = webpackPlugin`, which differs from the types - the correct types for this would be `export = webpackPlugin`.

# Demo

To demontrate the issue run `npm run type-check`, and see that files raise the following errors:

```
This expression is not callable.
  Type 'typeof import("/Users/ben/projects/rollup-plugin-webpack-stats-typeerror/node_modules/rollup-plugin-webpack-stats/dist/index")' has no call signatures.

3 const plugin = webpackPlugin();
```
