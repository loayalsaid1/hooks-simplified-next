import { reactHookNames, customHookNames } from "@/lib/hook-meta";
import HooksGroup from "./HooksGroup";
import Subtitle from "./Subtitle";
import type { HookEntry } from "@/lib/hooks";

interface HooksListProps {
	setHookName: (name: string) => void;
	setHookData: (data: HookEntry) => void;
}

export default function HooksList({ setHookName, setHookData }: HooksListProps) {
	return (
		<div className="mb-8 rounded-xl bg-white/5 p-6 text-left shadow-lg">
			<h3 className="mb-5 font-semibold tracking-wide text-neutral-100">Choose a hook</h3>
			<HooksGroup title="⚛ React Hooks" hooksNames={reactHookNames} setHookName={setHookName} setHookData={setHookData} isCustom={false} />
			<HooksGroup title="🧰 Custom Hooks" hooksNames={customHookNames} setHookName={setHookName} setHookData={setHookData} isCustom={true} />
		</div>
	);
}
