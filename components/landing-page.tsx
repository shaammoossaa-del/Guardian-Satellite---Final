"use client"

import { Button } from "@/components/ui/button"
import { SatelliteIcon } from "@/components/icons/satellite-icon"
import {
  Shield,
  Radar,
  Lock,
  Globe,
  Zap,
  ArrowRight,
  Menu,
  X,
} from "lucide-react"
import { useState } from "react"

type View = "Landing" | "Auth" | "Dashboard"

interface LandingPageProps {
  onNavigate: (view: View) => void
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(34,197,94,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      
      {/* Animated Background Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse delay-1000" />

      {/* Navbar */}
      <nav className="relative z-50 border-b border-border/50 backdrop-blur-xl bg-background/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/30">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <span className="text-xl font-bold text-foreground">Guardian Satellite</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Home
              </a>
              <a href="#services" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Services
              </a>
              <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Features
              </a>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onNavigate("Auth")}
                className="border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground"
              >
                Sign In
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-muted-foreground hover:text-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur-xl">
            <div className="px-4 py-4 space-y-3">
              <a href="#" className="block text-sm text-muted-foreground hover:text-foreground">
                Home
              </a>
              <a href="#services" className="block text-sm text-muted-foreground hover:text-foreground">
                Services
              </a>
              <a href="#features" className="block text-sm text-muted-foreground hover:text-foreground">
                Features
              </a>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onNavigate("Auth")}
                className="w-full border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground"
              >
                Sign In
              </Button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">Next-Gen Satellite Protection</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              Secure Your{" "}
              <span className="text-primary">Orbital Assets</span>{" "}
              from Cyber Threats
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              Advanced AI-powered cybersecurity platform designed specifically for satellite 
              communications and space infrastructure. Protect your missions with real-time 
              threat detection and automated response systems.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={() => onNavigate("Auth")}
                className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 text-base px-8"
              >
                Get Started
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-border text-foreground hover:bg-secondary gap-2 text-base px-8"
              >
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border/50">
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-foreground">99.9%</div>
                <div className="text-sm text-muted-foreground">Uptime SLA</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-foreground">500+</div>
                <div className="text-sm text-muted-foreground">Satellites Protected</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-primary">{`<1ms`}</div>
                <div className="text-sm text-muted-foreground">Response Time</div>
              </div>
            </div>
          </div>

          {/* 3D Satellite Illustration */}
          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-radial from-primary/20 via-transparent to-transparent rounded-full blur-2xl" />
            <div className="relative">
              <SatelliteIcon className="w-full max-w-md h-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="relative z-10 py-20 border-t border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Comprehensive Security Services
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              End-to-end protection for your satellite operations with cutting-edge technology
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Radar,
                title: "Real-time Monitoring",
                description: "24/7 surveillance of all satellite communications with AI-powered anomaly detection",
              },
              {
                icon: Shield,
                title: "Threat Prevention",
                description: "Proactive defense mechanisms that identify and neutralize threats before impact",
              },
              {
                icon: Lock,
                title: "Encrypted Channels",
                description: "Military-grade encryption for all ground-to-satellite communications",
              },
              {
                icon: Globe,
                title: "Global Coverage",
                description: "Worldwide monitoring network with redundant systems across multiple continents",
              },
              {
                icon: Zap,
                title: "Instant Response",
                description: "Automated incident response with sub-millisecond threat neutralization",
              },
              {
                icon: Shield,
                title: "Compliance Ready",
                description: "Meet all international space security standards and regulations",
              },
            ].map((service, index) => (
              <div
                key={index}
                className="group p-6 rounded-xl bg-card/50 border border-border/50 backdrop-blur-sm hover:border-primary/50 hover:bg-card/80 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{service.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="p-8 sm:p-12 rounded-2xl bg-gradient-to-b from-primary/10 to-primary/5 border border-primary/20 backdrop-blur-sm">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              Ready to Protect Your Space Assets?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Join the growing network of organizations trusting Guardian Satellite 
              for their orbital security needs.
            </p>
            <Button
              size="lg"
              onClick={() => onNavigate("Auth")}
              className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 text-base px-8"
            >
              Start Free Trial
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border/50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              <span className="text-sm text-muted-foreground">
                © 2026 Guardian Satellite. All rights reserved.
              </span>
            </div>
            <div className="flex items-center gap-6">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Privacy
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Terms
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
