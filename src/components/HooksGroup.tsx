"use client";

import { useState } from "react";
import { hooks } from "@/lib/hooks";
import type { HookEntry } from "@/lib/hooks";
import { cn } from "cn";
import Subtitle from "./Subtitle";

const buttonStyles = {
	react:
		"border-hook-react-edge text-white hover:border-hook-react-edge-hover bg-hook-react hover:bg-hook-react-hover",
	custom:
		"border-hook-custom-edge text-white hover:border-hook-custom-edge-hover bg-hook-custom hover:bg-hook-custom-hover",
} as const;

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
		<div className="mb-5">
			<Subtitle className="mb-3 text-sm">{title}</Subtitle>
			<div className="flex flex-wrap justify-start gap-2">
				{hooksNames.map((name) => (
					<button
						key={name}
						type="button"
						onClick={() => handleClick(name)}
						className={cn(
							"cursor-pointer rounded-lg px-2.5 py-1 text-sm font-medium text-neutral-200 shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0",
							isCustom ? buttonStyles.custom : buttonStyles.react,
							activeHook === name && "relative z-10 -translate-y-0.5 ring-2 ring-white/50"
						)}
					>
						{name}
					</button>
				))}
			</div>
		</div>
	);
}
