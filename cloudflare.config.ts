import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "cv-builder",
		compatibilityDate: "2026-12-25",
		assets: {
			notFoundHandling: "single-page-application",
		},
	},
});
