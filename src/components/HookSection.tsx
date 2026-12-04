import { cn } from "cn";

const gradients = {
	demo: "bg-hook-section-demo",
	code: "bg-hook-section-code",
	notes: "bg-hook-section-notes",
	video: "bg-hook-section-video",
} as const;

interface HookSectionProps {
	id: keyof typeof gradients;
	children: React.ReactNode;
	className?: string;
}

export default function HookSection({ id, children, className }: HookSectionProps) {
	return (
		<section
			id={id}
			className={cn(
				"my-8 rounded-xl p-6 text-xl text-neutral-200 shadow-md",
				"[&_p]:mt-2 [&_p]:leading-relaxed",
				gradients[id],
				className
			)}
		>
			{children}
		</section>
	);
}
