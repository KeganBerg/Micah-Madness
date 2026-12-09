import { defineConfig } from 'vite';

// Relative base so the build works from GitHub Pages or any sub-folder.
export default defineConfig({
  base: './',
  // Inline small images (like Micah) so the game is one self-contained bundle. Sound files stay
  // separate: they load after the first tap, so they don't slow the first screen.
  build: { assetsInlineLimit: (file, content) => !/\.(wav|mp3)$/.test(file) && content.length < 64 * 1024 },
});
