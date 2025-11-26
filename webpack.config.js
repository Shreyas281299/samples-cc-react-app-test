const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const { merge } = require("webpack-merge");
const webpack = require("webpack");

// Helper function to resolve paths relative to the monorepo root
console.log(__dirname);

module.exports = {
  entry: "./src/index.tsx", // Entry file for bundling
  resolve: {
    extensions: [".ts", ".tsx", ".js", ".jsx", ".scss"],
    fallback: {
      fs: false,
      process: require.resolve("process/browser"),
      crypto: require.resolve("crypto-browserify"),
      querystring: require.resolve("querystring-es3"),
      os: require.resolve("os-browserify/browser"),
      stream: require.resolve("stream-browserify"),
      vm: require.resolve("vm-browserify"),
      util: require.resolve("util/"),
      url: require.resolve("url/"),
    },
  },
  module: {
    rules: [
      {
        test: /\.(ts|tsx)$/,
        exclude: /node_modules/,
        use: "ts-loader",
      },
      {
        test: /\.css$/,
        use: ["style-loader", "css-loader"],
        include: [
          path.resolve(__dirname, "node_modules/@momentum-ui"), // Include specific node module,
          path.resolve(__dirname, "node_modules/react-toastify"), // Include specific node module
          path.resolve(__dirname, "node_modules/@momentum-design"),
        ],
      },
      {
        test: /\.scss$/,
        use: [
          "style-loader", // Injects styles into DOM
          "css-loader", // Turns CSS into CommonJS
          "sass-loader", // Compiles Sass to CSS
        ],
        include: [
          path.resolve(__dirname, "node_modules/@momentum-ui"), // Include specific node module
          path.resolve(__dirname, "node_modules/@momentum-design"),
        ],
      },
      {
        test: /\.(woff|woff2|eot|ttf|otf)$/,
        include: [
          path.resolve(__dirname, "node_modules/@momentum-ui"),
          path.resolve(__dirname, "node_modules/@momentum-design"),
        ],
        type: "asset/resource",
        generator: {
          filename: "fonts/[name][ext][query]",
        },
      },
      {
        test: /\.(png|jpg|gif|svg)$/,
        include: [
          path.resolve(__dirname, "node_modules/@momentum-ui"),
          path.resolve(__dirname, "node_modules/@momentum-design"),
        ],

        type: "asset/resource",
        generator: {
          filename: "images/[name][ext][query]",
        },
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: "./public/index.html", // Template HTML file
      filename: "index.html",
    }),
    new webpack.ProvidePlugin({
      process: "process/browser",
    }),
  ],
  devServer: {
    static: path.join(__dirname, "public"), // Serve files from public folder
    compress: true, // Enable gzip compression
    port: 3000, // Port for the dev server
    hot: true, // Enable hot module replacement
    open: false, // Open the app in browser on start
    liveReload: true, // Reload page on changes
  },
  stats: {
    warningsFilter: [/sass-loader/],
  },
};
