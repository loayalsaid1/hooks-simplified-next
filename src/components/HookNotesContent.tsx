"use client";

import { useQuery } from "@tanstack/react-query";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { nightOwl } from "react-syntax-highlighter/dist/esm/styles/prism";

export default function HookNotesContent({ hookName }: { hookName: string }) {
	const { data, isPending, isError } = useQuery({
		queryKey: ["hook-notes", hookName],
		queryFn: async () => {
			const res = await fetch(`/notes/${encodeURIComponent(hookName)}.txt`);
			if (res.status === 404) return null;
			if (!res.ok) throw new Error("Failed to load notes");
			return res.text();
		},
	});

	if (isError) return <p>Something went wrong when loading the notes</p>;
	if (isPending) return <p>Loading...</p>;
	if (data === null) {
		return (
			<p>
				<small>(Either I didn&apos;t add the notes yet for {hookName}.. or I added comments to the code )</small>
			</p>
		);
	}
	if (data === undefined) return null;

	return (
		<SyntaxHighlighter
			language="markdown"
			style={nightOwl}
			customStyle={{ maxHeight: "30rem", marginTop: "1rem", borderRadius: "8px", overflow: "hidden" }}
		>
			{data}
		</SyntaxHighlighter>
	);
}
