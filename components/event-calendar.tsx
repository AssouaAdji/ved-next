"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react"
import type { Language } from "@/lib/i18n"

interface Event {
  id: number
  title: { fr: string; en: string }
  date: string
  time: string
  category: { fr: string; en: string }
  registrationRequired: boolean
}

interface EventCalendarProps {
  events: Event[]
  onEventClick: (event: Event) => void
  currentLanguage: Language
}

export function EventCalendar({ events, onEventClick, currentLanguage }: EventCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date())

  const today = new Date()
  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  // Get first day of month and number of days
  const firstDayOfMonth = new Date(year, month, 1)
  const lastDayOfMonth = new Date(year, month + 1, 0)
  const firstDayWeekday = firstDayOfMonth.getDay()
  const daysInMonth = lastDayOfMonth.getDate()

  // Get events for current month
  const monthEvents = events.filter((event) => {
    const eventDate = new Date(event.date)
    return eventDate.getFullYear() === year && eventDate.getMonth() === month
  })

  // Create calendar grid
  const calendarDays = []

  // Add empty cells for days before month starts
  for (let i = 0; i < firstDayWeekday; i++) {
    calendarDays.push(null)
  }

  // Add days of month
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day)
  }

  const getEventsForDay = (day: number) => {
    return monthEvents.filter((event) => {
      const eventDate = new Date(event.date)
      return eventDate.getDate() === day
    })
  }

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentDate((prev) => {
      const newDate = new Date(prev)
      if (direction === "prev") {
        newDate.setMonth(prev.getMonth() - 1)
      } else {
        newDate.setMonth(prev.getMonth() + 1)
      }
      return newDate
    })
  }

  const monthNames = {
    fr: [
      "Janvier",
      "Février",
      "Mars",
      "Avril",
      "Mai",
      "Juin",
      "Juillet",
      "Août",
      "Septembre",
      "Octobre",
      "Novembre",
      "Décembre",
    ],
    en: [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ],
  }

  const dayNames = {
    fr: ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"],
    en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  }

  return (
    <Card className="w-full">
      <CardContent className="p-6">
        {/* Calendar Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Calendar size={24} className="text-primary" />
            <h2 className="font-serif text-2xl font-bold">
              {monthNames[currentLanguage][month]} {year}
            </h2>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm" onClick={() => navigateMonth("prev")}>
              <ChevronLeft size={16} />
            </Button>
            <Button variant="outline" size="sm" onClick={() => navigateMonth("next")}>
              <ChevronRight size={16} />
            </Button>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1">
          {/* Day Headers */}
          {dayNames[currentLanguage].map((day) => (
            <div key={day} className="p-2 text-center text-sm font-medium text-muted-foreground">
              {day}
            </div>
          ))}

          {/* Calendar Days */}
          {calendarDays.map((day, index) => {
            if (!day) {
              return <div key={index} className="p-2 h-24"></div>
            }

            const dayEvents = getEventsForDay(day)
            const isToday = today.getDate() === day && today.getMonth() === month && today.getFullYear() === year
            const isPast = new Date(year, month, day) < new Date(today.getFullYear(), today.getMonth(), today.getDate())

            return (
              <div
                key={day}
                className={`p-2 h-24 border rounded-lg transition-colors ${
                  isToday ? "bg-primary/10 border-primary" : "border-border hover:bg-muted/50"
                } ${isPast ? "opacity-60" : ""}`}
              >
                <div className={`text-sm font-medium mb-1 ${isToday ? "text-primary" : "text-foreground"}`}>{day}</div>
                <div className="space-y-1">
                  {dayEvents.slice(0, 2).map((event) => (
                    <button key={event.id} onClick={() => onEventClick(event)} className="w-full text-left">
                      <div className="text-xs p-1 rounded bg-secondary/20 text-secondary-foreground hover:bg-secondary/30 transition-colors truncate">
                        {event.title[currentLanguage]}
                      </div>
                    </button>
                  ))}
                  {dayEvents.length > 2 && (
                    <div className="text-xs text-muted-foreground text-center">
                      +{dayEvents.length - 2} {currentLanguage === "fr" ? "plus" : "more"}
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Legend */}
        <div className="mt-6 flex flex-wrap gap-4 text-sm text-muted-foreground">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-primary/10 border border-primary rounded"></div>
            <span>{currentLanguage === "fr" ? "Aujourd'hui" : "Today"}</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-secondary/20 rounded"></div>
            <span>{currentLanguage === "fr" ? "Événements" : "Events"}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
