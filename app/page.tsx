"use client";

import { useState } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { useTranslation, type Language, defaultLanguage } from "@/lib/i18n";
import {
	Calendar,
	Clock,
	MapPin,
	Play,
	Heart,
	BookOpen,
	Megaphone,
} from "lucide-react";
import Link from "next/link";

// Sample data
const sampleSermons = [
	{
		id: 1,
		title: { fr: "La foi en action", en: "Faith in Action" },
		date: "2024-01-15",
		speaker: "Pasteur Jean Martin",
		series: { fr: "Vie chrétienne", en: "Christian Life" },
		duration: "45:32",
		image: "/church-sermon-faith.png",
	},
	{
		id: 2,
		title: { fr: "L'amour de Dieu", en: "God's Love" },
		date: "2024-01-08",
		speaker: "Pasteur Marie Dubois",
		series: { fr: "Fondements", en: "Foundations" },
		duration: "38:15",
		image: "/church-love-heart.jpg",
	},
	{
		id: 3,
		title: { fr: "Marcher dans la lumière", en: "Walking in the Light" },
		date: "2024-01-01",
		speaker: "Pasteur Jean Martin",
		series: { fr: "Nouvelle année", en: "New Year" },
		duration: "42:20",
		image: "/church-light-spiritual.jpg",
	},
];

const sampleEvents = [
	{
		id: 1,
		title: { fr: "Culte de Noël", en: "Christmas Service" },
		date: "2024-12-24",
		time: "18:00",
		location: { fr: "Vraie Église de Dieu", en: "True Church of God" },
		description: {
			fr: "Célébration spéciale de Noël avec chants et message inspirant",
			en: "Special Christmas celebration with songs and inspiring message",
		},
		image: "/christmas-church-celebration.jpg",
	},
	{
		id: 2,
		title: { fr: "Soirée de prière", en: "Prayer Night" },
		date: "2024-01-20",
		time: "19:30",
		location: { fr: "Salle de prière", en: "Prayer Room" },
		description: {
			fr: "Temps de prière communautaire et d'intercession",
			en: "Community prayer and intercession time",
		},
		image: "/prayer-hands-church.jpg",
	},
	{
		id: 3,
		title: { fr: "Conférence jeunesse", en: "Youth Conference" },
		date: "2024-02-10",
		time: "14:00",
		location: { fr: "Grand auditorium", en: "Main Auditorium" },
		description: {
			fr: "Conférence spéciale pour les jeunes avec ateliers",
			en: "Special youth conference with workshops",
		},
		image: "/youth-conference-church.jpg",
	},
];

const sampleAnnouncements = [
	{
		id: 1,
		title: { fr: "Nouvelle série de prédications", en: "New Sermon Series" },
		date: "2024-01-10",
		category: { fr: "Général", en: "General" },
		content: {
			fr: "Nous commençons une nouvelle série sur les fruits de l'Esprit",
			en: "We're starting a new series on the fruits of the Spirit",
		},
		isNew: true,
	},
	{
		id: 2,
		title: {
			fr: "Collecte pour les nécessiteux",
			en: "Collection for the Needy",
		},
		date: "2024-01-08",
		category: { fr: "Urgent", en: "Urgent" },
		content: {
			fr: "Collecte de vêtements chauds pour l'hiver",
			en: "Collection of warm clothes for winter",
		},
		isNew: true,
	},
	{
		id: 3,
		title: {
			fr: "Inscription école du dimanche",
			en: "Sunday School Registration",
		},
		date: "2024-01-05",
		category: { fr: "Activités", en: "Activities" },
		content: {
			fr: "Les inscriptions pour l'école du dimanche sont ouvertes",
			en: "Sunday school registrations are now open",
		},
		isNew: false,
	},
];

export default function HomePage() {
	const [currentLanguage] = useState<Language>(defaultLanguage);
	const t = useTranslation(currentLanguage);

	return (
		<div className="min-h-screen bg-background">
			<Header />

			{/* Hero Section */}
			<section className="relative bg-gradient-to-br from-primary to-primary/90 text-primary-foreground">
				<div className="absolute inset-0 bg-black/20"></div>
				<div
					className="relative bg-cover bg-center bg-no-repeat"
					style={{
						backgroundImage: "url('/church-interior-warm-light-community.jpg')",
					}}
				>
					<div className="absolute inset-0 bg-primary/80"></div>
					<div className="relative container mx-auto px-4 py-24 lg:py-32">
						<div className="max-w-4xl mx-auto text-center space-y-8">
							<h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-balance">
								{t.home.hero.title}
							</h1>
							<p className="font-serif text-xl md:text-2xl text-secondary font-medium">
								{t.home.hero.subtitle}
							</p>
							<blockquote className="text-lg md:text-xl text-primary-foreground/90 italic max-w-3xl mx-auto leading-relaxed">
								{t.home.hero.verse}
							</blockquote>
							<div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
								<Button
									size="lg"
									variant="secondary"
									className="text-lg px-8 py-6"
								>
									{t.home.hero.cta}
								</Button>
								<Button
									size="lg"
									variant="outline"
									className="text-lg px-8 py-6 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
								>
									{currentLanguage === "fr" ? "Découvrir" : "Discover"}
								</Button>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Main Content */}
			<main className="container mx-auto px-4 py-16 space-y-20">
				{/* Latest Sermons Section */}
				<section className="space-y-8">
					<div className="text-center space-y-4">
						<div className="flex items-center justify-center space-x-3">
							<BookOpen className="text-primary" size={32} />
							<h2 className="font-serif text-3xl md:text-4xl font-bold text-primary">
								{t.home.sections.sermons.title}
							</h2>
						</div>
						<p className="text-muted-foreground text-lg max-w-2xl mx-auto">
							{t.home.sections.sermons.description}
						</p>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
						{sampleSermons.map((sermon) => (
							<Card
								key={sermon.id}
								className="group hover:shadow-lg transition-shadow duration-300"
							>
								<div className="relative overflow-hidden rounded-t-lg">
									<img
										src={sermon.image || "/placeholder.svg"}
										alt={sermon.title[currentLanguage]}
										className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
									/>
									<div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
										<Button
											size="sm"
											variant="secondary"
											className="rounded-full"
										>
											<Play size={16} className="mr-2" />
											{currentLanguage === "fr" ? "Écouter" : "Listen"}
										</Button>
									</div>
								</div>
								<CardHeader>
									<CardTitle className="text-lg font-serif">
										{sermon.title[currentLanguage]}
									</CardTitle>
									<CardDescription className="space-y-1">
										<div className="flex items-center text-sm text-muted-foreground">
											<Calendar size={14} className="mr-2" />
											{new Date(sermon.date).toLocaleDateString(
												currentLanguage === "fr" ? "fr-FR" : "en-US"
											)}
										</div>
										<div className="flex items-center text-sm text-muted-foreground">
											<Clock size={14} className="mr-2" />
											{sermon.duration}
										</div>
									</CardDescription>
								</CardHeader>
								<CardContent>
									<p className="text-sm text-muted-foreground mb-2">
										{currentLanguage === "fr" ? "Série:" : "Series:"}{" "}
										{sermon.series[currentLanguage]}
									</p>
									<p className="text-sm font-medium">{sermon.speaker}</p>
								</CardContent>
							</Card>
						))}
					</div>

					<div className="text-center">
						<Button variant="outline" size="lg" asChild>
							<Link href="/sermons">
								{t.common.viewAll} {t.nav.sermons}
							</Link>
						</Button>
					</div>
				</section>

				{/* Upcoming Events Section */}
				<section className="space-y-8">
					<div className="text-center space-y-4">
						<div className="flex items-center justify-center space-x-3">
							<Calendar className="text-secondary" size={32} />
							<h2 className="font-serif text-3xl md:text-4xl font-bold text-primary">
								{t.home.sections.events.title}
							</h2>
						</div>
						<p className="text-muted-foreground text-lg max-w-2xl mx-auto">
							{t.home.sections.events.description}
						</p>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
						{sampleEvents.map((event) => (
							<Card
								key={event.id}
								className="group hover:shadow-lg transition-shadow duration-300"
							>
								<div className="relative overflow-hidden rounded-t-lg">
									<img
										src={event.image || "/placeholder.svg"}
										alt={event.title[currentLanguage]}
										className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
									/>
									<div className="absolute top-4 right-4 bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm font-medium">
										{new Date(event.date).toLocaleDateString(
											currentLanguage === "fr" ? "fr-FR" : "en-US",
											{
												month: "short",
												day: "numeric",
											}
										)}
									</div>
								</div>
								<CardHeader>
									<CardTitle className="text-lg font-serif">
										{event.title[currentLanguage]}
									</CardTitle>
									<CardDescription className="space-y-1">
										<div className="flex items-center text-sm text-muted-foreground">
											<Clock size={14} className="mr-2" />
											{event.time}
										</div>
										<div className="flex items-center text-sm text-muted-foreground">
											<MapPin size={14} className="mr-2" />
											{event.location[currentLanguage]}
										</div>
									</CardDescription>
								</CardHeader>
								<CardContent>
									<p className="text-sm text-muted-foreground line-clamp-3">
										{event.description[currentLanguage]}
									</p>
								</CardContent>
							</Card>
						))}
					</div>

					<div className="text-center">
						<Button variant="outline" size="lg" asChild>
							<Link href="/events">
								{t.common.viewAll} {t.nav.events}
							</Link>
						</Button>
					</div>
				</section>

				{/* Latest Announcements Section */}
				<section className="space-y-8">
					<div className="text-center space-y-4">
						<div className="flex items-center justify-center space-x-3">
							<Megaphone className="text-accent" size={32} />
							<h2 className="font-serif text-3xl md:text-4xl font-bold text-primary">
								{t.home.sections.announcements.title}
							</h2>
						</div>
						<p className="text-muted-foreground text-lg max-w-2xl mx-auto">
							{t.home.sections.announcements.description}
						</p>
					</div>

					<div className="max-w-4xl mx-auto space-y-4">
						{sampleAnnouncements.map((announcement) => (
							<Card
								key={announcement.id}
								className="hover:shadow-md transition-shadow duration-300"
							>
								<CardContent className="p-6">
									<div className="flex items-start justify-between">
										<div className="flex-1 space-y-2">
											<div className="flex items-center space-x-3">
												<h3 className="font-serif text-lg font-semibold">
													{announcement.title[currentLanguage]}
												</h3>
												{announcement.isNew && (
													<span className="bg-secondary text-secondary-foreground px-2 py-1 rounded-full text-xs font-medium">
														{currentLanguage === "fr" ? "Nouveau" : "New"}
													</span>
												)}
											</div>
											<p className="text-muted-foreground">
												{announcement.content[currentLanguage]}
											</p>
											<div className="flex items-center space-x-4 text-sm text-muted-foreground">
												<span>
													{new Date(announcement.date).toLocaleDateString(
														currentLanguage === "fr" ? "fr-FR" : "en-US"
													)}
												</span>
												<span className="px-2 py-1 bg-muted rounded text-xs">
													{announcement.category[currentLanguage]}
												</span>
											</div>
										</div>
									</div>
								</CardContent>
							</Card>
						))}
					</div>

					<div className="text-center">
						<Button variant="outline" size="lg" asChild>
							<Link href="/announcements">
								{t.common.viewAll} {t.nav.announcements}
							</Link>
						</Button>
					</div>
				</section>

				{/* Call to Action Section */}
				<section className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground rounded-2xl p-8 md:p-12 text-center space-y-6">
					<div className="space-y-4">
						<h2 className="font-serif text-3xl md:text-4xl font-bold">
							{currentLanguage === "fr"
								? "Rejoignez notre communauté"
								: "Join Our Community"}
						</h2>
						<p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
							{currentLanguage === "fr"
								? "Découvrez une famille spirituelle chaleureuse où vous pourrez grandir dans la foi et servir ensemble."
								: "Discover a warm spiritual family where you can grow in faith and serve together."}
						</p>
					</div>
					<div className="flex flex-col sm:flex-row gap-4 justify-center">
						<Button
							size="lg"
							variant="secondary"
							className="text-lg px-8"
							asChild
						>
							<Link href="/about">
								{currentLanguage === "fr" ? "En savoir plus" : "Learn More"}
							</Link>
						</Button>
						<Button
							size="lg"
							variant="outline"
							className="text-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
							asChild
						>
							<Link href="/donations">
								<Heart size={20} className="mr-2" />
								{currentLanguage === "fr" ? "Faire un don" : "Donate"}
							</Link>
						</Button>
					</div>
				</section>
			</main>

			<Footer />
		</div>
	);
}
