import { promises as fs } from "fs";
import path from "path";
import { NextRequest } from "next/server";
import { hookMeta } from "@/lib/hook-meta";

export async function GET(request: NextRequest) {
	const hook = request.nextUrl.searchParams.get("hook");
	const meta = hook ? hookMeta[hook] : undefined;

	if (!hook || !meta) {
		return Response.json({ error: "Unknown hook" }, { status: 404 });
	}

	const dir = path.join(process.cwd(), "src", meta.isCustomHook ? path.join("customHooks", hook) : hook);

	let entries: string[];
	try {
		entries = await fs.readdir(dir);
	} catch {
		return Response.json({ error: "Hook directory not found" }, { status: 404 });
	}

	const codeFiles = entries.filter((name) => /\.(tsx?|jsx?)$/.test(name));
	codeFiles.sort((a, b) => {
		const aMain = a.startsWith("Main.") ? 0 : 1;
		const bMain = b.startsWith("Main.") ? 0 : 1;
		return aMain - bMain || a.localeCompare(b);
	});

	const files = await Promise.all(
		codeFiles.map(async (name) => ({
			name,
			content: await fs.readFile(path.join(dir, name), "utf8"),
		}))
	);

	return Response.json({ files });
}
