import { reactHookNames, customHookNames } from "@/lib/hook-meta";
import HooksGroup from "./HooksGroup";
import type { HookEntry } from "@/lib/hooks";

interface HooksListProps {
	setHookName: (name: string) => void;
	setHookData: (data: HookEntry) => void;
}

export default function HooksList({ setHookName, setHookData }: HooksListProps) {
	return (
		<div className="hooks-list">
			<h3>Choose a hook</h3>
			<HooksGroup title="⚛ React Hooks" hooksNames={reactHookNames} setHookName={setHookName} setHookData={setHookData} isCustom={false} />
			<HooksGroup title="🧰 Custom Hooks" hooksNames={customHookNames} setHookName={setHookName} setHookData={setHookData} isCustom={true} />
		</div>
	);
}
