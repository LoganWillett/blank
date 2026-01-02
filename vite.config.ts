import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/**
 * GitHub Pages needs a non-root base path like "/REPO_NAME/".
 * This auto-detects in GitHub Actions where GITHUB_REPOSITORY is set ("owner/repo").
 * In local/Codespaces dev, it stays "/".
 */
const repo = process.env.GITHUB_REPOSITORY?.split("/")[1];

export default defineConfig({
  base: repo ? `/${repo}/` : "/",
  plugins: [react()]
});
