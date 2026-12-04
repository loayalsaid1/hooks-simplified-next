"use client";

import { useContext } from "react";
import { hookContext } from "./MainHooksComponent";
import HookSection from "./HookSection";
import Subtitle from "./Subtitle";

export default function HookVideo() {
	const context = useContext(hookContext);
	const { hookName, videoLink, isCustomHook, documentation, hookBlogArticle } = context ?? {};

	if (!hookName || !videoLink) return null;

	const videoId = new URL(videoLink).searchParams.get("v");

	return (
		<HookSection id="video">
			<Subtitle className="mb-4 text-neutral-100 text-2xl">📺 Hook Vidoe</Subtitle>
			<p>
				Here is a tutorial explaining the <strong>{hookName}</strong> {isCustomHook && "among other 4"}
			</p>
			<small>Again... WRITE THE CODE YOURSELF.. Bit by bit untill it&apos;s reasonable at your mind... not at one session even..</small>
			<div className="mt-5 text-left">
				{!isCustomHook ? (
					<>
						<a
							href={documentation}
							target="_blank"
							rel="noopener noreferrer"
							className="mb-2 block rounded-md bg-white/5 p-2 text-neutral-300 no-underline transition-all hover:translate-x-1 hover:bg-white/10 hover:text-white"
						>
							The Official Documentation
						</a>
						<a
							href={hookBlogArticle}
							target="_blank"
							rel="noopener noreferrer"
							className="mb-2 block rounded-md bg-white/5 p-2 text-neutral-300 no-underline transition-all hover:translate-x-1 hover:bg-white/10 hover:text-white"
						>
							{hookName} Blog Article
						</a>
					</>
				) : (
					<a
						href="https://blog.webdevsimplified.com/2019-11/how-to-write-custom-hooks/"
						target="_blank"
						rel="noopener noreferrer"
						className="mb-2 block rounded-md bg-white/5 p-2 text-neutral-300 no-underline transition-all hover:translate-x-1 hover:bg-white/10 hover:text-white"
					>
						Custom Hooks Blog Article
					</a>
				)}
			</div>
			<iframe
				className="mt-4 aspect-video w-full rounded-lg shadow-lg"
				src={`https://www.youtube.com/embed/${videoId}`}
				title={hookName}
				allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
				referrerPolicy="strict-origin-when-cross-origin"
				allowFullScreen
			/>
		</HookSection>
	);
}
