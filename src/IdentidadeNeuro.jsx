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
      <path d="M166 224c-38 6-62 28-70 81h218c-6-51-27-74-66-83Z" fill="url(#blusa-neuro)" stroke="#5320AA" strokeWidth="5"/>
      <path d="M164 245c-35 8-65-13-88-47-13-20-28-21-36-10-10 13-1 23 9 35 30 45 65 64 111 65Z" fill="#FFC4A1" stroke="#AE6E57" strokeWidth="4"/>
      <path d="M279 253c35-21 45-44 47-69 1-14 15-20 24-12 18 17 3 58-30 93l-35 24Z" fill="#FFC4A1" stroke="#AE6E57" strokeWidth="4"/>
      <path d="M149 242c-17 9-15 30-5 41l31 9 16-48Z" fill="#7A38E9"/>
      <path d="M255 238c19 8 24 31 17 45l-34 10-13-46Z" fill="#7A38E9"/>
      <path d="M185 216h45v40h-45Z" fill="#F6AB8A"/>
      <ellipse cx="206" cy="139" rx="79" ry="92" fill="#FFC4A1" stroke="#A8664A" strokeWidth="4"/>
      <path d="M126 140c-4-47 13-97 54-107 8-27 35-27 48-13 9-10 35-7 41 12 36-9 42 31 23 46-2 23-12 37-24 44-2-21-12-25-23-30-19 18-45 18-56 5-17 21-40 19-49 29-4 8-6 16-14 14Z" fill="#6F3825" stroke="#4B271B" strokeWidth="5"/>
      <path d="M158 71c3-22 19-36 36-35m21-2c21 5 36 19 39 36" fill="none" stroke="#946047" strokeWidth="5" strokeLinecap="round"/>
      <path d="M166 147q10-10 22 0M221 147q10-10 22 0" fill="none" stroke="#532C23" strokeWidth="5" strokeLinecap="round"/>
      <circle cx="159" cy="170" r="12" fill="#F79D92" opacity=".65"/><circle cx="252" cy="170" r="12" fill="#F79D92" opacity=".65"/>
      <path d="M179 182q27 31 52 0" fill="none" stroke="#833C35" strokeWidth="5" strokeLinecap="round"/>
      <path d="M191 201q14 9 28 0" fill="none" stroke="#D97B73" strokeWidth="3" strokeLinecap="round"/>
      <path d="M201 253c-14-9-21-1-21 8 0 6 5 8 10 7-6 10 2 21 12 17 4 13 21 14 24 0 14 4 22-12 13-21 11-6 5-22-8-21-4-11-20-11-23-2Z" fill="#FDF8FF" stroke="#6532C5" strokeWidth="4"/>
      <path d="m94 67 11-17m6 29 19-5M309 62l8-20m7 31 17-12" fill="none" stroke="#FFBF24" strokeWidth="8" strokeLinecap="round"/>
      <circle cx="66" cy="121" r="8" fill="#F472B6"/><circle cx="360" cy="153" r="9" fill="#60CF9E"/>
      <path d="m354 195 6-13 6 13 14 5-14 5-6 12-6-12-13-5Z" fill="#FFBF24"/>
    </svg>
  )
}
