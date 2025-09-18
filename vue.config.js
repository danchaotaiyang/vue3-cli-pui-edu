const path = require('path');
const webpack = require('webpack');
const { defineConfig } = require('@vue/cli-service');
const NodePolyfillPlugin = require('node-polyfill-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');

const libs = 'libs/'
const cesiumBaseUrl = `${ libs }cesium/`
const cesiumSource = './node_modules/cesium/Source';
const cesiumWorkers = '../Build/Cesium/Workers';

module.exports = defineConfig({
    transpileDependencies: true,
    configureWebpack: {
        plugins: [
            new NodePolyfillPlugin(),
            new webpack.DefinePlugin({
                CESIUM_BASE_URL: JSON.stringify(`/${ cesiumBaseUrl }`)
            }),
            new CopyWebpackPlugin({
                patterns: [
                    { from: path.join(cesiumSource, cesiumWorkers), to: `${ cesiumBaseUrl }Workers` },
                    { from: path.join(cesiumSource, 'Assets'), to: `${ cesiumBaseUrl }Assets` },
                    { from: path.join(cesiumSource, 'Widgets'), to: `${ cesiumBaseUrl }Widgets` },
                    { from: path.join(cesiumSource, 'ThirdParty/Workers'), to: `${ cesiumBaseUrl }ThirdParty/Workers` }
                ]
            })
        ]
    }
});
