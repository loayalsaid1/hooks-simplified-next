"use client";

import { useState } from "react";
import { hooks } from "@/lib/hooks";
import type { HookEntry } from "@/lib/hooks";
import { Button } from "@/components/ui/button";

interface HooksGroupProps {
	title: string;
	hooksNames: string[];
	setHookName: (name: string) => void;
	setHookData: (data: HookEntry) => void;
	isCustom: boolean;
}

export default function HooksGroup({ title, hooksNames, setHookName, setHookData, isCustom }: HooksGroupProps) {
	const [activeHook, setActiveHook] = useState<string | null>(null);

	const handleClick = (name: string) => {
		setHookName(name);
		setHookData(hooks[name]);
		setActiveHook(name);
	};

	return (
		<div className="hooks-group">
			<p className="subtitle">{title}</p>
			<div className="hooks-buttons">
				{hooksNames.map((name) => (
					<Button
						key={name}
						variant="ghost"
						onClick={() => handleClick(name)}
						className={`${isCustom ? "custom-hook-button" : "hook-button"} ${activeHook === name ? "active-hook" : ""}`}
					>
						{name}
					</Button>
				))}
			</div>
		</div>
	);
}
