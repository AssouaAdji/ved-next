"use client";

import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Language } from "@/lib/i18n";
import { Users, Heart, BookOpen, Home } from "lucide-react";

interface DonationImpactStoriesProps {
	currentLanguage: Language;
}

const impactStories = [
	{
		id: 1,
		title: { fr: "Programme alimentaire", en: "Food Program" },
		description: {
			fr: "Grâce à vos dons, nous avons pu distribuer plus de 500 repas aux familles dans le besoin ce mois-ci.",
			en: "Thanks to your donations, we were able to distribute over 500 meals to families in need this month.",
		},
		impact: { fr: "500 repas distribués", en: "500 meals distributed" },
		category: { fr: "Charité", en: "Charity" },
		icon: Heart,
		image: "/church-charity-food.jpg",
	},
	{
		id: 2,
		title: { fr: "Mission en Afrique", en: "Mission in Africa" },
		description: {
			fr: "Votre soutien a permis la construction d'une école dans un village rural du Sénégal.",
			en: "Your support enabled the construction of a school in a rural village in Senegal.",
		},
		impact: { fr: "1 école construite", en: "1 school built" },
		category: { fr: "Missions", en: "Missions" },
		icon: BookOpen,
		image: "/africa-school-mission.jpg",
	},
	{
		id: 3,
		title: { fr: "Camp de jeune", en: "Youth Camp" },
		description: {
			fr: "Plus de 80 jeunes ont participé au camp d'été, une expérience transformatrice pour beaucoup.",
			en: "Over 80 young people participated in the summer camp, a transformative experience for many.",
		},
		impact: { fr: "80 jeunes impactés", en: "80 youth impacted" },
		category: { fr: "Jeunesse", en: "Youth" },
		icon: Users,
		image: "/youth-camp-summer.jpg",
	},
	{
		id: 4,
		title: { fr: "Aide au logement", en: "Housing Assistance" },
		description: {
			fr: "Nous avons aidé 12 familles à trouver un logement décent et à payer leurs premiers mois de loyer.",
			en: "We helped 12 families find decent housing and pay their first months of rent.",
		},
		impact: { fr: "12 familles logées", en: "12 families housed" },
		category: { fr: "Social", en: "Social" },
		icon: Home,
		image: "/housing-assistance-families.jpg",
	},
];

export function DonationImpactStories({
	currentLanguage,
}: DonationImpactStoriesProps) {
	return (
		<section className="space-y-8">
			<div className="text-center space-y-4">
				<h2 className="font-serif text-3xl md:text-4xl font-bold text-primary">
					{currentLanguage === "fr"
						? "L'impact de vos dons"
						: "The Impact of Your Donations"}
				</h2>
				<p className="text-lg text-muted-foreground max-w-2xl mx-auto">
					{currentLanguage === "fr"
						? "Découvrez comment votre générosité transforme des vies et fait une différence concrète dans notre communauté"
						: "Discover how your generosity transforms lives and makes a concrete difference in our community"}
				</p>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
				{impactStories.map((story) => {
					const Icon = story.icon;
					return (
						<Card
							key={story.id}
							className="group hover:shadow-lg transition-all duration-300"
						>
							<div className="relative overflow-hidden rounded-t-lg">
								<img
									src={story.image || "/placeholder.svg"}
									alt={story.title[currentLanguage]}
									className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
								/>
								<div className="absolute top-4 left-4">
									<Badge variant="secondary">
										{story.category[currentLanguage]}
									</Badge>
								</div>
								<div className="absolute top-4 right-4 bg-white/90 p-2 rounded-full">
									<Icon size={20} className="text-primary" />
								</div>
							</div>

							<CardHeader>
								<CardTitle className="text-lg font-serif">
									{story.title[currentLanguage]}
								</CardTitle>
								<CardDescription className="text-sm">
									{story.description[currentLanguage]}
								</CardDescription>
							</CardHeader>

							<CardContent>
								<div className="bg-primary/10 rounded-lg p-3 text-center">
									<p className="font-bold text-primary text-lg">
										{story.impact[currentLanguage]}
									</p>
								</div>
							</CardContent>
						</Card>
					);
				})}
			</div>

			{/* Call to Action */}
			<div className="text-center bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8">
				<h3 className="font-serif text-2xl font-bold mb-4">
					{currentLanguage === "fr"
						? "Votre don peut changer une vie"
						: "Your donation can change a life"}
				</h3>
				<p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
					{currentLanguage === "fr"
						? "Chaque euro compte et contribue à notre mission d'amour et de service. Ensemble, nous pouvons faire encore plus."
						: "Every euro counts and contributes to our mission of love and service. Together, we can do even more."}
				</p>
			</div>
		</section>
	);
}
