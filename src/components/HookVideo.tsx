"use client";

import { useContext } from "react";
import { hookContext } from "./MainHooksComponent";

export default function HookVideo() {
	const context = useContext(hookContext);
	const { hookName, videoLink, isCustomHook, documentation, hookBlogArticle } = context ?? {};

	if (!hookName || !videoLink) return null;

	const videoId = new URL(videoLink).searchParams.get("v");

	return (
		<section id="video">
			<h5 className="subtitle">📺 Hook Vidoe</h5>
			<p>
				Here is a tutorial explaining the <strong>{hookName}</strong> {isCustomHook && "among other 4"}
			</p>
			<small>Again... WRITE THE CODE YOURSELF.. Bit by bit untill it&apos;s reasonable at your mind... not at one session even..</small>
			<div className="articles">
				{!isCustomHook ? (
					<>
						<a href={documentation} target="_blank" rel="noopener noreferrer">
							The Official Documentation
						</a>
						<a href={hookBlogArticle} target="_blank" rel="noopener noreferrer">
							{hookName} Blog Article
						</a>
					</>
				) : (
					<a href="https://blog.webdevsimplified.com/2019-11/how-to-write-custom-hooks/" target="_blank" rel="noopener noreferrer">
						Custom Hooks Blog Article
					</a>
				)}
			</div>
			<iframe
				className="hook-video"
				src={`https://www.youtube.com/embed/${videoId}`}
				title={hookName}
				allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
				referrerPolicy="strict-origin-when-cross-origin"
				allowFullScreen
			/>
		</section>
	);
}
