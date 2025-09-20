"use client";

import { useState, useMemo } from "react";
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
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useTranslation, type Language, defaultLanguage } from "@/lib/i18n";
import { AudioPlayer } from "@/components/audio-player";
import { VideoPlayer } from "@/components/video-player";
import {
	Calendar,
	Clock,
	Search,
	Filter,
	Play,
	Download,
	Heart,
	HeartOff,
	BookOpen,
	User,
	Tag,
} from "lucide-react";

// Extended sermon data
const sermonsData = [
	{
		id: 1,
		title: { fr: "La foi en action", en: "Faith in Action" },
		date: "2024-01-15",
		speaker: "Pasteur Jean Martin",
		series: { fr: "Vie chrétienne", en: "Christian Life" },
		duration: "45:32",
		audioUrl: "/music/demo.m4a",
		videoUrl: "/video/demo.mp4",
		pdfUrl: "/sermons/pdf/faith-in-action.pdf",
		description: {
			fr: "Une exploration profonde de ce que signifie vivre sa foi au quotidien et comment nos actions reflètent nos croyances.",
			en: "A deep exploration of what it means to live out our faith daily and how our actions reflect our beliefs.",
		},
		tags: [
			{ fr: "Foi", en: "Faith" },
			{ fr: "Action", en: "Action" },
			{ fr: "Vie quotidienne", en: "Daily Life" },
		],
		image: "/church-sermon-faith.png",
	},
	{
		id: 2,
		title: { fr: "L'amour de Dieu", en: "God's Love" },
		date: "2024-01-08",
		speaker: "Pasteur Marie Dubois",
		series: { fr: "Fondements", en: "Foundations" },
		duration: "38:15",
		audioUrl: "/music/demo.m4a",
		videoUrl: "/video/demo.mp4",
		pdfUrl: "/sermons/pdf/gods-love.pdf",
		description: {
			fr: "Découvrez la profondeur et l'étendue de l'amour inconditionnel de Dieu pour chacun de nous.",
			en: "Discover the depth and breadth of God's unconditional love for each of us.",
		},
		tags: [
			{ fr: "Amour", en: "Love" },
			{ fr: "Grâce", en: "Grace" },
			{ fr: "Salut", en: "Salvation" },
		],
		image: "/church-love-heart.jpg",
	},
	{
		id: 3,
		title: { fr: "Marcher dans la lumière", en: "Walking in the Light" },
		date: "2024-01-01",
		speaker: "Pasteur Jean Martin",
		series: { fr: "Nouvelle année", en: "New Year" },
		duration: "42:20",
		audioUrl: "/music/demo.m4a",
		videoUrl: "/video/demo.mp4",
		pdfUrl: "/sermons/pdf/walking-in-light.pdf",
		description: {
			fr: "Comment commencer cette nouvelle année en marchant dans la lumière de Christ et en abandonnant les ténèbres.",
			en: "How to start this new year walking in Christ's light and leaving darkness behind.",
		},
		tags: [
			{ fr: "Lumière", en: "Light" },
			{ fr: "Nouvelle année", en: "New Year" },
			{ fr: "Transformation", en: "Transformation" },
		],
		image: "/church-light-spiritual.jpg",
	},
	{
		id: 4,
		title: { fr: "La prière qui transforme", en: "Prayer that Transforms" },
		date: "2023-12-25",
		speaker: "Pasteur Marie Dubois",
		series: { fr: "Vie spirituelle", en: "Spiritual Life" },
		duration: "41:45",
		audioUrl: "/music/demo.m4a",
		videoUrl: "/video/demo.mp4",
		pdfUrl: "/sermons/pdf/transforming-prayer.pdf",
		description: {
			fr: "Apprenez comment la prière peut transformer votre vie et votre relation avec Dieu.",
			en: "Learn how prayer can transform your life and your relationship with God.",
		},
		tags: [
			{ fr: "Prière", en: "Prayer" },
			{ fr: "Transformation", en: "Transformation" },
			{ fr: "Communion", en: "Fellowship" },
		],
		image: "/prayer-hands-church.jpg",
	},
	{
		id: 5,
		title: { fr: "Les fruits de l'Esprit", en: "Fruits of the Spirit" },
		date: "2023-12-18",
		speaker: "Pasteur Jean Martin",
		series: { fr: "Vie chrétienne", en: "Christian Life" },
		duration: "39:28",
		audioUrl: "/sermons/audio/fruits-of-spirit.mp3",
		videoUrl: "/video/demo.mp4",
		pdfUrl: "/sermons/pdf/fruits-of-spirit.pdf",
		description: {
			fr: "Explorez les neuf fruits de l'Esprit et comment les cultiver dans votre vie quotidienne.",
			en: "Explore the nine fruits of the Spirit and how to cultivate them in your daily life.",
		},
		tags: [
			{ fr: "Saint-Esprit", en: "Holy Spirit" },
			{ fr: "Caractère", en: "Character" },
			{ fr: "Croissance", en: "Growth" },
		],
		image: "/church-sermon-faith.png",
	},
	{
		id: 6,
		title: {
			fr: "L'espérance en temps difficile",
			en: "Hope in Difficult Times",
		},
		date: "2023-12-11",
		speaker: "Pasteur Marie Dubois",
		series: { fr: "Espérance", en: "Hope" },
		duration: "44:12",
		audioUrl: "/music/demo.m4a",
		videoUrl: "/video/demo.mp4",
		pdfUrl: "/sermons/pdf/hope-difficult-times.pdf",
		description: {
			fr: "Comment maintenir l'espérance et la foi même dans les moments les plus difficiles de la vie.",
			en: "How to maintain hope and faith even in life's most difficult moments.",
		},
		tags: [
			{ fr: "Espérance", en: "Hope" },
			{ fr: "Épreuves", en: "Trials" },
			{ fr: "Persévérance", en: "Perseverance" },
		],
		image: "/church-light-spiritual.jpg",
	},
];

export default function SermonsPage() {
	const [currentLanguage] = useState<Language>(defaultLanguage);
	const [searchTerm, setSearchTerm] = useState("");
	const [selectedSeries, setSelectedSeries] = useState<string>("all");
	const [selectedSpeaker, setSelectedSpeaker] = useState<string>("all");
	const [sortBy, setSortBy] = useState<string>("date-desc");
	const [favorites, setFavorites] = useState<number[]>([]);
	const [currentlyPlaying, setCurrentlyPlaying] = useState<number | null>(null);
	const [playbackType, setPlaybackType] = useState<"audio" | "video">("audio");

	const t = useTranslation(currentLanguage);

	// Get unique series and speakers for filters
	const uniqueSeries = Array.from(
		new Set(sermonsData.map((sermon) => sermon.series[currentLanguage]))
	);
	const uniqueSpeakers = Array.from(
		new Set(sermonsData.map((sermon) => sermon.speaker))
	);

	// Filter and sort sermons
	const filteredSermons = useMemo(() => {
		const filtered = sermonsData.filter((sermon) => {
			const matchesSearch =
				sermon.title[currentLanguage]
					.toLowerCase()
					.includes(searchTerm.toLowerCase()) ||
				sermon.speaker.toLowerCase().includes(searchTerm.toLowerCase()) ||
				sermon.series[currentLanguage]
					.toLowerCase()
					.includes(searchTerm.toLowerCase()) ||
				sermon.description[currentLanguage]
					.toLowerCase()
					.includes(searchTerm.toLowerCase());

			const matchesSeries =
				selectedSeries === "all" ||
				sermon.series[currentLanguage] === selectedSeries;
			const matchesSpeaker =
				selectedSpeaker === "all" || sermon.speaker === selectedSpeaker;

			return matchesSearch && matchesSeries && matchesSpeaker;
		});

		// Sort sermons
		filtered.sort((a, b) => {
			switch (sortBy) {
				case "date-desc":
					return new Date(b.date).getTime() - new Date(a.date).getTime();
				case "date-asc":
					return new Date(a.date).getTime() - new Date(b.date).getTime();
				case "title-asc":
					return a.title[currentLanguage].localeCompare(
						b.title[currentLanguage]
					);
				case "title-desc":
					return b.title[currentLanguage].localeCompare(
						a.title[currentLanguage]
					);
				case "speaker":
					return a.speaker.localeCompare(b.speaker);
				default:
					return 0;
			}
		});

		return filtered;
	}, [searchTerm, selectedSeries, selectedSpeaker, sortBy, currentLanguage]);

	const toggleFavorite = (sermonId: number) => {
		setFavorites((prev) =>
			prev.includes(sermonId)
				? prev.filter((id) => id !== sermonId)
				: [...prev, sermonId]
		);
	};

	const handlePlay = (sermonId: number, type: "audio" | "video") => {
		setCurrentlyPlaying(sermonId);
		setPlaybackType(type);
	};

	const handleDownload = (url: string, filename: string) => {
		const link = document.createElement("a");
		link.href = url;
		link.download = filename;
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
	};

	return (
		<div className="min-h-screen bg-background">
			<Header />

			{/* Page Header */}
			<section className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground py-16">
				<div className="container mx-auto px-4">
					<div className="max-w-4xl mx-auto text-center space-y-4">
						<div className="flex items-center justify-center space-x-3 mb-4">
							<BookOpen size={40} className="text-secondary" />
							<h1 className="font-serif text-4xl md:text-5xl font-bold">
								{t.nav.sermons}
							</h1>
						</div>
						<p className="text-xl text-primary-foreground/90">
							{currentLanguage === "fr"
								? "Découvrez nos messages inspirants et nourrissez votre foi"
								: "Discover our inspiring messages and nourish your faith"}
						</p>
					</div>
				</div>
			</section>

			<main className="container mx-auto px-4 py-12">
				{/* Filters and Search */}
				<div className="bg-card rounded-lg p-6 mb-8 space-y-4">
					<div className="flex items-center space-x-2 mb-4">
						<Filter size={20} className="text-primary" />
						<h2 className="font-serif text-xl font-semibold">
							{currentLanguage === "fr"
								? "Filtres et Recherche"
								: "Filters and Search"}
						</h2>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
						{/* Search */}
						<div className="relative">
							<Search
								size={20}
								className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
							/>
							<Input
								placeholder={
									currentLanguage === "fr" ? "Rechercher..." : "Search..."
								}
								value={searchTerm}
								onChange={(e) => setSearchTerm(e.target.value)}
								className="pl-10"
							/>
						</div>

						{/* Series Filter */}
						<Select value={selectedSeries} onValueChange={setSelectedSeries}>
							<SelectTrigger>
								<SelectValue
									placeholder={
										currentLanguage === "fr"
											? "Toutes les séries"
											: "All series"
									}
								/>
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="all">
									{currentLanguage === "fr"
										? "Toutes les séries"
										: "All series"}
								</SelectItem>
								{uniqueSeries.map((series) => (
									<SelectItem key={series} value={series}>
										{series}
									</SelectItem>
								))}
							</SelectContent>
						</Select>

						{/* Speaker Filter */}
						<Select value={selectedSpeaker} onValueChange={setSelectedSpeaker}>
							<SelectTrigger>
								<SelectValue
									placeholder={
										currentLanguage === "fr"
											? "Tous les orateurs"
											: "All speakers"
									}
								/>
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="all">
									{currentLanguage === "fr"
										? "Tous les orateurs"
										: "All speakers"}
								</SelectItem>
								{uniqueSpeakers.map((speaker) => (
									<SelectItem key={speaker} value={speaker}>
										{speaker}
									</SelectItem>
								))}
							</SelectContent>
						</Select>

						{/* Sort */}
						<Select value={sortBy} onValueChange={setSortBy}>
							<SelectTrigger>
								<SelectValue />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="date-desc">
									{currentLanguage === "fr" ? "Plus récent" : "Most recent"}
								</SelectItem>
								<SelectItem value="date-asc">
									{currentLanguage === "fr" ? "Plus ancien" : "Oldest"}
								</SelectItem>
								<SelectItem value="title-asc">
									{currentLanguage === "fr" ? "Titre A-Z" : "Title A-Z"}
								</SelectItem>
								<SelectItem value="title-desc">
									{currentLanguage === "fr" ? "Titre Z-A" : "Title Z-A"}
								</SelectItem>
								<SelectItem value="speaker">
									{currentLanguage === "fr" ? "Par orateur" : "By speaker"}
								</SelectItem>
							</SelectContent>
						</Select>
					</div>

					<div className="text-sm text-muted-foreground">
						{filteredSermons.length}{" "}
						{currentLanguage === "fr"
							? "prédication(s) trouvée(s)"
							: "sermon(s) found"}
					</div>
				</div>

				{/* Audio/Video Player */}
				{currentlyPlaying && (
					<div className="bg-card rounded-lg p-6 mb-8 sticky top-20 z-40 shadow-lg border">
						{(() => {
							const sermon = sermonsData.find((s) => s.id === currentlyPlaying);
							if (!sermon) return null;

							return (
								<div className="space-y-4">
									<div className="flex items-center justify-between">
										<div>
											<h3 className="font-serif text-lg font-semibold">
												{sermon.title[currentLanguage]}
											</h3>
											<p className="text-sm text-muted-foreground">
												{sermon.speaker}
											</p>
										</div>
										<Button
											variant="ghost"
											size="sm"
											onClick={() => setCurrentlyPlaying(null)}
										>
											×
										</Button>
									</div>

									{playbackType === "audio" ? (
										<AudioPlayer
											src={sermon.audioUrl}
											title={sermon.title[currentLanguage]}
										/>
									) : (
										<VideoPlayer
											src={sermon.videoUrl}
											title={sermon.title[currentLanguage]}
											poster={sermon.image}
										/>
									)}
								</div>
							);
						})()}
					</div>
				)}

				{/* Sermons Grid */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					{filteredSermons.map((sermon) => (
						<Card
							key={sermon.id}
							className="group hover:shadow-lg transition-all duration-300"
						>
							<div className="relative overflow-hidden rounded-t-lg">
								<img
									src={sermon.image || "/placeholder.svg"}
									alt={sermon.title[currentLanguage]}
									className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
								/>
								<div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
									<div className="flex space-x-2">
										<Button
											size="sm"
											variant="secondary"
											onClick={() => handlePlay(sermon.id, "audio")}
											className="rounded-full"
										>
											<Play size={16} className="mr-1" />
											{currentLanguage === "fr" ? "Audio" : "Audio"}
										</Button>
										<Button
											size="sm"
											variant="secondary"
											onClick={() => handlePlay(sermon.id, "video")}
											className="rounded-full"
										>
											<Play size={16} className="mr-1" />
											{currentLanguage === "fr" ? "Vidéo" : "Video"}
										</Button>
									</div>
								</div>

								{/* Favorite Button */}
								<Button
									size="sm"
									variant="ghost"
									className="absolute top-2 right-2 bg-black/50 hover:bg-black/70 text-white rounded-full p-2"
									onClick={() => toggleFavorite(sermon.id)}
								>
									{favorites.includes(sermon.id) ? (
										<Heart size={16} className="fill-red-500 text-red-500" />
									) : (
										<HeartOff size={16} />
									)}
								</Button>
							</div>

							<CardHeader>
								<div className="flex items-start justify-between">
									<div className="flex-1">
										<CardTitle className="text-lg font-serif line-clamp-2">
											{sermon.title[currentLanguage]}
										</CardTitle>
										<CardDescription className="space-y-2 mt-2">
											<div className="flex items-center text-sm text-muted-foreground">
												<User size={14} className="mr-2" />
												{sermon.speaker}
											</div>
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
									</div>
								</div>
							</CardHeader>

							<CardContent className="space-y-4">
								<div>
									<Badge variant="secondary" className="mb-2">
										{sermon.series[currentLanguage]}
									</Badge>
									<p className="text-sm text-muted-foreground line-clamp-3">
										{sermon.description[currentLanguage]}
									</p>
								</div>

								{/* Tags */}
								<div className="flex flex-wrap gap-1">
									{sermon.tags.map((tag, index) => (
										<Badge key={index} variant="outline" className="text-xs">
											<Tag size={10} className="mr-1" />
											{tag[currentLanguage]}
										</Badge>
									))}
								</div>

								{/* Action Buttons */}
								<div className="flex items-center justify-between pt-2">
									<div className="flex space-x-2">
										<Button
											size="sm"
											variant="outline"
											onClick={() => handlePlay(sermon.id, "audio")}
										>
											<Play size={14} className="mr-1" />
											{currentLanguage === "fr" ? "Écouter" : "Listen"}
										</Button>
										<Button
											size="sm"
											variant="outline"
											onClick={() => handlePlay(sermon.id, "video")}
										>
											<Play size={14} className="mr-1" />
											{currentLanguage === "fr" ? "Regarder" : "Watch"}
										</Button>
									</div>

									<div className="flex space-x-1">
										<Button
											size="sm"
											variant="ghost"
											onClick={() =>
												handleDownload(
													sermon.audioUrl,
													`${sermon.title[currentLanguage]}.mp3`
												)
											}
											title={
												currentLanguage === "fr"
													? "Télécharger MP3"
													: "Download MP3"
											}
										>
											<Download size={14} />
										</Button>
										<Button
											size="sm"
											variant="ghost"
											onClick={() =>
												handleDownload(
													sermon.pdfUrl,
													`${sermon.title[currentLanguage]}.pdf`
												)
											}
											title={
												currentLanguage === "fr"
													? "Télécharger PDF"
													: "Download PDF"
											}
										>
											<BookOpen size={14} />
										</Button>
									</div>
								</div>
							</CardContent>
						</Card>
					))}
				</div>

				{/* No Results */}
				{filteredSermons.length === 0 && (
					<div className="text-center py-12">
						<BookOpen
							size={48}
							className="mx-auto text-muted-foreground mb-4"
						/>
						<h3 className="font-serif text-xl font-semibold mb-2">
							{currentLanguage === "fr"
								? "Aucune prédication trouvée"
								: "No sermons found"}
						</h3>
						<p className="text-muted-foreground">
							{currentLanguage === "fr"
								? "Essayez de modifier vos critères de recherche"
								: "Try adjusting your search criteria"}
						</p>
					</div>
				)}
			</main>

			<Footer />
		</div>
	);
}
