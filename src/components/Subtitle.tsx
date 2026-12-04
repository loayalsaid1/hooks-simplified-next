import { cn } from "cn";

interface SubtitleProps {
	children: React.ReactNode;
	className?: string;
}

export default function Subtitle({ children, className }: SubtitleProps) {
	return (
		<p className={cn("flex items-center gap-2 font-medium text-neutral-400", className)}>
			{children}
			<span aria-hidden className="h-px flex-1 bg-gradient-to-r from-white/30 to-transparent" />
		</p>
	);
}
