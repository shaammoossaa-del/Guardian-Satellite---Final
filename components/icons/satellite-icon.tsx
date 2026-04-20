interface SatelliteIconProps {
  className?: string
}

export function SatelliteIcon({ className }: SatelliteIconProps) {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Outer glow ring */}
      <circle
        cx="200"
        cy="200"
        r="180"
        stroke="url(#glowGradient)"
        strokeWidth="1"
        strokeDasharray="8 8"
        opacity="0.4"
        className="animate-spin"
        style={{ animationDuration: "60s" }}
      />
      
      {/* Inner orbit ring */}
      <circle
        cx="200"
        cy="200"
        r="140"
        stroke="url(#orbitGradient)"
        strokeWidth="2"
        opacity="0.3"
      />

      {/* Satellite body - main */}
      <g transform="translate(160, 160)">
        {/* Main body */}
        <rect
          x="20"
          y="20"
          width="40"
          height="40"
          rx="4"
          fill="url(#bodyGradient)"
          stroke="#22c55e"
          strokeWidth="1.5"
        />
        
        {/* Solar panel left */}
        <rect
          x="-50"
          y="25"
          width="65"
          height="30"
          rx="2"
          fill="url(#panelGradient)"
          stroke="#22c55e"
          strokeWidth="1"
          className="origin-right"
        />
        <line x1="-45" y1="25" x2="-45" y2="55" stroke="#22c55e" strokeWidth="0.5" opacity="0.5" />
        <line x1="-30" y1="25" x2="-30" y2="55" stroke="#22c55e" strokeWidth="0.5" opacity="0.5" />
        <line x1="-15" y1="25" x2="-15" y2="55" stroke="#22c55e" strokeWidth="0.5" opacity="0.5" />
        <line x1="0" y1="25" x2="0" y2="55" stroke="#22c55e" strokeWidth="0.5" opacity="0.5" />
        
        {/* Solar panel right */}
        <rect
          x="65"
          y="25"
          width="65"
          height="30"
          rx="2"
          fill="url(#panelGradient)"
          stroke="#22c55e"
          strokeWidth="1"
        />
        <line x1="80" y1="25" x2="80" y2="55" stroke="#22c55e" strokeWidth="0.5" opacity="0.5" />
        <line x1="95" y1="25" x2="95" y2="55" stroke="#22c55e" strokeWidth="0.5" opacity="0.5" />
        <line x1="110" y1="25" x2="110" y2="55" stroke="#22c55e" strokeWidth="0.5" opacity="0.5" />
        <line x1="125" y1="25" x2="125" y2="55" stroke="#22c55e" strokeWidth="0.5" opacity="0.5" />
        
        {/* Antenna */}
        <line
          x1="40"
          y1="20"
          x2="40"
          y2="-15"
          stroke="#22c55e"
          strokeWidth="2"
        />
        <circle
          cx="40"
          cy="-20"
          r="5"
          fill="#22c55e"
          className="animate-pulse"
        />
        
        {/* Communication dish */}
        <path
          d="M25 65 Q40 85 55 65"
          fill="none"
          stroke="#22c55e"
          strokeWidth="2"
        />
        <line x1="40" y1="60" x2="40" y2="75" stroke="#22c55e" strokeWidth="1.5" />
      </g>

      {/* Signal waves */}
      <g opacity="0.6">
        <circle
          cx="200"
          cy="200"
          r="50"
          stroke="#22c55e"
          strokeWidth="1"
          fill="none"
          opacity="0.3"
          className="animate-ping"
          style={{ animationDuration: "3s" }}
        />
        <circle
          cx="200"
          cy="200"
          r="70"
          stroke="#22c55e"
          strokeWidth="0.5"
          fill="none"
          opacity="0.2"
          className="animate-ping"
          style={{ animationDuration: "4s", animationDelay: "0.5s" }}
        />
        <circle
          cx="200"
          cy="200"
          r="90"
          stroke="#22c55e"
          strokeWidth="0.5"
          fill="none"
          opacity="0.1"
          className="animate-ping"
          style={{ animationDuration: "5s", animationDelay: "1s" }}
        />
      </g>

      {/* Data points around orbit */}
      <g className="animate-spin" style={{ transformOrigin: "200px 200px", animationDuration: "30s" }}>
        <circle cx="200" cy="60" r="4" fill="#22c55e" opacity="0.8" />
        <circle cx="340" cy="200" r="3" fill="#22c55e" opacity="0.6" />
        <circle cx="200" cy="340" r="4" fill="#22c55e" opacity="0.8" />
        <circle cx="60" cy="200" r="3" fill="#22c55e" opacity="0.6" />
      </g>

      {/* Shield overlay */}
      <path
        d="M200 80 L280 120 L280 220 Q280 280 200 320 Q120 280 120 220 L120 120 Z"
        fill="none"
        stroke="url(#shieldGradient)"
        strokeWidth="2"
        opacity="0.3"
      />

      {/* Gradients */}
      <defs>
        <linearGradient id="glowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22c55e" stopOpacity="0.5" />
          <stop offset="50%" stopColor="#10b981" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#22c55e" stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id="orbitGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22c55e" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#10b981" stopOpacity="0.2" />
        </linearGradient>
        <linearGradient id="bodyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id="panelGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="50%" stopColor="#1e3a5f" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id="shieldGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#22c55e" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#22c55e" stopOpacity="0.1" />
        </linearGradient>
      </defs>
    </svg>
  )
}
