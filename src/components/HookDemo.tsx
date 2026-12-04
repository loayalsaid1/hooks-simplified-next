"use client";

import { useContext } from "react";
import { hookContext } from "./MainHooksComponent";
import { hooks } from "@/lib/hooks";
import HookSection from "./HookSection";
import Subtitle from "./Subtitle";

export default function HookDemo() {
	const context = useContext(hookContext);
	const hookName = context?.hookName;
	const Main = hookName ? hooks[hookName]?.main : undefined;

	if (!Main) return null;

	return (
		<HookSection id="demo" className="border border-[#f5deb3]">
			<Subtitle className="mb-4 text-neutral-100 text-2xl">
				🛠<strong>{hookName}</strong> Demo
			</Subtitle>
			<Main />
		</HookSection>
	);
}
