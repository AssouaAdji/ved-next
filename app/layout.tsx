import type React from "react";
import type { Metadata } from "next";
import { Open_Sans, Playfair_Display } from "next/font/google";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import { Suspense } from "react";
import "./globals.css";

const openSans = Open_Sans({
	subsets: ["latin"],
	variable: "--font-open-sans",
	display: "swap",
});

const playfairDisplay = Playfair_Display({
	subsets: ["latin"],
	variable: "--font-playfair-display",
	display: "swap",
});

export const metadata: Metadata = {
	title: "VED - Maroua Cameroun",
	description:
		"Site officiel de la vraie Église de Dieu  - Prédications, Événements, Annonces et plus",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="fr">
			<body
				className={`font-sans ${openSans.variable} ${playfairDisplay.variable} ${GeistMono.variable} antialiased`}
			>
				<Suspense fallback={null}>{children}</Suspense>
				<Analytics />
			</body>
		</html>
	);
}
