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
import { Badge } from "@/components/ui/badge";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { useTranslation, type Language, defaultLanguage } from "@/lib/i18n";
import { EventCalendar } from "@/components/event-calendar";
import { EventRegistrationForm } from "@/components/event-registration-form";
import { PhotoGallery } from "@/components/photo-gallery";
import {
	Calendar,
	Clock,
	MapPin,
	Users,
	Camera,
	Download,
	CalendarPlus,
	Filter,
} from "lucide-react";

// Events data
const eventsData = [
	{
		id: 1,
		title: { fr: "Culte de Noël", en: "Christmas Service" },
		date: "2024-12-24",
		time: "18:00",
		endTime: "20:00",
		location: {
			fr: "Vraie Église de Dieu - Sanctuaire principal",
			en: "True Church of God - Main Sanctuary",
		},
		address: "123 Rue de l'Église, 75001 Paris",
		description: {
			fr: "Célébration spéciale de Noël avec chants, témoignages et message inspirant. Venez célébrer la naissance de notre Seigneur Jésus-Christ dans la joie et la communion fraternelle.",
			en: "Special Christmas celebration with songs, testimonies and inspiring message. Come celebrate the birth of our Lord Jesus Christ in joy and fellowship.",
		},
		category: { fr: "Culte spécial", en: "Special Service" },
		maxAttendees: 300,
		currentAttendees: 156,
		registrationRequired: true,
		image: "/christmas-church-celebration.jpg",
		gallery: [
			"/christmas-church-celebration.jpg",
			"/church-interior-warm-light-community.jpg",
			"/youth-conference-church.jpg",
		],
		organizer: "Pasteur Jean Martin",
		contact: "events@eglise-mdb.fr",
		price: { fr: "Gratuit", en: "Free" },
		tags: [
			{ fr: "Noël", en: "Christmas" },
			{ fr: "Famille", en: "Family" },
			{ fr: "Célébration", en: "Celebration" },
		],
	},
	{
		id: 2,
		title: { fr: "Soirée de prière", en: "Prayer Night" },
		date: "2024-01-20",
		time: "19:30",
		endTime: "21:30",
		location: { fr: "Salle de prière", en: "Prayer Room" },
		address: "123 Rue de l'Église, 75001 Paris",
		description: {
			fr: "Temps de prière communautaire et d'intercession pour notre église, notre ville et notre nation. Venez vous joindre à nous pour chercher la face de Dieu ensemble.",
			en: "Community prayer and intercession time for our church, city and nation. Come join us to seek God's face together.",
		},
		category: { fr: "Prière", en: "Prayer" },
		maxAttendees: 50,
		currentAttendees: 23,
		registrationRequired: false,
		image: "/prayer-hands-church.jpg",
		gallery: ["/prayer-hands-church.jpg"],
		organizer: "Pasteur Marie Dubois",
		contact: "prayer@eglise-mdb.fr",
		price: { fr: "Gratuit", en: "Free" },
		tags: [
			{ fr: "Prière", en: "Prayer" },
			{ fr: "Intercession", en: "Intercession" },
			{ fr: "Communauté", en: "Community" },
		],
	},
	{
		id: 3,
		title: { fr: "Conférence jeunesse", en: "Youth Conference" },
		date: "2024-02-10",
		time: "14:00",
		endTime: "18:00",
		location: { fr: "Grand auditorium", en: "Main Auditorium" },
		address: "123 Rue de l'Église, 75001 Paris",
		description: {
			fr: "Conférence spéciale pour les jeunes avec ateliers, témoignages et temps de louange. Thème: 'Être lumière dans sa génération'. Âges 13-25 ans.",
			en: "Special youth conference with workshops, testimonies and worship time. Theme: 'Being light in your generation'. Ages 13-25.",
		},
		category: { fr: "Jeunesse", en: "Youth" },
		maxAttendees: 150,
		currentAttendees: 89,
		registrationRequired: true,
		image: "/youth-conference-church.jpg",
		gallery: [
			"/youth-conference-church.jpg",
			"/church-interior-warm-light-community.jpg",
			"/prayer-hands-church.jpg",
		],
		organizer: "Équipe Jeunesse",
		contact: "jeunesse@eglise-mdb.fr",
		price: { fr: "15€ (repas inclus)", en: "€15 (meal included)" },
		tags: [
			{ fr: "Jeunesse", en: "Youth" },
			{ fr: "Formation", en: "Training" },
			{ fr: "Ateliers", en: "Workshops" },
		],
	},
	{
		id: 4,
		title: { fr: "Retraite spirituelle", en: "Spiritual Retreat" },
		date: "2024-03-15",
		time: "09:00",
		endTime: "2024-03-17T17:00",
		location: {
			fr: "Centre de retraite Mont-Blanc",
			en: "Mont-Blanc Retreat Center",
		},
		address: "456 Route de la Montagne, 74000 Annecy",
		description: {
			fr: "Week-end de retraite spirituelle dans les Alpes. Temps de méditation, enseignements et communion fraternelle dans un cadre exceptionnel.",
			en: "Spiritual retreat weekend in the Alps. Time for meditation, teachings and fellowship in an exceptional setting.",
		},
		category: { fr: "Retraite", en: "Retreat" },
		maxAttendees: 40,
		currentAttendees: 28,
		registrationRequired: true,
		image: "/church-light-spiritual.jpg",
		gallery: ["/church-light-spiritual.jpg", "/prayer-hands-church.jpg"],
		organizer: "Pasteur Jean Martin",
		contact: "retraites@eglise-mdb.fr",
		price: {
			fr: "120€ (hébergement et repas inclus)",
			en: "€120 (accommodation and meals included)",
		},
		tags: [
			{ fr: "Retraite", en: "Retreat" },
			{ fr: "Méditation", en: "Meditation" },
			{ fr: "Nature", en: "Nature" },
		],
	},
	{
		id: 5,
		title: { fr: "Concert de Pâques", en: "Easter Concert" },
		date: "2024-03-31",
		time: "16:00",
		endTime: "18:00",
		location: {
			fr: "Vraie Église de Dieu - Sanctuaire principal",
			en: "True Church of God - Main Sanctuary",
		},
		address: "123 Rue de l'Église, 75001 Paris",
		description: {
			fr: "Concert exceptionnel de Pâques avec la chorale de l'église et des invités spéciaux. Célébrons ensemble la résurrection de notre Seigneur.",
			en: "Exceptional Easter concert with the church choir and special guests. Let's celebrate together the resurrection of our Lord.",
		},
		category: { fr: "Concert", en: "Concert" },
		maxAttendees: 400,
		currentAttendees: 234,
		registrationRequired: true,
		image: "/christmas-church-celebration.jpg",
		gallery: [
			"/christmas-church-celebration.jpg",
			"/church-interior-warm-light-community.jpg",
		],
		organizer: "Équipe Musique",
		contact: "musique@eglise-mdb.fr",
		price: { fr: "Gratuit", en: "Free" },
		tags: [
			{ fr: "Pâques", en: "Easter" },
			{ fr: "Concert", en: "Concert" },
			{ fr: "Musique", en: "Music" },
		],
	},
	{
		id: 6,
		title: { fr: "Journée portes ouvertes", en: "Open House Day" },
		date: "2024-04-20",
		time: "10:00",
		endTime: "16:00",
		location: {
			fr: "Vraie Église de Dieu - Tous les espaces",
			en: "True Church of God - All spaces",
		},
		address: "123 Rue de l'Église, 75001 Paris",
		description: {
			fr: "Découvrez notre église, rencontrez l'équipe pastorale, visitez nos installations et participez à des activités pour toute la famille.",
			en: "Discover our church, meet the pastoral team, visit our facilities and participate in activities for the whole family.",
		},
		category: { fr: "Portes ouvertes", en: "Open House" },
		maxAttendees: 200,
		currentAttendees: 67,
		registrationRequired: false,
		image: "/church-interior-warm-light-community.jpg",
		gallery: [
			"/church-interior-warm-light-community.jpg",
			"/youth-conference-church.jpg",
			"/christmas-church-celebration.jpg",
		],
		organizer: "Équipe d'accueil",
		contact: "accueil@eglise-mdb.fr",
		price: { fr: "Gratuit", en: "Free" },
		tags: [
			{ fr: "Découverte", en: "Discovery" },
			{ fr: "Famille", en: "Family" },
			{ fr: "Visite", en: "Visit" },
		],
	},
];

export default function EventsPage() {
	const [currentLanguage] = useState<Language>(defaultLanguage);
	const [viewMode, setViewMode] = useState<"calendar" | "list">("list");
	const [selectedCategory, setSelectedCategory] = useState<string>("all");
	const [selectedEvent, setSelectedEvent] = useState<
		(typeof eventsData)[0] | null
	>(null);
	const [showRegistrationForm, setShowRegistrationForm] = useState(false);

	const t = useTranslation(currentLanguage);

	// Get unique categories for filter
	const uniqueCategories = Array.from(
		new Set(eventsData.map((event) => event.category[currentLanguage]))
	);

	// Filter events
	const filteredEvents =
		selectedCategory === "all"
			? eventsData
			: eventsData.filter(
					(event) => event.category[currentLanguage] === selectedCategory
			  );

	// Sort events by date
	const sortedEvents = [...filteredEvents].sort(
		(a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
	);

	const handleEventClick = (event: (typeof eventsData)[0]) => {
		setSelectedEvent(event);
	};

	const handleRegistration = (event: (typeof eventsData)[0]) => {
		setSelectedEvent(event);
		setShowRegistrationForm(true);
	};

	const exportToCalendar = (event: (typeof eventsData)[0]) => {
		const startDate = new Date(`${event.date}T${event.time}`);
		const endDate = new Date(
			event.endTime?.includes("T")
				? event.endTime
				: `${event.date}T${event.endTime}`
		);

		const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//True Church of God//Events//EN
BEGIN:VEVENT
UID:${event.id}@eglise-mdb.fr
DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").split(".")[0]}Z
DTSTART:${startDate.toISOString().replace(/[-:]/g, "").split(".")[0]}Z
DTEND:${endDate.toISOString().replace(/[-:]/g, "").split(".")[0]}Z
SUMMARY:${event.title[currentLanguage]}
DESCRIPTION:${event.description[currentLanguage]}
LOCATION:${event.location[currentLanguage]}, ${event.address}
ORGANIZER:${event.organizer}
END:VEVENT
END:VCALENDAR`;

		const blob = new Blob([icsContent], { type: "text/calendar" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = `${event.title[currentLanguage]}.ics`;
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
		URL.revokeObjectURL(url);
	};

	return (
		<div className="min-h-screen bg-background">
			<Header />

			{/* Page Header */}
			<section className="bg-gradient-to-r from-secondary to-secondary/90 text-secondary-foreground py-16">
				<div className="container mx-auto px-4">
					<div className="max-w-4xl mx-auto text-center space-y-4">
						<div className="flex items-center justify-center space-x-3 mb-4">
							<Calendar size={40} className="text-white" />
							<h1 className="font-serif text-4xl md:text-5xl font-bold">
								{t.nav.events}
							</h1>
						</div>
						<p className="text-xl text-secondary-foreground/90">
							{currentLanguage === "fr"
								? "Découvrez nos événements à venir et rejoignez notre communauté"
								: "Discover our upcoming events and join our community"}
						</p>
					</div>
				</div>
			</section>

			<main className="container mx-auto px-4 py-12">
				{/* Controls */}
				<div className="bg-card rounded-lg p-6 mb-8 space-y-4">
					<div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
						{/* View Toggle */}
						<div className="flex items-center space-x-2">
							<Button
								variant={viewMode === "list" ? "default" : "outline"}
								size="sm"
								onClick={() => setViewMode("list")}
							>
								{currentLanguage === "fr" ? "Liste" : "List"}
							</Button>
							<Button
								variant={viewMode === "calendar" ? "default" : "outline"}
								size="sm"
								onClick={() => setViewMode("calendar")}
							>
								{currentLanguage === "fr" ? "Calendrier" : "Calendar"}
							</Button>
						</div>

						{/* Category Filter */}
						<div className="flex items-center space-x-2">
							<Filter size={16} className="text-muted-foreground" />
							<Select
								value={selectedCategory}
								onValueChange={setSelectedCategory}
							>
								<SelectTrigger className="w-48">
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="all">
										{currentLanguage === "fr"
											? "Toutes les catégories"
											: "All categories"}
									</SelectItem>
									{uniqueCategories.map((category) => (
										<SelectItem key={category} value={category}>
											{category}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						</div>
					</div>
				</div>

				{/* Calendar View */}
				{viewMode === "calendar" && (
					<div className="mb-8">
						<EventCalendar
							events={sortedEvents}
							onEventClick={handleEventClick}
							currentLanguage={currentLanguage}
						/>
					</div>
				)}

				{/* List View */}
				{viewMode === "list" && (
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
						{sortedEvents.map((event) => (
							<Card
								key={event.id}
								className="group hover:shadow-lg transition-all duration-300 cursor-pointer"
							>
								<div
									className="relative overflow-hidden rounded-t-lg"
									onClick={() => handleEventClick(event)}
								>
									<img
										src={event.image || "/placeholder.svg"}
										alt={event.title[currentLanguage]}
										className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
									/>
									<div className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
										{new Date(event.date).toLocaleDateString(
											currentLanguage === "fr" ? "fr-FR" : "en-US",
											{
												month: "short",
												day: "numeric",
											}
										)}
									</div>
									<div className="absolute top-4 right-4">
										<Badge variant="secondary">
											{event.category[currentLanguage]}
										</Badge>
									</div>
								</div>

								<CardHeader>
									<CardTitle className="text-lg font-serif line-clamp-2">
										{event.title[currentLanguage]}
									</CardTitle>
									<CardDescription className="space-y-2">
										<div className="flex items-center text-sm text-muted-foreground">
											<Clock size={14} className="mr-2" />
											{event.time}
											{event.endTime &&
												!event.endTime.includes("T") &&
												` - ${event.endTime}`}
										</div>
										<div className="flex items-center text-sm text-muted-foreground">
											<MapPin size={14} className="mr-2" />
											{event.location[currentLanguage]}
										</div>
										<div className="flex items-center text-sm text-muted-foreground">
											<Users size={14} className="mr-2" />
											{event.currentAttendees}/{event.maxAttendees}{" "}
											{currentLanguage === "fr" ? "participants" : "attendees"}
										</div>
									</CardDescription>
								</CardHeader>

								<CardContent className="space-y-4">
									<p className="text-sm text-muted-foreground line-clamp-3">
										{event.description[currentLanguage]}
									</p>

									<div className="flex flex-wrap gap-1">
										{event.tags.map((tag, index) => (
											<Badge key={index} variant="outline" className="text-xs">
												{tag[currentLanguage]}
											</Badge>
										))}
									</div>

									<div className="flex items-center justify-between pt-2">
										<div className="text-sm font-medium text-primary">
											{event.price[currentLanguage]}
										</div>
										<div className="flex space-x-2">
											<Button
												size="sm"
												variant="outline"
												onClick={() => exportToCalendar(event)}
											>
												<Download size={14} className="mr-1" />
												.ics
											</Button>
											{event.registrationRequired ? (
												<Button
													size="sm"
													onClick={() => handleRegistration(event)}
												>
													{currentLanguage === "fr" ? "S'inscrire" : "Register"}
												</Button>
											) : (
												<Button
													size="sm"
													variant="secondary"
													onClick={() => handleEventClick(event)}
												>
													{currentLanguage === "fr" ? "Détails" : "Details"}
												</Button>
											)}
										</div>
									</div>
								</CardContent>
							</Card>
						))}
					</div>
				)}

				{/* No Events */}
				{sortedEvents.length === 0 && (
					<div className="text-center py-12">
						<Calendar
							size={48}
							className="mx-auto text-muted-foreground mb-4"
						/>
						<h3 className="font-serif text-xl font-semibold mb-2">
							{currentLanguage === "fr"
								? "Aucun événement trouvé"
								: "No events found"}
						</h3>
						<p className="text-muted-foreground">
							{currentLanguage === "fr"
								? "Essayez de modifier vos critères de recherche"
								: "Try adjusting your search criteria"}
						</p>
					</div>
				)}
			</main>

			{/* Event Details Modal */}
			<Dialog
				open={!!selectedEvent && !showRegistrationForm}
				onOpenChange={() => setSelectedEvent(null)}
			>
				<DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
					{selectedEvent && (
						<>
							<DialogHeader>
								<DialogTitle className="font-serif text-2xl">
									{selectedEvent.title[currentLanguage]}
								</DialogTitle>
								<DialogDescription className="text-base">
									<div className="flex items-center space-x-4 mt-2">
										<Badge variant="secondary">
											{selectedEvent.category[currentLanguage]}
										</Badge>
										<span className="text-primary font-medium">
											{selectedEvent.price[currentLanguage]}
										</span>
									</div>
								</DialogDescription>
							</DialogHeader>

							<div className="space-y-6">
								{/* Event Image */}
								<div className="relative overflow-hidden rounded-lg">
									<img
										src={selectedEvent.image || "/placeholder.svg"}
										alt={selectedEvent.title[currentLanguage]}
										className="w-full h-64 object-cover"
									/>
								</div>

								{/* Event Details */}
								<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
									<div className="space-y-4">
										<div>
											<h3 className="font-serif text-lg font-semibold mb-2">
												{currentLanguage === "fr" ? "Détails" : "Details"}
											</h3>
											<div className="space-y-2 text-sm">
												<div className="flex items-center">
													<Calendar size={16} className="mr-2 text-primary" />
													{new Date(selectedEvent.date).toLocaleDateString(
														currentLanguage === "fr" ? "fr-FR" : "en-US",
														{
															weekday: "long",
															year: "numeric",
															month: "long",
															day: "numeric",
														}
													)}
												</div>
												<div className="flex items-center">
													<Clock size={16} className="mr-2 text-primary" />
													{selectedEvent.time}
													{selectedEvent.endTime &&
														!selectedEvent.endTime.includes("T") &&
														` - ${selectedEvent.endTime}`}
												</div>
												<div className="flex items-start">
													<MapPin
														size={16}
														className="mr-2 text-primary mt-0.5"
													/>
													<div>
														<div>{selectedEvent.location[currentLanguage]}</div>
														<div className="text-muted-foreground">
															{selectedEvent.address}
														</div>
													</div>
												</div>
												<div className="flex items-center">
													<Users size={16} className="mr-2 text-primary" />
													{selectedEvent.currentAttendees}/
													{selectedEvent.maxAttendees}{" "}
													{currentLanguage === "fr"
														? "participants"
														: "attendees"}
												</div>
											</div>
										</div>

										<div>
											<h3 className="font-serif text-lg font-semibold mb-2">
												{currentLanguage === "fr"
													? "Organisateur"
													: "Organizer"}
											</h3>
											<div className="text-sm">
												<div>{selectedEvent.organizer}</div>
												<div className="text-muted-foreground">
													{selectedEvent.contact}
												</div>
											</div>
										</div>
									</div>

									<div className="space-y-4">
										<div>
											<h3 className="font-serif text-lg font-semibold mb-2">
												{currentLanguage === "fr"
													? "Description"
													: "Description"}
											</h3>
											<p className="text-sm leading-relaxed">
												{selectedEvent.description[currentLanguage]}
											</p>
										</div>

										<div>
											<h3 className="font-serif text-lg font-semibold mb-2">
												{currentLanguage === "fr" ? "Tags" : "Tags"}
											</h3>
											<div className="flex flex-wrap gap-2">
												{selectedEvent.tags.map((tag, index) => (
													<Badge key={index} variant="outline">
														{tag[currentLanguage]}
													</Badge>
												))}
											</div>
										</div>
									</div>
								</div>

								{/* Photo Gallery */}
								{selectedEvent.gallery && selectedEvent.gallery.length > 1 && (
									<div>
										<h3 className="font-serif text-lg font-semibold mb-4 flex items-center">
											<Camera size={20} className="mr-2" />
											{currentLanguage === "fr"
												? "Galerie Photos"
												: "Photo Gallery"}
										</h3>
										<PhotoGallery images={selectedEvent.gallery} />
									</div>
								)}

								{/* Action Buttons */}
								<div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
									<Button
										onClick={() => exportToCalendar(selectedEvent)}
										variant="outline"
										className="flex-1"
									>
										<CalendarPlus size={16} className="mr-2" />
										{currentLanguage === "fr"
											? "Ajouter au calendrier"
											: "Add to calendar"}
									</Button>
									{selectedEvent.registrationRequired ? (
										<Button
											onClick={() => setShowRegistrationForm(true)}
											className="flex-1"
										>
											{currentLanguage === "fr"
												? "S'inscrire à l'événement"
												: "Register for event"}
										</Button>
									) : (
										<Button variant="secondary" className="flex-1">
											{currentLanguage === "fr"
												? "Participation libre"
												: "Free participation"}
										</Button>
									)}
								</div>
							</div>
						</>
					)}
				</DialogContent>
			</Dialog>

			{/* Registration Form Modal */}
			<Dialog
				open={showRegistrationForm}
				onOpenChange={() => setShowRegistrationForm(false)}
			>
				<DialogContent className="max-w-2xl">
					{selectedEvent && (
						<EventRegistrationForm
							event={selectedEvent}
							currentLanguage={currentLanguage}
							onClose={() => {
								setShowRegistrationForm(false);
								setSelectedEvent(null);
							}}
						/>
					)}
				</DialogContent>
			</Dialog>

			<Footer />
		</div>
	);
}
