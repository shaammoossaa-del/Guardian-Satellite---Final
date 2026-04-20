"use client"

import { useState } from "react"
import { LandingPage } from "@/components/landing-page"
import { AuthPage } from "@/components/auth-page"
import { Dashboard } from "@/components/dashboard"

type View = "Landing" | "Auth" | "Dashboard"

export default function GuardianSatellite() {
  const [currentView, setCurrentView] = useState<View>("Landing")

  const navigateTo = (view: View) => {
    setCurrentView(view)
  }

  return (
    <div className="min-h-screen bg-background transition-all duration-500">
      {currentView === "Landing" && <LandingPage onNavigate={navigateTo} />}
      {currentView === "Auth" && <AuthPage onNavigate={navigateTo} />}
      {currentView === "Dashboard" && <Dashboard onNavigate={navigateTo} />}
    </div>
  )
}
