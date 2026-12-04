"use client";

import { useContext } from "react";
import { hookContext } from "./MainHooksComponent";
import HookNotesContent from "./HookNotesContent";

export default function HookNotes() {
	const context = useContext(hookContext);
	const hookName = context?.hookName;

	return (
		<section id="notes">
			<h5 className="subtitle">
				📝My own Small notes on <strong>{hookName}</strong>
			</h5>
			<p>Kinda summary of how I think about the hook.. (Feel free to skip it if it confuses you)</p>
			{hookName && <HookNotesContent key={hookName} hookName={hookName} />}
		</section>
	);
}
