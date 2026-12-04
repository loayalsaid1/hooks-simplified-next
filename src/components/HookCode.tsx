"use client";

import { useContext, useEffect, useState } from "react";
import { hookContext } from "./MainHooksComponent";
import SourceCodeFile from "./SourceCodeFile";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface SourceFile {
	name: string;
	content: string;
}

export default function HookCode() {
	const context = useContext(hookContext);
	const hookName = context?.hookName;

	return (
		<section id="code">
			<h5 className="subtitle">👩‍💻 Hook Code</h5>
			<p>
				This is <strong>{hookName}</strong> hook. Your anchor is <em>Main.tsx</em>
			</p>
			<div className="source-code">
				{hookName && <HookSourceFiles key={hookName} hookName={hookName} />}
			</div>
		</section>
	);
}

function HookSourceFiles({ hookName }: { hookName: string }) {
	const [files, setFiles] = useState<SourceFile[] | null>(null);
	const [error, setError] = useState(false);

	useEffect(() => {
		let cancelled = false;
		fetch(`/api/hook-source?hook=${encodeURIComponent(hookName)}`)
			.then((res) => {
				if (!res.ok) throw new Error("Failed to load source");
				return res.json();
			})
			.then((data: { files: SourceFile[] }) => {
				if (!cancelled) setFiles(data.files);
			})
			.catch(() => {
				if (!cancelled) setError(true);
			});
		return () => {
			cancelled = true;
		};
	}, [hookName]);

	if (error) return <p>Error Loading Files</p>;
	if (!files) return <p>Loading...</p>;

	return (
		<Card>
			<CardHeader>
				<CardTitle>Source files</CardTitle>
			</CardHeader>
			<CardContent className="flex flex-col gap-4">
				{files.map((file) => (
					<SourceCodeFile key={file.name} fileName={file.name} content={file.content} />
				))}
			</CardContent>
		</Card>
	);
}
