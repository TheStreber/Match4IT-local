# Match4IT Team Hub

Moderne, responsive Landingpage für das Match4IT-Team — gebaut mit **Vite + TypeScript + Tailwind v4**.

## Stack

- **Vite** — Dev-Server mit Hot-Reload, Production-Build
- **TypeScript** — typsichere Datenmodelle (`TeamMember`)
- **Tailwind CSS v4** — Utility-Klassen + CSS-first Theme (Brand-Tokens via `@theme`)

## Struktur

```
Match4IT-Team-Hub/
├── index.html                  # Markup mit Header und leerer Team-Gallery
├── src/
│   ├── main.ts                 # Bootstrap: rendert Gallery aus team-Daten
│   ├── data/team.ts            # Typisiertes Team-Array
│   └── styles/global.css       # Tailwind + Brand-Tokens + Component-Klassen
├── vite.config.ts
├── tsconfig.json
├── package.json
└── .gitignore
```

## Setup & Start

```bash
npm install        # Dependencies einmalig holen
npm run dev        # Dev-Server (Hot-Reload) → http://localhost:5173
npm run build      # Production-Build → dist/
npm run preview    # Production-Build lokal testen
```

## Team-Daten anpassen

Einträge in [src/data/team.ts](src/data/team.ts) bearbeiten — TypeScript erzwingt das `TeamMember`-Schema:

```ts
{
  name: "Vorname Nachname",
  role: "Rolle im Team",
  topSkill: "Wichtigster Skill",
  initials: "VN",
}
```

## Farbpalette

Aus `bildung.match4it.com` extrahiert und als Tailwind-Theme-Tokens in [src/styles/global.css](src/styles/global.css) hinterlegt. Direkt nutzbar als Tailwind-Utilities (`bg-violet-700`, `text-gold-500`, …):

| Token       | Hex       | Rolle                  |
| ----------- | --------- | ---------------------- |
| violet-700  | `#652581` | Primärfarbe / Brand    |
| violet-500  | `#775188` | Sekundär-Violett       |
| violet-200  | `#CBBBD3` | Lavendel-Tint          |
| gold-500    | `#E5C932` | Hauptakzent            |
| gold-400    | `#F7AA4E` | Warmer Akzent          |
| gold-100    | `#FFE5C6` | Skill-Chip Hintergrund |
