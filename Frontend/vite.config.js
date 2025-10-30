const { defineConfig, splitVendorChunkPlugin } = require("vite");
const react = require("@vitejs/plugin-react-swc");
const path = require("path");
const compression = require("vite-plugin-compression2");

module.exports = defineConfig(({ mode }) => {
  const isProd = mode === "production";
  return {
    plugins: [
      react(),
      splitVendorChunkPlugin(),
      ...(isProd ? [compression({ algorithm: "gzip" })] : []),
    ],
    resolve: {
      extensions: [".js", ".jsx", ".ts", ".tsx", ".json"],
      alias: {
        "vaul@1.1.2": "vaul",
        "sonner@2.0.3": "sonner",
        "recharts@2.15.2": "recharts",
        "react-resizable-panels@2.1.7": "react-resizable-panels",
        "@radix-ui/react-aspect-ratio@1.1.2": "@radix-ui/react-aspect-ratio",
        "@radix-ui/react-alert-dialog@1.1.6": "@radix-ui/react-alert-dialog",
        "@radix-ui/react-accordion@1.2.3": "@radix-ui/react-accordion",
        "@": path.resolve(__dirname, "./src"),
      },
    },
    build: {
      outDir: "dist",
      sourcemap: !isProd,
      minify: "terser",
      terserOptions: {
        compress: {
          drop_console: isProd,
          drop_debugger: isProd,
        },
      },
      rollupOptions: {
        output: {
          manualChunks: {
            ui: ["@/components/ui"],
          },
        },
      },
    },
  };
});
