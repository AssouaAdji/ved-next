"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useTranslation, type Language, defaultLanguage } from "@/lib/i18n";
import { Menu, X } from "lucide-react";

export function Header() {
	const [currentLanguage, setCurrentLanguage] =
		useState<Language>(defaultLanguage);
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
	const t = useTranslation(currentLanguage);

	const navigation = [
		{ name: t.nav.home, href: "/" },
		{ name: t.nav.sermons, href: "/sermons" },
		{ name: t.nav.events, href: "/events" },
		{ name: t.nav.announcements, href: "/announcements" },
		{ name: t.nav.donations, href: "/donations" },
		{ name: t.nav.about, href: "/about" },
	];

	return (
		<header className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-lg">
			<div className="container mx-auto px-4">
				<div className="flex items-center justify-between h-16">
					{/* Logo */}
					<Link href="/" className="flex items-center space-x-2">
						<div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
							{/* <span className="text-secondary-foreground font-serif font-bold text-lg">
								VED
							</span> */}
							<img
								src="/logo_fr.jpg"
								alt=""
								width={60}
								height={60}
								className="rounded-full"
							/>
						</div>
						<span className="font-serif text-xl font-bold hidden sm:block">
							{t.common.churchName}
						</span>
						<span className="font-serif text-xl font-bold block sm:hidden">
							VED
						</span>
					</Link>

					{/* Desktop Navigation */}
					<nav className="hidden md:flex items-center space-x-8">
						{navigation.map((item) => (
							<Link
								key={item.name}
								href={item.href}
								className="text-primary-foreground hover:text-secondary transition-colors duration-200 font-medium"
							>
								{item.name}
							</Link>
						))}
					</nav>

					{/* Language Switcher & Mobile Menu Button */}
					<div className="flex items-center space-x-4">
						<LanguageSwitcher
							currentLanguage={currentLanguage}
							onLanguageChange={setCurrentLanguage}
						/>

						{/* Mobile menu button */}
						<Button
							variant="ghost"
							size="sm"
							className="md:hidden text-primary-foreground hover:text-secondary"
							onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
						>
							{isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
						</Button>
					</div>
				</div>

				{/* Mobile Navigation */}
				{isMobileMenuOpen && (
					<div className="md:hidden py-4 border-t border-primary-foreground/20">
						<nav className="flex flex-col space-y-2 items-center justify-center">
							{navigation.map((item) => (
								<Link
									key={item.name}
									href={item.href}
									className="text-primary-foreground hover:text-secondary transition-colors duration-200 font-medium py-2 px-4 rounded"
									onClick={() => setIsMobileMenuOpen(false)}
								>
									{item.name}
								</Link>
							))}
						</nav>
					</div>
				)}
			</div>
		</header>
	);
}
