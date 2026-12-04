import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: {
		default: "Hooks Simplified — React Hooks Demos & Notes",
		template: "%s | Hooks Simplified",
	},
	description:
		"Interactive demos, source code, and personal notes for every React hook — useState alternatives like useReducer, useMemo, useCallback, useRef, useContext, and popular custom hooks.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html
			lang="en"
			className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
		>
			<body className="min-h-full flex flex-col">{children}</body>
		</html>
	);
}
