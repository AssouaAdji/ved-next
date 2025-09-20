"use client";

import type React from "react";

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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useTranslation, type Language, defaultLanguage } from "@/lib/i18n";
import { useToast } from "@/hooks/use-toast";
import { DonationImpactStories } from "@/components/donation-impact-stories";
import { PaymentMethodSelector } from "@/components/payment-method-selector";
import {
	Heart,
	Euro,
	CreditCard,
	Repeat,
	Receipt,
	Shield,
	Users,
	Church,
	BookOpen,
	Utensils,
} from "lucide-react";

// Donation categories
const donationCategories = [
	{
		id: "general",
		title: { fr: "Don général", en: "General Fund" },
		description: {
			fr: "Soutient toutes les activités de l'église",
			en: "Supports all church activities",
		},
		icon: Church,
		color: "bg-primary",
	},
	{
		id: "missions",
		title: { fr: "Missions", en: "Missions" },
		description: {
			fr: "Évangélisation et œuvres missionnaires",
			en: "Evangelism and missionary work",
		},
		icon: Users,
		color: "bg-secondary",
	},
	{
		id: "youth",
		title: { fr: "Jeunesse", en: "Youth Ministry" },
		description: {
			fr: "Programmes et activités pour les jeunes",
			en: "Youth programs and activities",
		},
		icon: BookOpen,
		color: "bg-accent",
	},
	{
		id: "charity",
		title: { fr: "Œuvres caritatives", en: "Charity Work" },
		description: {
			fr: "Aide aux nécessiteux et actions sociales",
			en: "Help for the needy and social actions",
		},
		icon: Utensils,
		color: "bg-chart-1",
	},
];

// Predefined amounts
const predefinedAmounts = [25, 50, 100, 200, 500];

export default function DonationsPage() {
	const [currentLanguage] = useState<Language>(defaultLanguage);
	const [donationType, setDonationType] = useState<"one-time" | "recurring">(
		"one-time"
	);
	const [selectedCategory, setSelectedCategory] = useState("general");
	const [amount, setAmount] = useState("");
	const [customAmount, setCustomAmount] = useState("");
	const [frequency, setFrequency] = useState("monthly");
	const [paymentMethod, setPaymentMethod] = useState<
		"card" | "paypal" | "crypto"
	>("card");
	const [donorInfo, setDonorInfo] = useState({
		firstName: "",
		lastName: "",
		email: "",
		phone: "",
		address: "",
		city: "",
		postalCode: "",
		country: "France",
		message: "",
		anonymous: false,
		receiptNeeded: true,
		newsletter: false,
	});
	const [isProcessing, setIsProcessing] = useState(false);

	const t = useTranslation(currentLanguage);
	const { toast } = useToast();

	const selectedCategoryData = donationCategories.find(
		(cat) => cat.id === selectedCategory
	);
	const finalAmount = customAmount || amount;
	const IconComponent = selectedCategoryData?.icon || Heart;

	const handleAmountSelect = (selectedAmount: number) => {
		setAmount(selectedAmount.toString());
		setCustomAmount("");
	};

	const handleCustomAmountChange = (value: string) => {
		setCustomAmount(value);
		setAmount("");
	};

	const handleDonorInfoChange = (field: string, value: string | boolean) => {
		setDonorInfo((prev) => ({ ...prev, [field]: value }));
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		if (!finalAmount || Number.parseFloat(finalAmount) <= 0) {
			toast({
				title: currentLanguage === "fr" ? "Erreur" : "Error",
				description:
					currentLanguage === "fr"
						? "Veuillez saisir un montant valide"
						: "Please enter a valid amount",
				variant: "destructive",
			});
			return;
		}

		if (!donorInfo.firstName || !donorInfo.lastName || !donorInfo.email) {
			toast({
				title: currentLanguage === "fr" ? "Erreur" : "Error",
				description:
					currentLanguage === "fr"
						? "Veuillez remplir tous les champs obligatoires"
						: "Please fill in all required fields",
				variant: "destructive",
			});
			return;
		}

		setIsProcessing(true);

		try {
			// Simulate payment processing
			await new Promise((resolve) => setTimeout(resolve, 3000));

			toast({
				title:
					currentLanguage === "fr"
						? "Don effectué avec succès !"
						: "Donation successful!",
				description:
					currentLanguage === "fr"
						? "Merci pour votre générosité. Un reçu vous sera envoyé par email."
						: "Thank you for your generosity. A receipt will be sent to your email.",
			});

			// Reset form
			setAmount("");
			setCustomAmount("");
			setDonorInfo({
				firstName: "",
				lastName: "",
				email: "",
				phone: "",
				address: "",
				city: "",
				postalCode: "",
				country: "France",
				message: "",
				anonymous: false,
				receiptNeeded: true,
				newsletter: false,
			});
		} catch (error) {
			toast({
				title: currentLanguage === "fr" ? "Erreur" : "Error",
				description:
					currentLanguage === "fr"
						? "Une erreur est survenue lors du traitement du paiement"
						: "An error occurred while processing the payment",
				variant: "destructive",
			});
		} finally {
			setIsProcessing(false);
		}
	};

	return (
		<div className="min-h-screen bg-background">
			<Header />

			{/* Page Header */}
			<section className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground py-16">
				<div className="container mx-auto px-4">
					<div className="max-w-4xl mx-auto text-center space-y-4">
						<div className="flex items-center justify-center space-x-3 mb-4">
							<Heart size={40} className="text-secondary" />
							<h1 className="font-serif text-4xl md:text-5xl font-bold">
								{t.nav.donations}
							</h1>
						</div>
						<p className="text-xl text-primary-foreground/90">
							{currentLanguage === "fr"
								? "Votre générosité permet à notre église de continuer sa mission"
								: "Your generosity enables our church to continue its mission"}
						</p>
						<blockquote className="text-lg italic text-primary-foreground/80 max-w-2xl mx-auto">
							{currentLanguage === "fr"
								? '"Que chacun donne comme il l\'a résolu en son cœur, sans tristesse ni contrainte; car Dieu aime celui qui donne avec joie." - 2 Corinthiens 9:7'
								: '"Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver." - 2 Corinthians 9:7'}
						</blockquote>
					</div>
				</div>
			</section>

			<main className="container mx-auto px-4 py-12">
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
					{/* Donation Form */}
					<div className="lg:col-span-2">
						<Card>
							<CardHeader>
								<CardTitle className="font-serif text-2xl flex items-center">
									<Heart size={24} className="mr-2 text-primary" />
									{currentLanguage === "fr"
										? "Faire un don"
										: "Make a Donation"}
								</CardTitle>
								<CardDescription>
									{currentLanguage === "fr"
										? "Choisissez le montant et la fréquence de votre don"
										: "Choose the amount and frequency of your donation"}
								</CardDescription>
							</CardHeader>

							<CardContent>
								<form onSubmit={handleSubmit} className="space-y-6">
									{/* Donation Type */}
									<Tabs
										value={donationType}
										onValueChange={(value) =>
											setDonationType(value as "one-time" | "recurring")
										}
									>
										<TabsList className="grid w-full grid-cols-2">
											<TabsTrigger
												value="one-time"
												className="flex items-center space-x-2"
											>
												<Euro size={16} />
												<span>
													{currentLanguage === "fr"
														? "Don ponctuel"
														: "One-time"}
												</span>
											</TabsTrigger>
											<TabsTrigger
												value="recurring"
												className="flex items-center space-x-2"
											>
												<Repeat size={16} />
												<span>
													{currentLanguage === "fr"
														? "Don récurrent"
														: "Recurring"}
												</span>
											</TabsTrigger>
										</TabsList>

										<TabsContent value="one-time" className="space-y-4 mt-6">
											{/* Category Selection */}
											<div className="space-y-3">
												<Label className="text-base font-medium">
													{currentLanguage === "fr"
														? "Catégorie de don"
														: "Donation Category"}
												</Label>
												<div className="grid grid-cols-1 md:grid-cols-2 gap-3">
													{donationCategories.map((category) => {
														const Icon = category.icon;
														return (
															<button
																key={category.id}
																type="button"
																onClick={() => setSelectedCategory(category.id)}
																className={`p-4 rounded-lg border-2 transition-all text-left ${
																	selectedCategory === category.id
																		? "border-primary bg-primary/5"
																		: "border-border hover:border-primary/50"
																}`}
															>
																<div className="flex items-start space-x-3">
																	<div
																		className={`p-2 rounded-lg ${category.color} text-white`}
																	>
																		<Icon size={20} />
																	</div>
																	<div className="flex-1">
																		<h3 className="font-medium">
																			{category.title[currentLanguage]}
																		</h3>
																		<p className="text-sm text-muted-foreground mt-1">
																			{category.description[currentLanguage]}
																		</p>
																	</div>
																</div>
															</button>
														);
													})}
												</div>
											</div>

											{/* Amount Selection */}
											<div className="space-y-3">
												<Label className="text-base font-medium">
													{currentLanguage === "fr" ? "Montant" : "Amount"} (€)
												</Label>
												<div className="grid grid-cols-3 md:grid-cols-5 gap-3">
													{predefinedAmounts.map((presetAmount) => (
														<Button
															key={presetAmount}
															type="button"
															variant={
																amount === presetAmount.toString()
																	? "default"
																	: "outline"
															}
															onClick={() => handleAmountSelect(presetAmount)}
															className="h-12"
														>
															{presetAmount}€
														</Button>
													))}
												</div>
												<div className="relative">
													<Input
														type="number"
														placeholder={
															currentLanguage === "fr"
																? "Montant personnalisé"
																: "Custom amount"
														}
														value={customAmount}
														onChange={(e) =>
															handleCustomAmountChange(e.target.value)
														}
														min="1"
														step="0.01"
														className="pl-8"
													/>
													<Euro
														size={16}
														className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
													/>
												</div>
											</div>
										</TabsContent>

										<TabsContent value="recurring" className="space-y-4 mt-6">
											{/* Recurring Frequency */}
											<div className="space-y-3">
												<Label className="text-base font-medium">
													{currentLanguage === "fr" ? "Fréquence" : "Frequency"}
												</Label>
												<Select value={frequency} onValueChange={setFrequency}>
													<SelectTrigger>
														<SelectValue />
													</SelectTrigger>
													<SelectContent>
														<SelectItem value="weekly">
															{currentLanguage === "fr"
																? "Hebdomadaire"
																: "Weekly"}
														</SelectItem>
														<SelectItem value="monthly">
															{currentLanguage === "fr" ? "Mensuel" : "Monthly"}
														</SelectItem>
														<SelectItem value="quarterly">
															{currentLanguage === "fr"
																? "Trimestriel"
																: "Quarterly"}
														</SelectItem>
														<SelectItem value="yearly">
															{currentLanguage === "fr" ? "Annuel" : "Yearly"}
														</SelectItem>
													</SelectContent>
												</Select>
											</div>

											{/* Category and Amount for Recurring */}
											<div className="space-y-3">
												<Label className="text-base font-medium">
													{currentLanguage === "fr" ? "Catégorie" : "Category"}
												</Label>
												<Select
													value={selectedCategory}
													onValueChange={setSelectedCategory}
												>
													<SelectTrigger>
														<SelectValue />
													</SelectTrigger>
													<SelectContent>
														{donationCategories.map((category) => (
															<SelectItem key={category.id} value={category.id}>
																{category.title[currentLanguage]}
															</SelectItem>
														))}
													</SelectContent>
												</Select>
											</div>

											<div className="space-y-3">
												<Label className="text-base font-medium">
													{currentLanguage === "fr"
														? "Montant récurrent"
														: "Recurring Amount"}{" "}
													(€)
												</Label>
												<div className="grid grid-cols-3 md:grid-cols-5 gap-3">
													{[10, 25, 50, 100, 200].map((presetAmount) => (
														<Button
															key={presetAmount}
															type="button"
															variant={
																amount === presetAmount.toString()
																	? "default"
																	: "outline"
															}
															onClick={() => handleAmountSelect(presetAmount)}
															className="h-12"
														>
															{presetAmount}€
														</Button>
													))}
												</div>
												<div className="relative">
													<Input
														type="number"
														placeholder={
															currentLanguage === "fr"
																? "Montant personnalisé"
																: "Custom amount"
														}
														value={customAmount}
														onChange={(e) =>
															handleCustomAmountChange(e.target.value)
														}
														min="1"
														step="0.01"
														className="pl-8"
													/>
													<Euro
														size={16}
														className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
													/>
												</div>
											</div>
										</TabsContent>
									</Tabs>

									{/* Payment Method */}
									<div className="space-y-3">
										<Label className="text-base font-medium flex items-center">
											<CreditCard size={16} className="mr-2" />
											{currentLanguage === "fr"
												? "Méthode de paiement"
												: "Payment Method"}
										</Label>
										<PaymentMethodSelector
											selectedMethod={paymentMethod}
											onMethodChange={setPaymentMethod}
											currentLanguage={currentLanguage}
										/>
									</div>

									{/* Donor Information */}
									<div className="space-y-4">
										<h3 className="font-serif text-lg font-semibold">
											{currentLanguage === "fr"
												? "Informations du donateur"
												: "Donor Information"}
										</h3>

										<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
											<div className="space-y-2">
												<Label htmlFor="firstName">
													{currentLanguage === "fr" ? "Prénom" : "First Name"} *
												</Label>
												<Input
													id="firstName"
													value={donorInfo.firstName}
													onChange={(e) =>
														handleDonorInfoChange("firstName", e.target.value)
													}
													required
												/>
											</div>
											<div className="space-y-2">
												<Label htmlFor="lastName">
													{currentLanguage === "fr" ? "Nom" : "Last Name"} *
												</Label>
												<Input
													id="lastName"
													value={donorInfo.lastName}
													onChange={(e) =>
														handleDonorInfoChange("lastName", e.target.value)
													}
													required
												/>
											</div>
										</div>

										<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
											<div className="space-y-2">
												<Label htmlFor="email">
													{currentLanguage === "fr" ? "Email" : "Email"} *
												</Label>
												<Input
													id="email"
													type="email"
													value={donorInfo.email}
													onChange={(e) =>
														handleDonorInfoChange("email", e.target.value)
													}
													required
												/>
											</div>
											<div className="space-y-2">
												<Label htmlFor="phone">
													{currentLanguage === "fr" ? "Téléphone" : "Phone"}
												</Label>
												<Input
													id="phone"
													type="tel"
													value={donorInfo.phone}
													onChange={(e) =>
														handleDonorInfoChange("phone", e.target.value)
													}
												/>
											</div>
										</div>

										<div className="space-y-2">
											<Label htmlFor="address">
												{currentLanguage === "fr" ? "Adresse" : "Address"}
											</Label>
											<Input
												id="address"
												value={donorInfo.address}
												onChange={(e) =>
													handleDonorInfoChange("address", e.target.value)
												}
											/>
										</div>

										<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
											<div className="space-y-2">
												<Label htmlFor="city">
													{currentLanguage === "fr" ? "Ville" : "City"}
												</Label>
												<Input
													id="city"
													value={donorInfo.city}
													onChange={(e) =>
														handleDonorInfoChange("city", e.target.value)
													}
												/>
											</div>
											<div className="space-y-2">
												<Label htmlFor="postalCode">
													{currentLanguage === "fr"
														? "Code postal"
														: "Postal Code"}
												</Label>
												<Input
													id="postalCode"
													value={donorInfo.postalCode}
													onChange={(e) =>
														handleDonorInfoChange("postalCode", e.target.value)
													}
												/>
											</div>
											<div className="space-y-2">
												<Label htmlFor="country">
													{currentLanguage === "fr" ? "Pays" : "Country"}
												</Label>
												<Select
													value={donorInfo.country}
													onValueChange={(value) =>
														handleDonorInfoChange("country", value)
													}
												>
													<SelectTrigger>
														<SelectValue />
													</SelectTrigger>
													<SelectContent>
														<SelectItem value="France">France</SelectItem>
														<SelectItem value="Belgium">
															{currentLanguage === "fr"
																? "Belgique"
																: "Belgium"}
														</SelectItem>
														<SelectItem value="Switzerland">
															{currentLanguage === "fr"
																? "Suisse"
																: "Switzerland"}
														</SelectItem>
														<SelectItem value="Canada">Canada</SelectItem>
														<SelectItem value="Other">
															{currentLanguage === "fr" ? "Autre" : "Other"}
														</SelectItem>
													</SelectContent>
												</Select>
											</div>
										</div>

										<div className="space-y-2">
											<Label htmlFor="message">
												{currentLanguage === "fr"
													? "Message (optionnel)"
													: "Message (optional)"}
											</Label>
											<Textarea
												id="message"
												value={donorInfo.message}
												onChange={(e) =>
													handleDonorInfoChange("message", e.target.value)
												}
												placeholder={
													currentLanguage === "fr"
														? "Laissez un message ou une intention de prière..."
														: "Leave a message or prayer intention..."
												}
												rows={3}
											/>
										</div>

										{/* Checkboxes */}
										<div className="space-y-3">
											<div className="flex items-start space-x-2">
												<Checkbox
													id="anonymous"
													checked={donorInfo.anonymous}
													onCheckedChange={(checked) =>
														handleDonorInfoChange(
															"anonymous",
															checked as boolean
														)
													}
												/>
												<Label
													htmlFor="anonymous"
													className="text-sm leading-relaxed"
												>
													{currentLanguage === "fr"
														? "Don anonyme"
														: "Anonymous donation"}
												</Label>
											</div>

											<div className="flex items-start space-x-2">
												<Checkbox
													id="receiptNeeded"
													checked={donorInfo.receiptNeeded}
													onCheckedChange={(checked) =>
														handleDonorInfoChange(
															"receiptNeeded",
															checked as boolean
														)
													}
												/>
												<Label
													htmlFor="receiptNeeded"
													className="text-sm leading-relaxed"
												>
													{currentLanguage === "fr"
														? "Je souhaite recevoir un reçu fiscal"
														: "I would like to receive a tax receipt"}
												</Label>
											</div>

											<div className="flex items-start space-x-2">
												<Checkbox
													id="newsletter"
													checked={donorInfo.newsletter}
													onCheckedChange={(checked) =>
														handleDonorInfoChange(
															"newsletter",
															checked as boolean
														)
													}
												/>
												<Label
													htmlFor="newsletter"
													className="text-sm leading-relaxed"
												>
													{currentLanguage === "fr"
														? "Je souhaite recevoir la newsletter de l'église"
														: "I would like to receive the church newsletter"}
												</Label>
											</div>
										</div>
									</div>

									{/* Summary */}
									{finalAmount && (
										<div className="bg-muted rounded-lg p-4 space-y-2">
											<h3 className="font-medium">
												{currentLanguage === "fr"
													? "Résumé du don"
													: "Donation Summary"}
											</h3>
											<div className="flex justify-between items-center">
												<span>
													{selectedCategoryData?.title[currentLanguage]}
												</span>
												<span className="font-bold">{finalAmount}€</span>
											</div>
											{donationType === "recurring" && (
												<div className="text-sm text-muted-foreground">
													{currentLanguage === "fr"
														? "Récurrent:"
														: "Recurring:"}{" "}
													{frequency === "weekly"
														? currentLanguage === "fr"
															? "Hebdomadaire"
															: "Weekly"
														: frequency === "monthly"
														? currentLanguage === "fr"
															? "Mensuel"
															: "Monthly"
														: frequency === "quarterly"
														? currentLanguage === "fr"
															? "Trimestriel"
															: "Quarterly"
														: currentLanguage === "fr"
														? "Annuel"
														: "Yearly"}
												</div>
											)}
										</div>
									)}

									{/* Submit Button */}
									<Button
										type="submit"
										disabled={isProcessing || !finalAmount}
										className="w-full h-12 text-lg"
									>
										{isProcessing ? (
											<div className="flex items-center space-x-2">
												<div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
												<span>
													{currentLanguage === "fr"
														? "Traitement en cours..."
														: "Processing..."}
												</span>
											</div>
										) : (
											<div className="flex items-center space-x-2">
												<Heart size={20} />
												<span>
													{currentLanguage === "fr"
														? "Faire le don"
														: "Make Donation"}{" "}
													{finalAmount && `(${finalAmount}€)`}
												</span>
											</div>
										)}
									</Button>
								</form>
							</CardContent>
						</Card>
					</div>

					{/* Sidebar */}
					<div className="space-y-6">
						{/* Security Info */}
						<Card>
							<CardHeader>
								<CardTitle className="font-serif text-lg flex items-center">
									<Shield size={20} className="mr-2 text-green-600" />
									{currentLanguage === "fr" ? "Sécurité" : "Security"}
								</CardTitle>
							</CardHeader>
							<CardContent className="space-y-3 text-sm">
								<div className="flex items-start space-x-2">
									<div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0" />
									<span>
										{currentLanguage === "fr"
											? "Paiements sécurisés SSL 256-bit"
											: "SSL 256-bit secure payments"}
									</span>
								</div>
								<div className="flex items-start space-x-2">
									<div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0" />
									<span>
										{currentLanguage === "fr"
											? "Aucune donnée bancaire stockée"
											: "No banking data stored"}
									</span>
								</div>
								<div className="flex items-start space-x-2">
									<div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0" />
									<span>
										{currentLanguage === "fr"
											? "Reçu fiscal automatique"
											: "Automatic tax receipt"}
									</span>
								</div>
							</CardContent>
						</Card>

						{/* Tax Information */}
						<Card>
							<CardHeader>
								<CardTitle className="font-serif text-lg flex items-center">
									<Receipt size={20} className="mr-2 text-primary" />
									{currentLanguage === "fr"
										? "Avantage fiscal"
										: "Tax Benefits"}
								</CardTitle>
							</CardHeader>
							<CardContent className="space-y-3 text-sm">
								<p>
									{currentLanguage === "fr"
										? "Vos dons à l'Vraie Église de Dieu sont déductibles de vos impôts à hauteur de 66% du montant versé."
										: "Your donations to True Church of God are tax deductible up to 66% of the amount donated."}
								</p>
								<div className="bg-primary/10 p-3 rounded-lg">
									<p className="font-medium text-primary">
										{currentLanguage === "fr" ? "Exemple:" : "Example:"}
									</p>
									<p>
										{currentLanguage === "fr"
											? "Don de 100€ = 34€ après déduction fiscale"
											: "€100 donation = €34 after tax deduction"}
									</p>
								</div>
							</CardContent>
						</Card>

						{/* Contact */}
						<Card>
							<CardHeader>
								<CardTitle className="font-serif text-lg">
									{currentLanguage === "fr" ? "Questions?" : "Questions?"}
								</CardTitle>
							</CardHeader>
							<CardContent className="space-y-2 text-sm">
								<p>
									{currentLanguage === "fr"
										? "Pour toute question concernant les dons:"
										: "For any questions about donations:"}
								</p>
								<p className="font-medium">dons@ved-cm.cm</p>
								<p className="font-medium">+237 123 456 789</p>
							</CardContent>
						</Card>
					</div>
				</div>

				{/* Impact Stories */}
				<div className="mt-16">
					<DonationImpactStories currentLanguage={currentLanguage} />
				</div>
			</main>

			<Footer />
		</div>
	);
}
