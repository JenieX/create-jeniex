#!/usr/bin/env node
import * as p from "@clack/prompts";
import path from "node:path";
import { cyan } from "kolorist";
import mri from "mri";
import { fileURLToPath } from "node:url";
// src/utils.ts
const root = fileURLToPath(new URL("../", import.meta.url));
const templates = [{
	value: "vue",
	label: "Vue"
}, {
	value: "react",
	label: "React"
}];
function parseArgs(args) {
	return mri(args, {
		alias: {
			t: "template",
			h: "help"
		},
		boolean: ["help"]
	});
}
// src/index.ts
const args = parseArgs(process.argv.slice(2));
async function main() {
	p.intro(cyan("create-jeniex"));
	const projectName = args._[0] || await p.text({
		message: "Project name:",
		placeholder: "my-project",
		validate(value) {
			if (value === void 0 || !value.trim()) return "Project name is required.";
		}
	});
	if (p.isCancel(projectName)) {
		p.cancel("Operation cancelled.");
		return;
	}
	const template = await p.select({
		message: "Select a template:",
		options: templates
	});
	if (p.isCancel(template)) {
		p.cancel("Operation cancelled.");
		return;
	}
	const targetDir = path.resolve(process.cwd(), projectName);
	const sourceDir = path.join(root, `template-${template}`);
	console.log({
		root,
		targetDir,
		sourceDir
	});
}
main();
export {};
