// Generates dark-theme copies of the CV modules, pointing to dark-compatible logos.
// The CV itself lives in the src/cv submodule; only relative asset paths are rewritten.
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const source = join(root, "src/cv");
const target = join(root, "src/cv-dark");

rmSync(target, { recursive: true, force: true });

for (const lang of ["en", "fr"]) {
	const from = join(source, "modules_" + lang);
	const to = join(target, "modules_" + lang);
	mkdirSync(to, { recursive: true });

	for (const file of readdirSync(from)) {
		if (!file.endsWith(".typ")) continue;
		const content = readFileSync(join(from, file), "utf8")
			.replaceAll('"../assets/logos/', '"../../cv-dark-assets/logos/')
			.replaceAll('"../assets/publications.bib"', '"../../cv/assets/publications.bib"');
		writeFileSync(join(to, file), content);
	}
}

