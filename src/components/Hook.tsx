"use client";

import { useContext } from "react";
import { hookContext } from "./MainHooksComponent";
import HookDemo from "./HookDemo";
import HookCode from "./HookCode";
import HookNotes from "./HookNotes";
import HookVideo from "./HookVideo";
import { Button } from "@/components/ui/button";

export default function Hook() {
	const context = useContext(hookContext);
	const hookName = context?.hookName;

	return (
		<div className="hook-details">
			<h1>{hookName}</h1>
			<nav className="text-slate-800 mt-2 mb-8 flex flex-wrap justify-center gap-2">
				<Button variant="outline" nativeButton={false} render={<a href="#demo" />}>
					🛠 Demo
				</Button>
				<Button variant="outline" nativeButton={false} render={<a href="#code" />}>
					👩‍💻 Code
				</Button>
				<Button variant="outline" nativeButton={false} render={<a href="#notes" />}>
					📝 Notes
				</Button>
				<Button variant="outline" nativeButton={false} render={<a href="#video" />}>
					📺 Video
				</Button>
			</nav>
			<HookDemo />
			<HookCode />
			<HookNotes />
			<HookVideo />
		</div>
	);
}
