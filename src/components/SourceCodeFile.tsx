import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Badge } from "@/components/ui/badge";

interface SourceCodeFileProps {
	fileName: string;
	content: string;
}

export default function SourceCodeFile({ fileName, content }: SourceCodeFileProps) {
	return (
		<div>
			<Badge variant="secondary" className="mb-2">
				{fileName}
			</Badge>
			<SyntaxHighlighter
				language="javascript"
				style={vscDarkPlus}
				customStyle={{ maxHeight: "30rem", marginTop: "1rem", borderRadius: "8px", overflow: "hidden" }}
			>
				{content}
			</SyntaxHighlighter>
		</div>
	);
}
