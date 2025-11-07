const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const CssMinimizerWebpackPlugin = require("css-minimizer-webpack-plugin");
const CopyWebpackPlugin = require("copy-webpack-plugin");
const HtmlWebpackPlugin = require("html-webpack-plugin");
// const { VueLoaderPlugin } = require("vue-loader")
const path = require("path");
const { DefinePlugin } = require("webpack");
const TerserWebpackPlugin = require("terser-webpack-plugin");
const Dotenv = require("dotenv-webpack");
const ReactRefreshWebpackPlugin = require("@pmmmwh/react-refresh-webpack-plugin");

/**
 * 环境：6种
 * 开发环境：development 代理环境 dev
 * 开发环境：development 代理环境 test
 * 部署环境：production 代理环境 dev
 * 部署环境：production 代理环境 test
 * 部署环境：production 代理环境 pre
 * 部署环境：production 代理环境 master
 */

const isProdcution = process.env.NODE_ENV === "production" ? true : false;

const getStyleLoaders = (pre) => {
    return [
        // 针对vue项目
        isProdcution ? MiniCssExtractPlugin.loader : "style-loader",
        "css-loader",
        {
            // 处理css兼容性
            // 配合package.json之中的browserslist来指定兼容性做到什么程度
            loader: "postcss-loader",
            options: {
                postcssOptions: {
                    plugins: ["postcss-preset-env"],
                },
            },
        },
        pre && pre === "sass-loader"
            ? {
                  loader: "sass-loader",
              }
            : pre === "less-loader"
              ? {
                    loader: "less-loader",
                }
              : pre,
    ].filter(Boolean);
};

const envFile = `${process.env.DOTENV_CONFIG_PATH}`;

module.exports = {
    entry: "./src/main.jsx",
    output: {
        filename: "static/js/[name].js",
        path: isProdcution ? path.resolve(__dirname, "../dist") : undefined,
        chunkFilename: "static/js/[name].[hash:10].chunk.js",
        assetModuleFilename: "static/assets/[hash:10][ext]",
        clean: true,
        publicPath: "/",
    },
    resolve: {
        extensions: [".js", ".json", ".jsx"],
        alias: {
            "@": path.resolve(__dirname, "../src"),
        },
    },
    module: {
        rules: [
            {
                oneOf: [
                    {
                        test: /\.css$/,
                        use: getStyleLoaders(),
                    },
                    {
                        test: /\.less$/,
                        use: getStyleLoaders("less-loader"),
                    },
                    {
                        test: /\.s[ac]ss$/,
                        use: getStyleLoaders("sass-loader"),
                    },
                    {
                        test: /\.styl$/,
                        use: getStyleLoaders("stylus-loader"),
                    },
                    // 处理图片
                    {
                        test: /\.(jpe?g|png|gif|webp)$/,
                        type: "asset",
                        parser: {
                            dataUrlCondition: {
                                maxSize: 10 * 1024, // 小于10kb- base64
                            },
                        },
                    },
                    // 处理其他字体资源
                    {
                        test: /\.(woff2?|ttf)$/,
                        type: "asset/resource",
                    },
                ],
            },
            // 处理js  eslint babel
            {
                test: /\.jsx?$/,
                exclude: /node_modules/,
                use: {
                    loader: "babel-loader",
                    options: {
                        presets: [
                            [
                                "@babel/preset-env",
                                {
                                    useBuiltIns: "usage",
                                    corejs: 3,
                                },
                            ],
                            "@babel/preset-react", // 👈 加这一行！
                        ],
                        plugins: [
                            "babel-plugin-react-compiler",
                            !isProdcution && "react-refresh/babel",
                        ].filter(Boolean),
                    },
                },
            },
            // {
            //     test: /\.vue$/,
            //     loader: "vue-loader",
            //     options: {
            //         cacheDirectory: path.resolve(__dirname, "../node_modules/.cache/vue-loader")
            //     }
            // },
        ],
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: path.resolve(__dirname, "../public/index.html"),
            inject: "body", // 明确指定注入到 body 里
            // cdnTag: cdn
        }),
        new Dotenv({
            path: path.resolve(__dirname, envFile),
        }),
        isProdcution &&
            new MiniCssExtractPlugin({
                filename: "static/css/[name].[contenthash:10].css",
                chunkFilename: "static/css/[name].[contenthash:10].chunk.css",
            }),
        isProdcution &&
            new CopyWebpackPlugin({
                patterns: [
                    {
                        from: path.resolve(__dirname, "../public"),
                        to: path.resolve(__dirname, "../dist"),
                        globOptions: {
                            // 忽律index.html文件
                            ignore: ["**/index.html"],
                        },
                    },
                ],
            }),
        !isProdcution && new ReactRefreshWebpackPlugin(),
    ].filter(Boolean),
    optimization: {
        splitChunks: {
            chunks: "all",
            cacheGroups: {
                vue: {
                    test: /[\\/]node_modules[\\/]vue(.*)?[\\/]/,
                    name: "vue-chunk",
                    priority: 30,
                },
                vendors: {
                    test: /[\\/]node_modules[\\/]/,
                    name(module) {
                        // 拆分每个依赖为单独文件
                        const packageName = module.context.match(
                            /[\\/]node_modules[\\/](.*?)([\\/]|$)/,
                        )[1];
                        return `npm.${packageName.replace("@", "")}`;
                    },
                    priority: 10,
                },
            },
        },
        // 代码分割会导致缓存失效，因为每次都需要重新引入，名字就会发生变化
        runtimeChunk: {
            name: (entrypoint) => `runtime-${entrypoint.name}.js`,
        },
        minimize: isProdcution,
        minimizer: [
            new CssMinimizerWebpackPlugin(),
            new TerserWebpackPlugin({
                parallel: 2, // 开启多线程压缩
                exclude: /node_modules/, // 正则匹配 node_modules
                terserOptions: {
                    compress: {
                        drop_console: true,
                        drop_debugger: true,
                    },
                },
            }),
        ],
    },
    mode: isProdcution ? "production" : "development",
    performance: false,
    devtool: isProdcution ? "source-map" : "cheap-module-source-map",
    devServer: {
        host: "local-cms.edianzu.cn", // 根据需要配置
        port: 9700,
        open: false,
        hot: true,
        // 解决html5 history 刷新404 的问题
        historyApiFallback: true,
        // proxy: [
        //     {
        //         context: [
        //             '/product',
        //             '/upload',
        //             '/stati',
        //             '/sku',
        //             '/video',
        //             '/seckill',
        //             '/order',
        //             '/bid',
        //             '/user',
        //             '/operator',
        //             '/app',
        //             '/banner',
        //             '/invoice',
        //             '/dic'
        //         ],
        //         target: 'https://test-epaiji.edianzu.cn',
        //         changeOrigin: true,
        //     }
        // ]
    },
};
