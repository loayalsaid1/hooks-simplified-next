"use client";

import { useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import { hookContext } from "./MainHooksComponent";
import SourceCodeFile from "./SourceCodeFile";
import HookSection from "./HookSection";
import Subtitle from "./Subtitle";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface SourceFile {
	name: string;
	content: string;
}

export default function HookCode() {
	const context = useContext(hookContext);
	const hookName = context?.hookName;

	return (
		<HookSection id="code">
			<Subtitle className="mb-4 text-neutral-100 text-2xl">👩‍💻 Hook Code</Subtitle>
			<p>
				This is <strong>{hookName}</strong> hook. Your anchor is <em>Main.tsx</em>
			</p>
			<div className="mt-6">
				{hookName && <HookSourceFiles key={hookName} hookName={hookName} />}
			</div>
		</HookSection>
	);
}

function HookSourceFiles({ hookName }: { hookName: string }) {
	const { data, isPending, isError } = useQuery({
		queryKey: ["hook-source", hookName],
		queryFn: async () => {
			const res = await fetch(`/api/hook-source?hook=${encodeURIComponent(hookName)}`);
			if (!res.ok) throw new Error("Failed to load source");
			return res.json() as Promise<{ files: SourceFile[] }>;
		},
	});

	if (isError) return <p>Error Loading Files</p>;
	if (isPending || !data) return <p>Loading...</p>;

	return (
		<Card>
			<CardHeader>
				<CardTitle>Source files</CardTitle>
			</CardHeader>
			<CardContent className="flex flex-col gap-4">
				{data.files.map((file) => (
					<SourceCodeFile key={file.name} fileName={file.name} content={file.content} />
				))}
			</CardContent>
		</Card>
	);
}
