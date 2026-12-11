import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "../src/styles.css";
import PwaRegister from "./pwa-register";
import PwaStatus from "./pwa-status";
import ThemeControl from "./theme-control";

export const metadata: Metadata = {
	title: "PikNirnay — पीक निर्णय",
	description:
		"PikNirnay demonstration. Sample values are not validated farm advice.",
	manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = { themeColor: "#245c3a" };

export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="mr" suppressHydrationWarning>
			<head>
				<Script id="theme-init" strategy="beforeInteractive">
					{
						"try{var t=document.cookie.match(/(?:^|; )pn-theme=(day|night|auto)/);var v=t?t[1]:'auto';document.documentElement.dataset.theme=v==='auto'?(matchMedia('(prefers-color-scheme: dark)').matches?'night':'day'):v}catch(e){document.documentElement.dataset.theme='day'}"
					}
				</Script>
			</head>
			<body>
				<PwaStatus />
				{children}
				<ThemeControl />
				<PwaRegister />
			</body>
		</html>
	);
}
