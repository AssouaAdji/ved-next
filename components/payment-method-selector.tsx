"use client"
import { CreditCard, Smartphone, Bitcoin } from "lucide-react"
import type { Language } from "@/lib/i18n"

interface PaymentMethodSelectorProps {
  selectedMethod: "card" | "paypal" | "crypto"
  onMethodChange: (method: "card" | "paypal" | "crypto") => void
  currentLanguage: Language
}

export function PaymentMethodSelector({ selectedMethod, onMethodChange, currentLanguage }: PaymentMethodSelectorProps) {
  const paymentMethods = [
    {
      id: "card" as const,
      name: currentLanguage === "fr" ? "Carte bancaire" : "Credit Card",
      description: currentLanguage === "fr" ? "Visa, Mastercard, Amex" : "Visa, Mastercard, Amex",
      icon: CreditCard,
    },
    {
      id: "paypal" as const,
      name: "PayPal",
      description: currentLanguage === "fr" ? "Compte PayPal ou carte" : "PayPal account or card",
      icon: Smartphone,
    },
    {
      id: "crypto" as const,
      name: currentLanguage === "fr" ? "Cryptomonnaie" : "Cryptocurrency",
      description: "Bitcoin, Ethereum",
      icon: Bitcoin,
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
      {paymentMethods.map((method) => {
        const Icon = method.icon
        return (
          <button
            key={method.id}
            type="button"
            onClick={() => onMethodChange(method.id)}
            className={`p-4 rounded-lg border-2 transition-all text-left ${
              selectedMethod === method.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
            }`}
          >
            <div className="flex items-center space-x-3">
              <Icon size={24} className={selectedMethod === method.id ? "text-primary" : "text-muted-foreground"} />
              <div>
                <h3 className="font-medium text-sm">{method.name}</h3>
                <p className="text-xs text-muted-foreground">{method.description}</p>
              </div>
            </div>
          </button>
        )
      })}
    </div>
  )
}
