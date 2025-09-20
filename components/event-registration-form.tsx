"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { useToast } from "@/hooks/use-toast"
import type { Language } from "@/lib/i18n"
import { User, Mail, Phone, Users, MessageSquare } from "lucide-react"

interface Event {
  id: number
  title: { fr: string; en: string }
  date: string
  time: string
  maxAttendees: number
  currentAttendees: number
  price: { fr: string; en: string }
}

interface EventRegistrationFormProps {
  event: Event
  currentLanguage: Language
  onClose: () => void
}

export function EventRegistrationForm({ event, currentLanguage, onClose }: EventRegistrationFormProps) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    attendeeCount: "1",
    dietaryRestrictions: "",
    specialNeeds: "",
    emergencyContact: "",
    emergencyPhone: "",
    agreeToTerms: false,
    subscribeNewsletter: false,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.agreeToTerms) {
      toast({
        title: currentLanguage === "fr" ? "Erreur" : "Error",
        description:
          currentLanguage === "fr"
            ? "Vous devez accepter les conditions générales"
            : "You must agree to the terms and conditions",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      toast({
        title: currentLanguage === "fr" ? "Inscription réussie !" : "Registration successful!",
        description:
          currentLanguage === "fr"
            ? "Vous recevrez un email de confirmation sous peu."
            : "You will receive a confirmation email shortly.",
      })

      onClose()
    } catch (error) {
      toast({
        title: currentLanguage === "fr" ? "Erreur" : "Error",
        description:
          currentLanguage === "fr"
            ? "Une erreur est survenue. Veuillez réessayer."
            : "An error occurred. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const availableSpots = event.maxAttendees - event.currentAttendees

  return (
    <>
      <DialogHeader>
        <DialogTitle className="font-serif text-xl">
          {currentLanguage === "fr" ? "Inscription à l'événement" : "Event Registration"}
        </DialogTitle>
        <DialogDescription>
          <div className="space-y-2">
            <div className="font-medium text-foreground">{event.title[currentLanguage]}</div>
            <div className="text-sm">
              {new Date(event.date).toLocaleDateString(currentLanguage === "fr" ? "fr-FR" : "en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}{" "}
              - {event.time}
            </div>
            <div className="text-sm text-muted-foreground">
              {availableSpots} {currentLanguage === "fr" ? "places disponibles" : "spots available"}
            </div>
          </div>
        </DialogDescription>
      </DialogHeader>

      <form onSubmit={handleSubmit} className="space-y-6 mt-6">
        {/* Personal Information */}
        <div className="space-y-4">
          <h3 className="font-serif text-lg font-semibold flex items-center">
            <User size={20} className="mr-2" />
            {currentLanguage === "fr" ? "Informations personnelles" : "Personal Information"}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">{currentLanguage === "fr" ? "Prénom" : "First Name"} *</Label>
              <Input
                id="firstName"
                value={formData.firstName}
                onChange={(e) => handleInputChange("firstName", e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">{currentLanguage === "fr" ? "Nom" : "Last Name"} *</Label>
              <Input
                id="lastName"
                value={formData.lastName}
                onChange={(e) => handleInputChange("lastName", e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="flex items-center">
                <Mail size={16} className="mr-1" />
                {currentLanguage === "fr" ? "Email" : "Email"} *
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone" className="flex items-center">
                <Phone size={16} className="mr-1" />
                {currentLanguage === "fr" ? "Téléphone" : "Phone"}
              </Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Registration Details */}
        <div className="space-y-4">
          <h3 className="font-serif text-lg font-semibold flex items-center">
            <Users size={20} className="mr-2" />
            {currentLanguage === "fr" ? "Détails de l'inscription" : "Registration Details"}
          </h3>

          <div className="space-y-2">
            <Label htmlFor="attendeeCount">
              {currentLanguage === "fr" ? "Nombre de participants" : "Number of attendees"} *
            </Label>
            <Select value={formData.attendeeCount} onValueChange={(value) => handleInputChange("attendeeCount", value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[1, 2, 3, 4, 5].map((num) => (
                  <SelectItem key={num} value={num.toString()}>
                    {num}{" "}
                    {num === 1
                      ? currentLanguage === "fr"
                        ? "personne"
                        : "person"
                      : currentLanguage === "fr"
                        ? "personnes"
                        : "people"}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="dietaryRestrictions">
              {currentLanguage === "fr" ? "Restrictions alimentaires" : "Dietary restrictions"}
            </Label>
            <Textarea
              id="dietaryRestrictions"
              value={formData.dietaryRestrictions}
              onChange={(e) => handleInputChange("dietaryRestrictions", e.target.value)}
              placeholder={
                currentLanguage === "fr"
                  ? "Veuillez indiquer vos restrictions alimentaires..."
                  : "Please indicate any dietary restrictions..."
              }
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="specialNeeds">{currentLanguage === "fr" ? "Besoins spéciaux" : "Special needs"}</Label>
            <Textarea
              id="specialNeeds"
              value={formData.specialNeeds}
              onChange={(e) => handleInputChange("specialNeeds", e.target.value)}
              placeholder={
                currentLanguage === "fr" ? "Accessibilité, assistance, etc..." : "Accessibility, assistance, etc..."
              }
              rows={3}
            />
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="space-y-4">
          <h3 className="font-serif text-lg font-semibold flex items-center">
            <MessageSquare size={20} className="mr-2" />
            {currentLanguage === "fr" ? "Contact d'urgence" : "Emergency Contact"}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="emergencyContact">{currentLanguage === "fr" ? "Nom du contact" : "Contact name"}</Label>
              <Input
                id="emergencyContact"
                value={formData.emergencyContact}
                onChange={(e) => handleInputChange("emergencyContact", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="emergencyPhone">
                {currentLanguage === "fr" ? "Téléphone d'urgence" : "Emergency phone"}
              </Label>
              <Input
                id="emergencyPhone"
                type="tel"
                value={formData.emergencyPhone}
                onChange={(e) => handleInputChange("emergencyPhone", e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Checkboxes */}
        <div className="space-y-4">
          <div className="flex items-start space-x-2">
            <Checkbox
              id="agreeToTerms"
              checked={formData.agreeToTerms}
              onCheckedChange={(checked) => handleInputChange("agreeToTerms", checked as boolean)}
            />
            <Label htmlFor="agreeToTerms" className="text-sm leading-relaxed">
              {currentLanguage === "fr"
                ? "J'accepte les conditions générales et la politique de confidentialité *"
                : "I agree to the terms and conditions and privacy policy *"}
            </Label>
          </div>

          <div className="flex items-start space-x-2">
            <Checkbox
              id="subscribeNewsletter"
              checked={formData.subscribeNewsletter}
              onCheckedChange={(checked) => handleInputChange("subscribeNewsletter", checked as boolean)}
            />
            <Label htmlFor="subscribeNewsletter" className="text-sm leading-relaxed">
              {currentLanguage === "fr"
                ? "Je souhaite recevoir la newsletter de l'église"
                : "I would like to receive the church newsletter"}
            </Label>
          </div>
        </div>

        {/* Price Information */}
        <div className="bg-muted rounded-lg p-4">
          <div className="flex justify-between items-center">
            <span className="font-medium">{currentLanguage === "fr" ? "Total" : "Total"}:</span>
            <span className="text-lg font-bold text-primary">{event.price[currentLanguage]}</span>
          </div>
          {Number.parseInt(formData.attendeeCount) > 1 && (
            <div className="text-sm text-muted-foreground mt-1">
              {formData.attendeeCount} × {event.price[currentLanguage]}
            </div>
          )}
        </div>

        {/* Submit Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
          <Button type="button" variant="outline" onClick={onClose} className="flex-1 bg-transparent">
            {currentLanguage === "fr" ? "Annuler" : "Cancel"}
          </Button>
          <Button type="submit" disabled={isSubmitting} className="flex-1">
            {isSubmitting
              ? currentLanguage === "fr"
                ? "Inscription..."
                : "Registering..."
              : currentLanguage === "fr"
                ? "S'inscrire"
                : "Register"}
          </Button>
        </div>
      </form>
    </>
  )
}
