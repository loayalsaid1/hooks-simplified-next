"use client";

import React, { useState } from "react";
import HooksList from "./HooksList";
import Hook from "./Hook";
import type { HookEntry } from "@/lib/hooks";

export const hookContext = React.createContext<{
	hookName?: string;
} & Partial<HookEntry> | null>(null);
export const hookType = React.createContext<null>(null);

export default function MainHooksComponent() {
	const [hookName, setHookName] = useState<string>();
	const [hookData, setHookData] = useState<HookEntry>();

	return (
		<main>
			<HooksList setHookName={setHookName} setHookData={setHookData} />
			<hr />

			{!hookName ? (
				<div>Choose a hook from the list above</div>
			) : (
				<hookContext.Provider value={{ hookName, ...hookData }}>
					<Hook />
				</hookContext.Provider>
			)}
		</main>
	);
}
