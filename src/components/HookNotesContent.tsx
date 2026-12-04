"use client";

import { useEffect, useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { nightOwl } from "react-syntax-highlighter/dist/esm/styles/prism";

export default function HookNotesContent({ hookName }: { hookName: string }) {
	const [isNotFound, setIsNotFound] = useState(false);
	const [hookNotes, setHookNotes] = useState<string | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(false);

	useEffect(() => {
		let cancelled = false;
		fetch(`/notes/${encodeURIComponent(hookName)}.txt`)
			.then((res) => {
				if (res.ok) return res.text();
				if (res.status === 404) {
					setIsNotFound(true);
					return null;
				}
				throw new Error("Failed to load notes");
			})
			.then((text) => {
				if (!cancelled && text !== null) setHookNotes(text);
			})
			.catch(() => {
				if (!cancelled) setError(true);
			})
			.finally(() => {
				if (!cancelled) setLoading(false);
			});
		return () => {
			cancelled = true;
		};
	}, [hookName]);

	if (isNotFound) {
		return (
			<p>
				<small>(Either I didn&apos;t add the notes yet for {hookName}.. or I added comments to the code )</small>
			</p>
		);
	}
	if (loading) return <p>Loading...</p>;
	if (error) return <p>Something went wrong when loading the notes</p>;
	if (hookNotes === null) return null;

	return (
		<SyntaxHighlighter language="markdown" style={nightOwl}>
			{hookNotes}
		</SyntaxHighlighter>
	);
}
