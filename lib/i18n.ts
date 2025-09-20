export const languages = {
	fr: "Français",
	en: "English",
} as const;

export type Language = keyof typeof languages;

export const defaultLanguage: Language = "fr";

// Translation keys and values
export const translations = {
	fr: {
		// Navigation
		nav: {
			home: "Accueil",
			sermons: "Prédications",
			events: "Événements",
			announcements: "Annonces",
			donations: "Dons",
			about: "À Propos",
		},
		// Homepage
		home: {
			hero: {
				title: "Bienvenue à la vraie Église de Dieu",
				subtitle: "Maison de Bénédiction",
				verse:
					'"Car là où deux ou trois sont assemblés en mon nom, je suis au milieu d\'eux." - Matthieu 18:20',
				cta: "Rejoignez-nous",
			},
			sections: {
				sermons: {
					title: "Dernières Prédications",
					description: "Écoutez nos derniers messages inspirants",
				},
				events: {
					title: "Prochains Événements",
					description: "Découvrez nos activités à venir",
				},
				announcements: {
					title: "Annonces",
					description: "Restez informés de nos actualités",
				},
			},
		},
		// Common
		common: {
			readMore: "Lire plus",
			viewAll: "Voir tout",
			date: "Date",
			time: "Heure",
			location: "Lieu",
			speaker: "Orateur",
			duration: "Durée",
			churchName: "Vraie Église de Dieu",
		},
	},
	en: {
		// Navigation
		nav: {
			home: "Home",
			sermons: "Sermons",
			events: "Events",
			announcements: "Announcements",
			donations: "Donations",
			about: "About",
		},
		// Homepage
		home: {
			hero: {
				title: "Welcome to the True Church of God",
				subtitle: "House of Blessing",
				verse:
					'"For where two or three gather in my name, there am I with them." - Matthew 18:20',
				cta: "Join Us",
			},
			sections: {
				sermons: {
					title: "Latest Sermons",
					description: "Listen to our latest inspiring messages",
				},
				events: {
					title: "Upcoming Events",
					description: "Discover our upcoming activities",
				},
				announcements: {
					title: "Announcements",
					description: "Stay informed with our latest news",
				},
			},
		},
		// Common
		common: {
			readMore: "Read more",
			viewAll: "View all",
			date: "Date",
			time: "Time",
			location: "Location",
			speaker: "Speaker",
			duration: "Duration",
			churchName: "True Church of God",
		},
	},
} as const;

export function useTranslation(lang: Language = defaultLanguage) {
	return translations[lang];
}
