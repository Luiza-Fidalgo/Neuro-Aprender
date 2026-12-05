import React from 'react'

export function LogoCerebro({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" stroke="currentColor"
      strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M32 17c0-8-13-10-17-3-9-1-13 9-8 15-6 5-4 14 3 17-2 8 8 13 14 9 4 5 8 3 8-3V17Z"/>
      <path d="M32 17c0-8 13-10 17-3 9-1 13 9 8 15 6 5 4 14-3 17 2 8-8 13-14 9-4 5-8 3-8-3V17Z"/>
      <path d="M18 17c5 1 7 4 7 9M13 31c6-3 12 0 12 6M13 44c5-5 12-3 13 2M24 54V41M46 17c-5 1-7 4-7 9M51 31c-6-3-12 0-12 6M51 44c-5-5-12-3-13 2M40 54V41M32 17v37"/>
      <path d="M22 30l-4 4M42 30l4 4"/>
    </svg>
  )
}

export function IconeMenu({ pagina }) {
  const comum={stroke:'currentColor',fill:'none',strokeWidth:2.2,strokeLinecap:'round',strokeLinejoin:'round'}
  const icones={
    'Início': <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z"/><path d="M9 21v-8h6v8"/></>,
    'Atividades': <path d="M8 3h3v4a2 2 0 1 0 4 0V3h3a3 3 0 0 1 3 3v4h-4a2 2 0 1 0 0 4h4v4a3 3 0 0 1-3 3h-4v-3a2 2 0 1 0-4 0v3H6a3 3 0 0 1-3-3v-4h3a2 2 0 1 0 0-4H3V6a3 3 0 0 1 3-3h2Z"/>,
    'Rotinas visuais': <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18m-14 5 3 3 6-6"/></>,
    'Comunicação visual': <><path d="M20 10c0 5-5 9-11 9H4l2-4a7 7 0 0 1-3-5c0-5 4-8 9-8s8 3 8 8Z"/><path d="M9 10h6m-3-3v6"/></>,
    'Perfis': <><circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/></>,
    'Acompanhamento': <><rect x="4" y="13" width="4" height="8" rx="1"/><rect x="10" y="8" width="4" height="13" rx="1"/><rect x="16" y="3" width="4" height="18" rx="1"/></>
  }
  return <svg viewBox="0 0 24 24" width="23" height="23" aria-hidden="true" {...comum}>{icones[pagina] || icones['Atividades']}</svg>
}

export function IlustracaoBoasVindas() {
  return (
    <svg className="hero-ilustracao" viewBox="0 0 430 355" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="blusa-neuro" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9B5DFF"/><stop offset="100%" stopColor="#5B22CB"/>
        </linearGradient>
        <linearGradient id="peca-neuro" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffdd72"/><stop offset="100%" stopColor="#FFB31B"/>
        </linearGradient>
      </defs>
      <ellipse cx="215" cy="316" rx="164" ry="25" fill="#E1C8FF" opacity=".65"/>
      <circle cx="222" cy="168" r="135" fill="#EAD8FF"/>
      <circle cx="313" cy="116" r="67" fill="#DBCAFF" opacity=".75"/>
      <path d="M46 229c7-15 22-16 31-8 8 7 5 18 15 20 10 2 17-5 23 5 7 14-6 23-15 25 5 9 0 23-13 26-15 4-23-9-22-19-13 2-24-9-19-22 3-8 10-12 0-27Z" fill="#2EA8FF" stroke="#1688CD" strokeWidth="4"/>
      <path d="M326 251c6-14 24-12 31-2 7-11 25-10 30 4 4 13-4 21-14 22 4 11-6 24-19 23-13 0-20-9-18-21-14 0-16-14-10-26Z" fill="url(#peca-neuro)" stroke="#E8A111" strokeWidth="4"/>
      <path d="M145 145C112 67 153 28 207 28c59 0 96 42 78 121l-5 83H135Z" fill="#49302B"/>
      <path d="M166 224c-39 5-63 33-70 81h218c-7-48-30-76-66-81Z" fill="url(#blusa-neuro)"/>
      <path d="M151 254c-26 5-49-12-64-37l-14-24c-5-9-16-6-17 3-2 12 10 35 19 49 18 29 42 42 68 40Z" fill="#B87950" stroke="#945735" strokeWidth="2.5"/>
      <path d="M265 254c24-6 39-25 47-49l7-23c3-10 15-9 17 1 3 12-3 34-11 51-12 28-32 46-57 51Z" fill="#B87950" stroke="#945735" strokeWidth="2.5"/>
      <path d="M153 235q-25 8-31 42l34 12 22-44M257 235q25 8 31 42l-34 12-22-44" fill="#8143E5"/>
      <rect x="186" y="202" width="42" height="45" rx="18" fill="#A96742"/>
      <ellipse cx="138" cy="145" rx="13" ry="18" fill="#B87950"/>
      <ellipse cx="276" cy="145" rx="13" ry="18" fill="#B87950"/>
      <path d="M141 112q0-65 66-65t66 65v43c0 39-30 66-66 66s-66-27-66-66Z" fill="#BF8056"/>
      <path d="M137 133C119 76 151 38 205 38c49 0 82 31 74 92-19-10-35-32-40-51-25 26-62 39-102 42Z" fill="#49302B"/>
      <path d="M153 78q20-27 49-28m15 1q30 4 45 30" fill="none" stroke="#704A39" strokeWidth="5" strokeLinecap="round"/>
      <path d="M161 132q10-6 20-1m52 0q10-5 20 1" fill="none" stroke="#59372B" strokeWidth="3" strokeLinecap="round"/>
      <ellipse cx="172" cy="147" rx="8" ry="11" fill="#35241F"/><ellipse cx="242" cy="147" rx="8" ry="11" fill="#35241F"/>
      <circle cx="174" cy="143" r="2.8" fill="white"/><circle cx="244" cy="143" r="2.8" fill="white"/>
      <ellipse cx="157" cy="170" rx="11" ry="6" fill="#D78579" opacity=".65"/><ellipse cx="257" cy="170" rx="11" ry="6" fill="#D78579" opacity=".65"/>
      <path d="M207 151q-5 12 2 13" fill="none" stroke="#995C3D" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M190 181q17 8 34 0-17 24-34 0Z" fill="#743E35"/>
      <path d="M194 183q13 4 26 0l-3 5h-20Z" fill="#FFF8F0"/>
      <path d="M184 230q23 27 46 0" fill="none" stroke="#B58AFF" strokeWidth="4" strokeLinecap="round"/>
      <path d="M207 284c-8-7-23-16-23-27 0-13 17-17 23-5 6-12 23-8 23 5 0 11-15 20-23 27Z" fill="#FDF8FF"/>
      <path d="m94 67 11-17m6 29 19-5M309 62l8-20m7 31 17-12" fill="none" stroke="#FFBF24" strokeWidth="8" strokeLinecap="round"/>
      <circle cx="66" cy="121" r="8" fill="#F472B6"/><circle cx="360" cy="153" r="9" fill="#60CF9E"/>
      <path d="m354 195 6-13 6 13 14 5-14 5-6 12-6-12-13-5Z" fill="#FFBF24"/>
    </svg>
  )
}
