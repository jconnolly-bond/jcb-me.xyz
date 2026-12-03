import { isGitIgnoredSync } from "globby";
import debounce from "debounce";
import { spawn } from "child_process";
import { watch } from "fs";
import { dirname } from "path";

const isIgnored = isGitIgnoredSync({ deep: 0 });

const WAIT = 1000; // 1s
const lint = debounce(() => spawn("npm run lint", { shell: true, stdio: "inherit" }), WAIT);

lint(); // Run lint once to check for initial issues

// Start watching for file changes in project directory
const root = dirname(import.meta.dirname);
watch(root, { recursive: true }, (type, filename) => {
  if (!filename) return;
  if (isIgnored(filename)) return;
  lint();
});