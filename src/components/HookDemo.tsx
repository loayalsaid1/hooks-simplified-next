"use client";

import { useContext } from "react";
import { hookContext } from "./MainHooksComponent";
import { hooks } from "@/lib/hooks";

export default function HookDemo() {
	const context = useContext(hookContext);
	const hookName = context?.hookName;
	const Main = hookName ? hooks[hookName]?.main : undefined;

	if (!Main) return null;

	return (
		<section id="demo" style={{ border: "1px solid wheat", padding: "1rem", marginBlock: "1rem" }}>
			<h5 className="subtitle">
				🛠<strong>{hookName}</strong> Demo
			</h5>
			<Main />
		</section>
	);
}
