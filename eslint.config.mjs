import markdown from "@eslint/markdown";
import { defineConfig, globalIgnores } from "eslint/config";
import markdownPreferences from "eslint-plugin-markdown-preferences";
import yml from "eslint-plugin-yml";

export default defineConfig([
	globalIgnores(["pnpm-lock.yaml", "CHANGELOG.md"]),
	...yml.configs.recommended,
	{
		files: ["**/*.{yml,yaml}"],
		rules: { "yml/file-extension": ["error", { extension: "yml" }] },
	},
	{
		files: ["**/*.md"],
		plugins: { markdown, "markdown-preferences": markdownPreferences },
		language: "markdown/gfm",
		extends: ["markdown/recommended"],
		rules: {
			"markdown-preferences/heading-casing": [
				"error",
				{
					style: "Sentence case",
					preserveWords: ["PR"],
				},
			],
		},
	},
]);
