"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslation, type Language, defaultLanguage } from "@/lib/i18n";
import {
	MapPin,
	Phone,
	Mail,
	Clock,
	Facebook,
	Instagram,
	Youtube,
} from "lucide-react";

export function Footer() {
	const [currentLanguage] = useState<Language>(defaultLanguage);
	const t = useTranslation(currentLanguage);

	const socialLinks = [
		{ name: "Facebook", icon: Facebook, href: "#" },
		{ name: "Instagram", icon: Instagram, href: "#" },
		{ name: "YouTube", icon: Youtube, href: "#" },
	];

	const quickLinks = [
		{ name: t.nav.sermons, href: "/sermons" },
		{ name: t.nav.events, href: "/events" },
		{ name: t.nav.donations, href: "/donations" },
		{ name: t.nav.about, href: "/about" },
	];

	return (
		<footer className="bg-primary text-primary-foreground">
			<div className="container mx-auto px-4 py-12">
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
					{/* Church Info */}
					<div className="space-y-4">
						<div className="flex items-center space-x-2">
							<div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
								{/* <span className="text-secondary-foreground font-serif font-bold text-lg">
									VED
								</span> */}
								<img
									src="/logo_en.jpg"
									alt=""
									width={60}
									height={60}
									className="rounded-full"
								/>
							</div>
							<span className="font-serif text-xl font-bold">
								{currentLanguage === "fr"
									? "Vraie Église de Dieu"
									: "True Church of God"}
							</span>
						</div>
						<p className="text-primary-foreground/80 text-sm leading-relaxed">
							{currentLanguage === "fr"
								? "Une communauté de foi dédiée à l'amour, au service et à la croissance spirituelle."
								: "A faith community dedicated to love, service, and spiritual growth."}
						</p>
					</div>

					{/* Contact Info */}
					<div className="space-y-4">
						<h3 className="font-serif text-lg font-semibold">
							{currentLanguage === "fr" ? "Contact" : "Contact"}
						</h3>
						<div className="space-y-3 text-sm">
							<div className="flex items-start space-x-3">
								<MapPin
									size={16}
									className="text-secondary mt-0.5 flex-shrink-0"
								/>
								<span className="text-primary-foreground/80">
									Pont-Vert
									<br />
									Maroua Cameroun
								</span>
							</div>
							<div className="flex items-center space-x-3">
								<Phone size={16} className="text-secondary flex-shrink-0" />
								<span className="text-primary-foreground/80">
									+237 123 456 789
								</span>
							</div>
							<div className="flex items-center space-x-3">
								<Mail size={16} className="text-secondary flex-shrink-0" />
								<span className="text-primary-foreground/80">
									contact@ved.cm
								</span>
							</div>
						</div>
					</div>

					{/* Service Times */}
					<div className="space-y-4">
						<h3 className="font-serif text-lg font-semibold">
							{currentLanguage === "fr"
								? "Horaires des Services"
								: "Service Times"}
						</h3>
						<div className="space-y-3 text-sm">
							<div className="flex items-start space-x-3">
								<Clock
									size={16}
									className="text-secondary mt-0.5 flex-shrink-0"
								/>
								<div className="text-primary-foreground/80">
									<div className="font-medium">
										{currentLanguage === "fr" ? "Dimanche" : "Sunday"}
									</div>
									<div>
										7h30 -{" "}
										{currentLanguage === "fr"
											? "École du Dimanche"
											: "Sunday School"}
									</div>
									<div>
										9h00 -{" "}
										{currentLanguage === "fr"
											? "Culte Principal"
											: "Main Service"}
									</div>
								</div>
							</div>
							<div className="flex items-start space-x-3">
								<Clock
									size={16}
									className="text-secondary mt-0.5 flex-shrink-0"
								/>
								<div className="text-primary-foreground/80">
									<div className="font-medium">
										{currentLanguage === "fr" ? "Mercredi" : "Wednesday"}
									</div>
									<div>
										16h00 -{" "}
										{currentLanguage === "fr"
											? "Culte d'édification"
											: "Bible Study"}
									</div>
								</div>
							</div>
						</div>
					</div>

					{/* Quick Links & Social */}
					<div className="space-y-4">
						<h3 className="font-serif text-lg font-semibold">
							{currentLanguage === "fr" ? "Liens Rapides" : "Quick Links"}
						</h3>
						<div className="space-y-2">
							{quickLinks.map((link) => (
								<Link
									key={link.name}
									href={link.href}
									className="block text-sm text-primary-foreground/80 hover:text-secondary transition-colors duration-200"
								>
									{link.name}
								</Link>
							))}
						</div>

						{/* Social Media */}
						<div className="pt-4">
							<h4 className="font-medium text-sm mb-3">
								{currentLanguage === "fr" ? "Suivez-nous" : "Follow Us"}
							</h4>
							<div className="flex space-x-3">
								{socialLinks.map((social) => (
									<Link
										key={social.name}
										href={social.href}
										className="text-primary-foreground/80 hover:text-secondary transition-colors duration-200"
									>
										<social.icon size={20} />
									</Link>
								))}
							</div>
						</div>
					</div>
				</div>

				{/* Bottom Bar */}
				<div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
					<p className="text-sm text-primary-foreground/60">
						&copy 2025{" "}
						{currentLanguage === "fr"
							? "Vraie Église de Dieu"
							: "True Church of God"}
						.
						{currentLanguage === "fr"
							? " Tous droits réservés."
							: " All rights reserved."}
					</p>
				</div>
			</div>
		</footer>
	);
}
