import path, { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import babel from "@rolldown/plugin-babel";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import { globSync } from "glob";
import Sonda from "sonda/vite";
import dts from "unplugin-dts/vite";
import { defineConfig, esmExternalRequirePlugin } from "vite";
import { libInjectCss } from "vite-plugin-lib-inject-css";

export default defineConfig({
    plugins: [
        react(),
        libInjectCss(),
        dts({
            tsconfigPath: "tsconfig.app.json",
            insertTypesEntry: true,
            exclude: ["src/preview/**", "src/App.tsx", "src/main.tsx"],
        }),
        Sonda(),
        babel({ presets: [reactCompilerPreset()] }),
    ],
    resolve: {
        alias: {
            "@": resolve(import.meta.dirname, "./src"),
        },
    },
    base: "./",
    build: {
        sourcemap: true,
        outDir: "dist",
        copyPublicDir: false,
        lib: {
            entry: resolve(import.meta.dirname, "src/index.ts"),
            formats: ["es"],
            fileName: "index",
        },
        cssCodeSplit: true,
        rolldownOptions: {
            input: Object.fromEntries(
                // 1️⃣ Auto-discovered entries (components + root index + optional styles)
                globSync([
                    "src/components/**/index.ts",
                    "src/index.ts",

                    "src/styles/*.ts",
                ]).map((file) => [
                    // entry name: remove `src/` and extension
                    path.relative(
                        "src",
                        file.slice(0, file.length - path.extname(file).length)
                    ),
                    // absolute file path
                    fileURLToPath(new URL(file, import.meta.url)),
                ])
            ),
            output: {
                chunkFileNames: "chunks/[name]",
                entryFileNames: "[name].js",
                assetFileNames: "assets/[name].[ext]",
            },
            plugins: [
                esmExternalRequirePlugin({
                    external: ["react", "react-dom", "react/jsx-runtime"],
                }),
            ],
            external: [
                "react-aria",
                "react-aria-components",
                "lucide-react",
                "usehooks-ts",
                "clsx",
                "@internationalized/date",
                "react-transition-group",
                "@material/material-color-utilities",
            ],
        },
    },
});
