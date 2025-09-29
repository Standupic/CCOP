import { defineConfig, RsbuildConfig } from '@rsbuild/core';
import { pluginNodePolyfill } from '@rsbuild/plugin-node-polyfill';
import { pluginReact } from '@rsbuild/plugin-react';
import { pluginSvgr } from '@rsbuild/plugin-svgr';
import { pluginTypeCheck } from '@rsbuild/plugin-type-check';

import remoteAppConfig from './federation.config.json';

import { getRemote } from './remotes.config';

export default defineConfig((env): RsbuildConfig => {
    const isDevMode = process.env.NODE_ENV === 'development';
    const isStandAloneMode = process.env.NODE_ENV === 'standalone';
    const isDevOrStandalone = isDevMode || isStandAloneMode;

    const pkg = require('./package.json');
    const deps = pkg.dependencies;

    const standNumber = process.env.STAND as 1 | 2 | 3 | 4 | undefined;

    console.log('Using stand', standNumber);
    const remotes = getRemote(isDevOrStandalone ? 'development' : 'production', standNumber);

    const defines = {
        TEST_ENVIRONMENT: `'${remotes['testEnvironmentName']}'`,
        BUILD_VERSION: `'${pkg.name}@${pkg.version}-build.${process.env['BUILD_NUMBER']}'`,
    };

    console.log(defines);

    return {
        plugins: [
            pluginTypeCheck(),
            pluginReact(),
            pluginNodePolyfill(),
            pluginSvgr({
                mixedImport: true,
                svgrOptions: {
                    exportType: 'named',
                },
            }),
        ],
        output: {
            cleanDistPath: true,
            sourceMap: {
                js: isDevMode ? 'cheap-module-source-map' : 'source-map',
            },
            distPath: {
                font: '',
                js: '',
                svg: '',
            },
            filename: {
                font: '[contenthash][ext]',
            },
        },
        dev: {
            hmr: true,
            liveReload: true,
        },
        tools: {
            rspack: {
                module: {
                    rules: [
                        {
                            test: /\.csv$/,
                            type: 'asset/resource',
                        },
                    ],
                },
                output: {
                    publicPath: 'auto',
                    chunkFilename: pkg.name + (isDevMode ? '[name].js' : '[name].[contenthash].js'),
                    globalObject: 'self',
                },
            },
            swc: {
                jsc: {
                    experimental: {
                        plugins: [
                            ['@swc/plugin-styled-components', { displayName: true, fileName: false, pure: true }],
                        ],
                    },
                },
            },
        },
        server: {
            historyApiFallback: true,
            port: 3001,
            strictPort: true,
        },
        html: {
            title: 'ms-akoul-m001-lan-ui',
            template: './public/index.html',
            inject: false,
        },
        performance: {
            chunkSplit: {
                strategy: 'split-by-experience',
                forceSplitting: {
                    'admiral-flags': /node_modules[\\/]@admiral-ds[\\/]flags/,
                },
            },
            bundleAnalyze: process.env.BUNDLE_ANALYZE
                ? {
                      analyzerMode: 'static',
                      openAnalyzer: true,
                  }
                : { analyzerMode: 'disabled' },
        },
        moduleFederation: isStandAloneMode
            ? undefined
            : {
                  options: {
                      name: remoteAppConfig.name,
                      filename: remoteAppConfig.filename,
                      exposes: remoteAppConfig.exposes,
                      shared: {
                          react: {
                              requiredVersion: deps['react'],
                              singleton: true,
                          },
                          'react-dom': {
                              requiredVersion: deps['react-dom'],
                              singleton: true,
                          },
                          '@vtb-ermo/router': {
                              requiredVersion: deps['@vtb-ermo/router'],
                              singleton: true,
                          },
                          '@vtb-ermo/authorization': {
                              requiredVersion: deps['@vtb-ermo/authorization'],
                              singleton: true,
                          },
                          '@vtb-ermo/notifications': {
                              requiredVersion: deps['@vtb-ermo/notifications'],
                              singleton: true,
                          },
                      },
                  },
              },
        source: {
            define: {
                ...defines,
                DEFINES: defines,
            },
        },
    };
});
