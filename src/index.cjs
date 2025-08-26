const webpackPlugin = require('rollup-plugin-webpack-stats');

const plugin = webpackPlugin();
console.log(JSON.stringify(plugin));