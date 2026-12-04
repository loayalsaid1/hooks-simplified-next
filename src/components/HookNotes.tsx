"use client";

import { useContext } from "react";
import { hookContext } from "./MainHooksComponent";
import HookNotesContent from "./HookNotesContent";
import HookSection from "./HookSection";
import Subtitle from "./Subtitle";

export default function HookNotes() {
	const context = useContext(hookContext);
	const hookName = context?.hookName;

	return (
		<HookSection id="notes">
			<Subtitle className="mb-4 text-neutral-100 text-2xl">
				📝My own Small notes on <strong>{hookName}</strong>
			</Subtitle>
			<p>Kinda summary of how I think about the hook.. (Feel free to skip it if it confuses you)</p>
			{hookName && <HookNotesContent key={hookName} hookName={hookName} />}
		</HookSection>
	);
}
