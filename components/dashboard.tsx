"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Shield,
  Home,
  Globe,
  BarChart3,
  History,
  Settings,
  Bell,
  Search,
  ChevronDown,
  Activity,
  Satellite,
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp,
  Zap,
  LogOut,
  Menu,
  X,
  Radio,
  Waves,
  ShieldCheck,
  ShieldAlert,
  ShieldX,
  Download,
  Calendar,
  FileText,
  Eye,
} from "lucide-react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts"

type View = "Landing" | "Auth" | "Dashboard"
type DashboardView = "home" | "map" | "analytics" | "history" | "settings"

// Animation variants for cards and content
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 }
}

// Animated Card component
const MotionCard = motion.create(Card)

interface DashboardProps {
  onNavigate: (view: View) => void
}

const sidebarItems = [
  { id: "home" as DashboardView, icon: Home, label: "Dashboard" },
  { id: "map" as DashboardView, icon: Globe, label: "Satellite Map" },
  { id: "analytics" as DashboardView, icon: BarChart3, label: "Analytics" },
  { id: "history" as DashboardView, icon: History, label: "History" },
  { id: "settings" as DashboardView, icon: Settings, label: "Settings" },
]

export function Dashboard({ onNavigate }: DashboardProps) {
  const [activeView, setActiveView] = useState<DashboardView>("home")
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [threatDetected, setThreatDetected] = useState(false)

  // Simulate threat detection toggle (for demo purposes)
  const toggleThreat = () => setThreatDetected(!threatDetected)

  return (
    <div className="min-h-screen bg-background flex">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-sidebar border-r border-sidebar-border transform transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center gap-3 px-6 h-16 border-b border-sidebar-border">
            <div className="w-9 h-9 rounded-lg bg-sidebar-primary/20 flex items-center justify-center">
              <Shield className="w-5 h-5 text-sidebar-primary" />
            </div>
            <span className="font-bold text-sidebar-foreground">Guardian</span>
            <button
              className="lg:hidden ml-auto text-sidebar-foreground"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 py-4 space-y-1">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveView(item.id)
                  setSidebarOpen(false)
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeView === item.id
                    ? "bg-sidebar-accent text-sidebar-primary"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            ))}
          </nav>

          {/* User Section */}
          <div className="p-4 border-t border-sidebar-border">
            <div className="flex items-center gap-3 mb-3">
              <Avatar className="w-10 h-10">
                <AvatarImage src="/placeholder-user.jpg" alt="User" />
                <AvatarFallback className="bg-sidebar-primary/20 text-sidebar-primary">
                  JD
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-sidebar-foreground truncate">
                  John Doe
                </p>
                <p className="text-xs text-sidebar-foreground/60 truncate">
                  Admin
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onNavigate("Landing")}
              className="w-full border-sidebar-border text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="sticky top-0 z-30 h-16 bg-background/80 backdrop-blur-xl border-b border-border flex items-center justify-between px-4 lg:px-6">
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden p-2 text-muted-foreground hover:text-foreground"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search satellites, alerts..."
                className="w-64 h-9 pl-9 pr-4 rounded-lg bg-input border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* System Status - Click to toggle threat demo */}
            <motion.button
              onClick={toggleThreat}
              className={`hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all duration-300 ${
                threatDetected 
                  ? "bg-red-500/10 border-red-500/30" 
                  : "bg-primary/10 border-primary/20"
              }`}
              animate={threatDetected ? {
                boxShadow: [
                  "0 0 0px rgba(239, 68, 68, 0)",
                  "0 0 20px rgba(239, 68, 68, 0.4)",
                  "0 0 0px rgba(239, 68, 68, 0)"
                ]
              } : {}}
              transition={threatDetected ? {
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut"
              } : {}}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.div 
                className={`w-2 h-2 rounded-full ${threatDetected ? "bg-red-500" : "bg-primary"}`}
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
              <span className={`text-sm font-medium ${threatDetected ? "text-red-500" : "text-primary"}`}>
                {threatDetected ? "Threat Detected!" : "System Status: Secure"}
              </span>
            </motion.button>

            {/* Notifications */}
            <motion.button 
              className="relative p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-primary" />
            </motion.button>

            {/* Profile */}
            <button className="flex items-center gap-2 p-1 rounded-lg hover:bg-secondary transition-colors">
              <Avatar className="w-8 h-8">
                <AvatarImage src="/placeholder-user.jpg" alt="User" />
                <AvatarFallback className="bg-primary/20 text-primary text-sm">
                  JD
                </AvatarFallback>
              </Avatar>
              <ChevronDown className="w-4 h-4 text-muted-foreground hidden sm:block" />
            </button>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 p-4 lg:p-6 overflow-auto">
          {activeView === "home" && <DashboardHome />}
          {activeView === "map" && <SatelliteMap />}
          {activeView === "analytics" && <Analytics />}
          {activeView === "history" && <HistoryView />}
          {activeView === "settings" && <SettingsView />}
        </main>
      </div>
    </div>
  )
}

function DashboardHome() {
  return (
    <motion.div 
      className="space-y-6"
      initial="hidden"
      animate="visible"
      variants={staggerContainer}
    >
      {/* Welcome Section */}
      <motion.div variants={fadeInUp}>
        <h1 className="text-2xl font-bold text-foreground">Welcome back, John</h1>
        <p className="text-muted-foreground">
          Here&apos;s an overview of your satellite security status
        </p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div 
        className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
        variants={staggerContainer}
      >
        {[
          {
            title: "Active Satellites",
            value: "47",
            change: "+3",
            trend: "up",
            icon: Satellite,
            color: "text-primary",
          },
          {
            title: "Threats Blocked",
            value: "1,284",
            change: "+12%",
            trend: "up",
            icon: Shield,
            color: "text-primary",
          },
          {
            title: "Active Alerts",
            value: "3",
            change: "-2",
            trend: "down",
            icon: AlertTriangle,
            color: "text-chart-5",
          },
          {
            title: "Uptime",
            value: "99.98%",
            change: "+0.02%",
            trend: "up",
            icon: Activity,
            color: "text-primary",
          },
        ].map((stat, index) => (
          <MotionCard 
            key={index} 
            className="bg-card border-border"
            variants={fadeInUp}
            whileHover={{ 
              scale: 1.02, 
              boxShadow: "0 10px 40px rgba(0, 0, 0, 0.2)",
              transition: { duration: 0.2 }
            }}
          >
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold text-foreground mt-1">{stat.value}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className={`w-3 h-3 ${stat.trend === "up" ? "text-primary" : "text-chart-5 rotate-180"}`} />
                    <span className={`text-xs ${stat.trend === "up" ? "text-primary" : "text-chart-5"}`}>
                      {stat.change} from last week
                    </span>
                  </div>
                </div>
                <div className={`w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </MotionCard>
        ))}
      </motion.div>

      <motion.div className="grid lg:grid-cols-3 gap-6" variants={staggerContainer}>
        {/* Recent Activity */}
        <MotionCard 
          className="lg:col-span-2 bg-card border-border"
          variants={fadeInUp}
          whileHover={{ boxShadow: "0 10px 40px rgba(0, 0, 0, 0.15)" }}
        >
          <CardHeader className="pb-3">
            <CardTitle className="text-foreground flex items-center justify-between">
              Recent Activity
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground transition-colors">
                  View All
                </Button>
              </motion.div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  type: "success",
                  title: "Satellite SAT-047 firmware updated",
                  time: "2 minutes ago",
                  icon: CheckCircle,
                },
                {
                  type: "warning",
                  title: "Unusual traffic pattern detected on SAT-023",
                  time: "15 minutes ago",
                  icon: AlertTriangle,
                },
                {
                  type: "success",
                  title: "Security scan completed - 47 satellites",
                  time: "1 hour ago",
                  icon: Shield,
                },
                {
                  type: "info",
                  title: "New encryption keys deployed",
                  time: "3 hours ago",
                  icon: Zap,
                },
                {
                  type: "success",
                  title: "Threat neutralized on SAT-012",
                  time: "5 hours ago",
                  icon: CheckCircle,
                },
              ].map((activity, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-4 p-3 rounded-lg hover:bg-secondary/50 transition-colors cursor-pointer"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 4, backgroundColor: "rgba(var(--secondary), 0.5)" }}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      activity.type === "success"
                        ? "bg-primary/10"
                        : activity.type === "warning"
                        ? "bg-chart-4/10"
                        : "bg-chart-2/10"
                    }`}
                  >
                    <activity.icon
                      className={`w-4 h-4 ${
                        activity.type === "success"
                          ? "text-primary"
                          : activity.type === "warning"
                          ? "text-chart-4"
                          : "text-chart-2"
                      }`}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground">{activity.title}</p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                      <Clock className="w-3 h-3" />
                      {activity.time}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </MotionCard>

        {/* Quick Actions */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-foreground">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { label: "Run Security Scan", icon: Shield },
              { label: "Deploy Updates", icon: Zap },
              { label: "View Threat Map", icon: Globe },
              { label: "Generate Report", icon: BarChart3 },
            ].map((action, index) => (
              <Button
                key={index}
                variant="outline"
                className="w-full justify-start gap-3 border-border text-foreground hover:bg-secondary hover:text-foreground"
              >
                <action.icon className="w-4 h-4 text-primary" />
                {action.label}
              </Button>
            ))}
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}

interface SatelliteData {
  id: string
  name: string
  lat: number
  lng: number
  altitude: number
  velocity: number
  status: "active" | "alert" | "maintenance"
  orbit: "LEO" | "MEO" | "GEO"
}

const satellites: SatelliteData[] = [
  { id: "SAT-001", name: "Guardian Alpha", lat: 45.2, lng: -122.8, altitude: 408, velocity: 7.66, status: "active", orbit: "LEO" },
  { id: "SAT-012", name: "Sentinel Prime", lat: 28.5, lng: -80.6, altitude: 420, velocity: 7.68, status: "active", orbit: "LEO" },
  { id: "SAT-023", name: "Watchdog Beta", lat: -33.9, lng: 18.4, altitude: 35786, velocity: 3.07, status: "alert", orbit: "GEO" },
  { id: "SAT-034", name: "Defender Delta", lat: 51.5, lng: -0.1, altitude: 20200, velocity: 3.87, status: "active", orbit: "MEO" },
  { id: "SAT-045", name: "Shield Gamma", lat: 35.7, lng: 139.7, altitude: 415, velocity: 7.67, status: "active", orbit: "LEO" },
  { id: "SAT-047", name: "Aegis Omega", lat: -22.9, lng: -43.2, altitude: 35790, velocity: 3.07, status: "maintenance", orbit: "GEO" },
  { id: "SAT-058", name: "Fortress Echo", lat: 55.8, lng: 37.6, altitude: 19130, velocity: 3.95, status: "active", orbit: "MEO" },
  { id: "SAT-067", name: "Bastion Zeta", lat: 1.3, lng: 103.8, altitude: 412, velocity: 7.66, status: "active", orbit: "LEO" },
]

function SatelliteMap() {
  const [selectedSatellite, setSelectedSatellite] = useState<SatelliteData | null>(satellites[0])
  const [time, setTime] = useState(new Date())

  // Update time every second for real-time feel
  useState(() => {
    const interval = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(interval)
  })

  // Convert lat/lng to percentage positions on the map
  const latLngToPosition = (lat: number, lng: number) => {
    const x = ((lng + 180) / 360) * 100
    const y = ((90 - lat) / 180) * 100
    return { x, y }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Satellite Map</h1>
          <p className="text-muted-foreground">Real-time global satellite positioning and orbital tracking</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary/50 border border-border">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-sm font-mono text-foreground">{time.toUTCString()}</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* World Map */}
        <Card className="lg:col-span-3 bg-card border-border overflow-hidden">
          <CardContent className="p-0">
            <div className="relative aspect-[2/1] bg-background overflow-hidden">
              {/* Grid background */}
              <div 
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `
                    linear-gradient(to right, var(--border) 1px, transparent 1px),
                    linear-gradient(to bottom, var(--border) 1px, transparent 1px)
                  `,
                  backgroundSize: "5% 10%"
                }}
              />
              
              {/* World Map SVG */}
              <svg 
                viewBox="0 0 1000 500" 
                className="absolute inset-0 w-full h-full"
                preserveAspectRatio="xMidYMid slice"
              >
                {/* Simplified world map paths */}
                <g fill="none" stroke="currentColor" strokeWidth="0.5" className="text-primary/30">
                  {/* North America */}
                  <path d="M150,120 Q180,100 220,110 L260,130 Q280,150 270,180 L230,200 Q200,210 170,200 L140,170 Q130,140 150,120Z" />
                  {/* South America */}
                  <path d="M230,250 Q250,240 270,260 L280,320 Q270,380 250,400 L230,390 Q210,350 220,300 L230,250Z" />
                  {/* Europe */}
                  <path d="M460,100 Q500,90 530,110 L540,140 Q530,160 500,150 L470,140 Q450,120 460,100Z" />
                  {/* Africa */}
                  <path d="M480,180 Q520,170 550,200 L560,280 Q540,340 500,350 L460,320 Q450,260 470,200 L480,180Z" />
                  {/* Asia */}
                  <path d="M580,80 Q650,60 750,100 L820,150 Q840,200 800,220 L700,230 Q620,210 580,180 L560,130 Q560,100 580,80Z" />
                  {/* Australia */}
                  <path d="M780,320 Q820,300 860,320 L870,360 Q850,390 810,380 L780,360 Q770,340 780,320Z" />
                </g>

                {/* Continent fills */}
                <g fill="currentColor" className="text-primary/10">
                  <path d="M150,120 Q180,100 220,110 L260,130 Q280,150 270,180 L230,200 Q200,210 170,200 L140,170 Q130,140 150,120Z" />
                  <path d="M230,250 Q250,240 270,260 L280,320 Q270,380 250,400 L230,390 Q210,350 220,300 L230,250Z" />
                  <path d="M460,100 Q500,90 530,110 L540,140 Q530,160 500,150 L470,140 Q450,120 460,100Z" />
                  <path d="M480,180 Q520,170 550,200 L560,280 Q540,340 500,350 L460,320 Q450,260 470,200 L480,180Z" />
                  <path d="M580,80 Q650,60 750,100 L820,150 Q840,200 800,220 L700,230 Q620,210 580,180 L560,130 Q560,100 580,80Z" />
                  <path d="M780,320 Q820,300 860,320 L870,360 Q850,390 810,380 L780,360 Q770,340 780,320Z" />
                </g>

                {/* Orbital paths */}
                <g fill="none" strokeWidth="1" strokeDasharray="4 4">
                  {/* LEO orbit path 1 */}
                  <ellipse cx="500" cy="250" rx="450" ry="80" className="stroke-primary/40" transform="rotate(-15 500 250)">
                    <animateTransform attributeName="transform" type="rotate" from="-15 500 250" to="345 500 250" dur="60s" repeatCount="indefinite" additive="sum"/>
                  </ellipse>
                  {/* LEO orbit path 2 */}
                  <ellipse cx="500" cy="250" rx="400" ry="120" className="stroke-chart-2/40" transform="rotate(25 500 250)">
                    <animateTransform attributeName="transform" type="rotate" from="25 500 250" to="385 500 250" dur="90s" repeatCount="indefinite" additive="sum"/>
                  </ellipse>
                  {/* MEO orbit path */}
                  <ellipse cx="500" cy="250" rx="380" ry="150" className="stroke-chart-3/40" transform="rotate(-5 500 250)">
                    <animateTransform attributeName="transform" type="rotate" from="-5 500 250" to="355 500 250" dur="120s" repeatCount="indefinite" additive="sum"/>
                  </ellipse>
                  {/* GEO orbit (geostationary - appears as line) */}
                  <line x1="50" y1="200" x2="950" y2="200" className="stroke-chart-4/30" strokeDasharray="8 4" />
                </g>
              </svg>

              {/* Satellite markers */}
              {satellites.map((sat) => {
                const pos = latLngToPosition(sat.lat, sat.lng)
                const isSelected = selectedSatellite?.id === sat.id
                return (
                  <button
                    key={sat.id}
                    onClick={() => setSelectedSatellite(sat)}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
                    style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                  >
                    {/* Pulse ring */}
                    <span className={`absolute inset-0 rounded-full animate-ping ${
                      sat.status === "active" ? "bg-primary/40" :
                      sat.status === "alert" ? "bg-chart-5/40" : "bg-chart-4/40"
                    }`} style={{ animationDuration: "2s" }} />
                    {/* Satellite dot */}
                    <span className={`relative block w-3 h-3 rounded-full border-2 transition-all ${
                      isSelected ? "scale-150" : "scale-100"
                    } ${
                      sat.status === "active" ? "bg-primary border-primary/50" :
                      sat.status === "alert" ? "bg-chart-5 border-chart-5/50" : "bg-chart-4 border-chart-4/50"
                    }`} />
                    {/* Tooltip */}
                    <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 text-xs bg-popover border border-border rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none text-foreground">
                      {sat.name}
                    </span>
                  </button>
                )
              })}

              {/* Legend */}
              <div className="absolute bottom-4 left-4 flex flex-wrap items-center gap-4 px-3 py-2 rounded-lg bg-background/80 backdrop-blur-sm border border-border">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                  <span className="text-xs text-muted-foreground">Active</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-chart-5" />
                  <span className="text-xs text-muted-foreground">Alert</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-chart-4" />
                  <span className="text-xs text-muted-foreground">Maintenance</span>
                </div>
              </div>

              {/* Orbit legend */}
              <div className="absolute bottom-4 right-4 flex flex-col gap-1 px-3 py-2 rounded-lg bg-background/80 backdrop-blur-sm border border-border">
                <span className="text-xs text-muted-foreground font-medium mb-1">Orbital Paths</span>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-0.5 bg-primary/60" />
                  <span className="text-xs text-muted-foreground">LEO</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-0.5 bg-chart-3/60" />
                  <span className="text-xs text-muted-foreground">MEO</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-0.5 bg-chart-4/60" />
                  <span className="text-xs text-muted-foreground">GEO</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* GPS Coordinates Sidebar */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-foreground flex items-center gap-2">
              <Satellite className="w-5 h-5 text-primary" />
              GPS Coordinates
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Selected satellite info */}
            {selectedSatellite && (
              <div className="p-4 rounded-lg bg-secondary/30 border border-border space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-foreground">{selectedSatellite.name}</span>
                  <span className={`px-2 py-0.5 text-xs rounded-full ${
                    selectedSatellite.status === "active" ? "bg-primary/10 text-primary" :
                    selectedSatellite.status === "alert" ? "bg-chart-5/10 text-chart-5" : "bg-chart-4/10 text-chart-4"
                  }`}>
                    {selectedSatellite.status}
                  </span>
                </div>
                <div className="text-xs text-muted-foreground">{selectedSatellite.id}</div>
                
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div>
                    <span className="text-xs text-muted-foreground block">Latitude</span>
                    <span className="font-mono text-sm text-foreground">
                      {selectedSatellite.lat.toFixed(4)}°
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground block">Longitude</span>
                    <span className="font-mono text-sm text-foreground">
                      {selectedSatellite.lng.toFixed(4)}°
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground block">Altitude</span>
                    <span className="font-mono text-sm text-foreground">
                      {selectedSatellite.altitude.toLocaleString()} km
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground block">Velocity</span>
                    <span className="font-mono text-sm text-foreground">
                      {selectedSatellite.velocity} km/s
                    </span>
                  </div>
                </div>

                <div className="pt-2 border-t border-border">
                  <span className="text-xs text-muted-foreground block mb-1">Orbit Type</span>
                  <span className="px-2 py-1 text-xs rounded bg-primary/10 text-primary font-medium">
                    {selectedSatellite.orbit === "LEO" ? "Low Earth Orbit" :
                     selectedSatellite.orbit === "MEO" ? "Medium Earth Orbit" : "Geostationary"}
                  </span>
                </div>
              </div>
            )}

            {/* Satellite list */}
            <div className="space-y-2">
              <span className="text-sm font-medium text-foreground">All Satellites</span>
              <div className="space-y-1 max-h-64 overflow-y-auto">
                {satellites.map((sat) => (
                  <button
                    key={sat.id}
                    onClick={() => setSelectedSatellite(sat)}
                    className={`w-full flex items-center justify-between p-2 rounded-lg text-left transition-colors ${
                      selectedSatellite?.id === sat.id 
                        ? "bg-primary/10 border border-primary/30" 
                        : "hover:bg-secondary/50"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${
                        sat.status === "active" ? "bg-primary" :
                        sat.status === "alert" ? "bg-chart-5" : "bg-chart-4"
                      }`} />
                      <span className="text-sm text-foreground">{sat.id}</span>
                    </div>
                    <span className="text-xs text-muted-foreground font-mono">
                      {sat.lat > 0 ? "+" : ""}{sat.lat.toFixed(1)}°
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-border">
              <div className="text-center p-2 rounded-lg bg-primary/5">
                <span className="block text-lg font-bold text-primary">
                  {satellites.filter(s => s.status === "active").length}
                </span>
                <span className="text-xs text-muted-foreground">Active</span>
              </div>
              <div className="text-center p-2 rounded-lg bg-chart-5/5">
                <span className="block text-lg font-bold text-chart-5">
                  {satellites.filter(s => s.status === "alert").length}
                </span>
                <span className="text-xs text-muted-foreground">Alert</span>
              </div>
              <div className="text-center p-2 rounded-lg bg-chart-4/5">
                <span className="block text-lg font-bold text-chart-4">
                  {satellites.filter(s => s.status === "maintenance").length}
                </span>
                <span className="text-xs text-muted-foreground">Maint.</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// Generate oscilloscope-like waveform data
function generateWaveformData() {
  const data = []
  for (let i = 0; i < 100; i++) {
    // Create a jagged waveform with multiple frequencies
    const primary = Math.sin(i * 0.15) * 40
    const secondary = Math.sin(i * 0.4) * 15
    const noise = (Math.random() - 0.5) * 20
    const spike = Math.random() > 0.95 ? (Math.random() - 0.5) * 60 : 0
    data.push({
      x: i,
      signal: primary + secondary + noise + spike,
    })
  }
  return data
}

// Circular progress gauge component
function CircularGauge({ 
  value, 
  label, 
  color, 
  glowColor 
}: { 
  value: number
  label: string
  color: string
  glowColor: string
}) {
  const radius = 45
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (value / 100) * circumference

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-32 h-32">
        {/* Glow effect */}
        <div 
          className="absolute inset-0 rounded-full blur-xl opacity-30"
          style={{ backgroundColor: glowColor }}
        />
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-secondary"
          />
          {/* Progress circle */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000 ease-out"
            style={{
              filter: `drop-shadow(0 0 8px ${glowColor})`,
            }}
          />
        </svg>
        {/* Center value */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span 
            className="text-2xl font-bold"
            style={{ color, textShadow: `0 0 10px ${glowColor}` }}
          >
            {value}%
          </span>
        </div>
      </div>
      <span className="mt-2 text-sm font-medium text-muted-foreground">{label}</span>
    </div>
  )
}

function Analytics() {
  const [waveformData, setWaveformData] = useState(generateWaveformData())
  const [isScanning, setIsScanning] = useState(true)

  // Update waveform data periodically for real-time effect
  useState(() => {
    const interval = setInterval(() => {
      setWaveformData(generateWaveformData())
    }, 100)
    return () => clearInterval(interval)
  })

  const threatClassifications = [
    { 
      label: "Jamming Probability", 
      value: 2, 
      status: "safe",
      icon: ShieldX,
    },
    { 
      label: "Spoofing Probability", 
      value: 1, 
      status: "safe",
      icon: ShieldAlert,
    },
    { 
      label: "Normal Operation", 
      value: 97, 
      status: "normal",
      icon: ShieldCheck,
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Signal Analysis</h1>
          <p className="text-muted-foreground">Real-time signal monitoring and threat classification</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary/10 border border-primary/30">
            <Radio className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-sm font-medium text-primary">Live Feed</span>
          </div>
        </div>
      </div>

      {/* Top Row - Circular Gauges */}
      <div className="grid sm:grid-cols-3 gap-6">
        <Card className="bg-card border-border">
          <CardContent className="p-6 flex justify-center">
            <CircularGauge 
              value={92} 
              label="Signal Quality" 
              color="#22d3ee" 
              glowColor="#22d3ee"
            />
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6 flex justify-center">
            <CircularGauge 
              value={12} 
              label="Noise Level (SNR)" 
              color="#facc15" 
              glowColor="#facc15"
            />
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6 flex justify-center">
            <CircularGauge 
              value={5} 
              label="Interference Level" 
              color="#3b82f6" 
              glowColor="#3b82f6"
            />
          </CardContent>
        </Card>
      </div>

      {/* Middle Section - Waveform Chart and AI Classification */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Oscilloscope Waveform Chart */}
        <Card className="lg:col-span-2 bg-card border-border overflow-hidden">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-foreground flex items-center gap-2">
                <Waves className="w-5 h-5 text-primary" />
                Signal Waveform
              </CardTitle>
              {isScanning && (
                <div className="flex items-center gap-2">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                  </span>
                  <span className="text-sm text-primary font-medium">Scanning...</span>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div 
              className="relative h-64 bg-background"
              style={{
                backgroundImage: `
                  linear-gradient(to right, rgba(34, 211, 238, 0.05) 1px, transparent 1px),
                  linear-gradient(to bottom, rgba(34, 211, 238, 0.05) 1px, transparent 1px)
                `,
                backgroundSize: "20px 20px"
              }}
            >
              {/* Scan line animation */}
              <div 
                className="absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary to-transparent opacity-60 z-10"
                style={{
                  animation: "scanline 2s linear infinite",
                }}
              />
              <style jsx>{`
                @keyframes scanline {
                  0% { left: 0; }
                  100% { left: 100%; }
                }
              `}</style>
              
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={waveformData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                  <XAxis 
                    dataKey="x" 
                    hide 
                  />
                  <YAxis 
                    domain={[-80, 80]} 
                    hide 
                  />
                  <ReferenceLine y={0} stroke="rgba(34, 211, 238, 0.2)" strokeDasharray="3 3" />
                  <Line
                    type="linear"
                    dataKey="signal"
                    stroke="#22d3ee"
                    strokeWidth={2}
                    dot={false}
                    isAnimationActive={false}
                    style={{
                      filter: "drop-shadow(0 0 6px #22d3ee)",
                    }}
                  />
                </LineChart>
              </ResponsiveContainer>

              {/* Corner decorations */}
              <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-primary/40" />
              <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-primary/40" />
              <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-primary/40" />
              <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-primary/40" />

              {/* Frequency label */}
              <div className="absolute bottom-4 left-4 px-2 py-1 rounded bg-background/80 border border-border">
                <span className="text-xs font-mono text-muted-foreground">FREQ: 12.45 GHz</span>
              </div>
              <div className="absolute bottom-4 right-4 px-2 py-1 rounded bg-background/80 border border-border">
                <span className="text-xs font-mono text-muted-foreground">AMP: 42.3 dBm</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* AI Classification Panel */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" />
              AI Classification
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            {threatClassifications.map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <item.icon className={`w-4 h-4 ${
                      item.status === "safe" ? "text-primary" :
                      item.status === "warning" ? "text-chart-4" : "text-primary"
                    }`} />
                    <span className="text-sm text-foreground">{item.label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-bold ${
                      item.status === "safe" ? "text-primary" :
                      item.status === "warning" ? "text-chart-4" : "text-primary"
                    }`}>
                      {item.value}%
                    </span>
                    {item.status === "safe" && (
                      <span className="px-1.5 py-0.5 text-xs rounded bg-primary/10 text-primary">
                        Safe
                      </span>
                    )}
                  </div>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      item.status === "safe" ? "bg-primary" :
                      item.status === "warning" ? "bg-chart-4" : "bg-primary"
                    }`}
                    style={{ 
                      width: `${item.value}%`,
                      boxShadow: item.status === "safe" 
                        ? "0 0 10px rgba(34, 211, 238, 0.5)" 
                        : item.status === "warning"
                        ? "0 0 10px rgba(250, 204, 21, 0.5)"
                        : "0 0 10px rgba(34, 211, 238, 0.5)"
                    }}
                  />
                </div>
              </div>
            ))}

            {/* Status summary */}
            <div className="mt-6 p-4 rounded-lg bg-primary/5 border border-primary/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">System Status</p>
                  <p className="text-xs text-primary">All signals nominal</p>
                </div>
              </div>
            </div>

            {/* Real-time metrics */}
            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-border">
              <div className="text-center p-3 rounded-lg bg-secondary/30">
                <span className="block text-lg font-bold text-foreground font-mono">847</span>
                <span className="text-xs text-muted-foreground">Packets/sec</span>
              </div>
              <div className="text-center p-3 rounded-lg bg-secondary/30">
                <span className="block text-lg font-bold text-foreground font-mono">12ms</span>
                <span className="text-xs text-muted-foreground">Latency</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

interface SecurityEvent {
  id: string
  timestamp: string
  eventType: "Jamming" | "Spoofing" | "No Threat"
  confidence: number
  frequency: string
  satelliteId: string
  location: string
}

const securityEvents: SecurityEvent[] = [
  { id: "EVT-001", timestamp: "2026-04-19 02:30", eventType: "No Threat", confidence: 99.8, frequency: "1575.42 MHz", satelliteId: "SAT-001", location: "North Atlantic" },
  { id: "EVT-002", timestamp: "2026-04-19 02:15", eventType: "Jamming", confidence: 87.3, frequency: "1227.60 MHz", satelliteId: "SAT-023", location: "Eastern Europe" },
  { id: "EVT-003", timestamp: "2026-04-19 01:58", eventType: "No Threat", confidence: 98.2, frequency: "1575.42 MHz", satelliteId: "SAT-012", location: "Pacific Ocean" },
  { id: "EVT-004", timestamp: "2026-04-19 01:42", eventType: "Spoofing", confidence: 72.1, frequency: "1176.45 MHz", satelliteId: "SAT-034", location: "Middle East" },
  { id: "EVT-005", timestamp: "2026-04-19 01:30", eventType: "No Threat", confidence: 99.1, frequency: "1575.42 MHz", satelliteId: "SAT-045", location: "Southeast Asia" },
  { id: "EVT-006", timestamp: "2026-04-19 01:15", eventType: "Jamming", confidence: 91.5, frequency: "1227.60 MHz", satelliteId: "SAT-047", location: "South America" },
  { id: "EVT-007", timestamp: "2026-04-19 00:58", eventType: "No Threat", confidence: 97.4, frequency: "1575.42 MHz", satelliteId: "SAT-058", location: "Northern Europe" },
  { id: "EVT-008", timestamp: "2026-04-19 00:45", eventType: "No Threat", confidence: 99.9, frequency: "1176.45 MHz", satelliteId: "SAT-067", location: "Indian Ocean" },
  { id: "EVT-009", timestamp: "2026-04-18 23:30", eventType: "Spoofing", confidence: 65.8, frequency: "1227.60 MHz", satelliteId: "SAT-001", location: "Central Africa" },
  { id: "EVT-010", timestamp: "2026-04-18 23:15", eventType: "No Threat", confidence: 98.7, frequency: "1575.42 MHz", satelliteId: "SAT-012", location: "North America" },
]

function HistoryView() {
  const [searchQuery, setSearchQuery] = useState("")
  const [dateFrom, setDateFrom] = useState("2026-04-18")
  const [dateTo, setDateTo] = useState("2026-04-19")

  const filteredEvents = securityEvents.filter(event => 
    event.eventType.toLowerCase().includes(searchQuery.toLowerCase()) ||
    event.satelliteId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    event.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    event.id.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleDownloadCSV = () => {
    const headers = ["ID", "Timestamp", "Event Type", "Confidence", "Frequency", "Satellite ID", "Location"]
    const rows = filteredEvents.map(e => [e.id, e.timestamp, e.eventType, `${e.confidence}%`, e.frequency, e.satelliteId, e.location])
    const csvContent = [headers.join(","), ...rows.map(r => r.join(","))].join("\n")
    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `security-events-${dateFrom}-to-${dateTo}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const getEventBadge = (eventType: SecurityEvent["eventType"]) => {
    switch (eventType) {
      case "Jamming":
        return (
          <Badge className="bg-red-500/20 text-red-400 border-red-500/30 hover:bg-red-500/30">
            <AlertTriangle className="w-3 h-3 mr-1" />
            Jamming
          </Badge>
        )
      case "Spoofing":
        return (
          <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30 hover:bg-orange-500/30">
            <ShieldAlert className="w-3 h-3 mr-1" />
            Spoofing
          </Badge>
        )
      case "No Threat":
        return (
          <Badge className="bg-primary/20 text-primary border-primary/30 hover:bg-primary/30">
            <CheckCircle className="w-3 h-3 mr-1" />
            No Threat
          </Badge>
        )
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">History &amp; Reports</h1>
          <p className="text-muted-foreground">View and analyze past security events</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary/50 border border-border">
            <FileText className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-foreground font-medium">{filteredEvents.length} Events</span>
          </div>
        </div>
      </div>

      {/* Top Bar - Search, Date Range, Download */}
      <Card className="bg-card/50 backdrop-blur-sm border-border/50">
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by event, satellite, location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-background border-border focus:border-primary"
              />
            </div>

            {/* Date Range and Download */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <Input
                  type="date"
                  value={dateFrom}
                  onChange={(e) => setDateFrom(e.target.value)}
                  className="w-36 bg-background border-border text-sm"
                />
                <span className="text-muted-foreground">to</span>
                <Input
                  type="date"
                  value={dateTo}
                  onChange={(e) => setDateTo(e.target.value)}
                  className="w-36 bg-background border-border text-sm"
                />
              </div>
              <Button 
                onClick={handleDownloadCSV}
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <Download className="w-4 h-4 mr-2" />
                Download CSV
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Data Table with Glassmorphism */}
      <Card className="bg-card/30 backdrop-blur-md border-border/50 overflow-hidden">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border/50 hover:bg-transparent">
                  <TableHead className="text-muted-foreground font-semibold">Timestamp</TableHead>
                  <TableHead className="text-muted-foreground font-semibold">Event Type</TableHead>
                  <TableHead className="text-muted-foreground font-semibold">Confidence</TableHead>
                  <TableHead className="text-muted-foreground font-semibold">Frequency</TableHead>
                  <TableHead className="text-muted-foreground font-semibold">Satellite</TableHead>
                  <TableHead className="text-muted-foreground font-semibold">Location</TableHead>
                  <TableHead className="text-muted-foreground font-semibold text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEvents.map((event) => (
                  <TableRow 
                    key={event.id}
                    className="border-border/30 transition-all duration-200 hover:bg-primary/5 hover:shadow-[inset_0_0_30px_rgba(34,211,238,0.05)] cursor-pointer group"
                  >
                    <TableCell className="font-mono text-sm text-foreground">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        {event.timestamp}
                      </div>
                    </TableCell>
                    <TableCell>
                      {getEventBadge(event.eventType)}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-secondary rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all ${
                              event.confidence >= 95 ? "bg-primary" :
                              event.confidence >= 80 ? "bg-chart-4" : "bg-orange-500"
                            }`}
                            style={{ width: `${event.confidence}%` }}
                          />
                        </div>
                        <span className={`text-sm font-medium ${
                          event.confidence >= 95 ? "text-primary" :
                          event.confidence >= 80 ? "text-chart-4" : "text-orange-500"
                        }`}>
                          {event.confidence}%
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="font-mono text-sm text-foreground">
                      {event.frequency}
                    </TableCell>
                    <TableCell>
                      <span className="px-2 py-1 text-xs rounded bg-secondary/50 text-foreground font-mono">
                        {event.satelliteId}
                      </span>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {event.location}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button 
                        size="sm" 
                        variant="ghost" 
                        className="text-primary hover:text-primary hover:bg-primary/10 opacity-70 group-hover:opacity-100 transition-opacity"
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        View Details
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Table Footer */}
          <div className="flex items-center justify-between p-4 border-t border-border/30 bg-background/30">
            <p className="text-sm text-muted-foreground">
              Showing <span className="font-medium text-foreground">{filteredEvents.length}</span> of <span className="font-medium text-foreground">{securityEvents.length}</span> events
            </p>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="outline" className="border-border text-muted-foreground hover:text-foreground" disabled>
                Previous
              </Button>
              <Button size="sm" variant="outline" className="border-border text-muted-foreground hover:text-foreground">
                Next
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid sm:grid-cols-3 gap-4">
        <Card className="bg-card/30 backdrop-blur-sm border-border/50">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-red-500/10 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">
                {securityEvents.filter(e => e.eventType === "Jamming").length}
              </p>
              <p className="text-sm text-muted-foreground">Jamming Events</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card/30 backdrop-blur-sm border-border/50">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-orange-500/10 flex items-center justify-center">
              <ShieldAlert className="w-6 h-6 text-orange-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">
                {securityEvents.filter(e => e.eventType === "Spoofing").length}
              </p>
              <p className="text-sm text-muted-foreground">Spoofing Events</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card/30 backdrop-blur-sm border-border/50">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">
                {securityEvents.filter(e => e.eventType === "No Threat").length}
              </p>
              <p className="text-sm text-muted-foreground">Clear Scans</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function SettingsView() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground">Manage your security preferences</p>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Notifications</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { label: "Security alerts", enabled: true },
              { label: "System updates", enabled: true },
              { label: "Weekly reports", enabled: false },
              { label: "Threat intelligence", enabled: true },
            ].map((setting, i) => (
              <div key={i} className="flex items-center justify-between">
                <span className="text-sm text-foreground">{setting.label}</span>
                <div
                  className={`w-10 h-6 rounded-full p-1 cursor-pointer transition-colors ${
                    setting.enabled ? "bg-primary" : "bg-secondary"
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full bg-white transition-transform ${
                      setting.enabled ? "translate-x-4" : "translate-x-0"
                    }`}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Security</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start border-border text-foreground">
              Change Password
            </Button>
            <Button variant="outline" className="w-full justify-start border-border text-foreground">
              Two-Factor Authentication
            </Button>
            <Button variant="outline" className="w-full justify-start border-border text-foreground">
              API Keys
            </Button>
            <Button variant="outline" className="w-full justify-start border-border text-foreground">
              Session Management
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
