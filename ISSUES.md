# Projekt-Backlog: Fortgeschrittene User Stories & Feature-Anforderungen (ISSUES.md)

Dieses Dokument beschreibt drei strategische, fortgeschrittene Kernfunktionen zur massiven Steigerung des Nutzens und der Professionalität der **Project Gallery / Team Hub** Applikation.

---

## 🚀 ISSUE #01: Dynamische API-Integration & Echtzeit-Metriken für KI-Projekte
**Typ:** Feature / Epic | **Priorität:** Hoch

### 📋 Beschreibung
Bisher ist die Projektgalerie rein statisch. Um den Nutzen als echtes "Team Hub" zu maximieren, müssen die Karten Live-Daten aus den Projekten anzeigen. Für den **ROI Calculator** und das **Sales Dashboard** sollen Echtzeit-KPIs über eine zentrale API-Schnittstelle geladen und direkt auf den Dashboard-Karten visualisiert werden.

### 👥 User Story
**Als** Projekt-Administrator / Team-Mitglied  
**möchte ich** Live-Leistungskennzahlen (KPIs) direkt auf den Übersichtskarten der Galerie sehen,  
**damit ich** den Erfolg und den Betriebsstatus unserer KI-Apps auf einen Blick erfassen kann.

### 🛠️ Technische Anforderungen
* Erstellung eines asynchronen API-Layers im Frontend (z. B. via React Query).
* Ersetzung der statischen Emojis durch animierte Mini-Charts (z. B. SVGs oder Recharts).
* Vermeidung von Layout-Shifts (CLS) durch CSS-Skeleton-Loader.

---

## 🔒 ISSUE #02: Sichere OAuth2-Authentifizierung & Rollenbasierte Zugriffskontrolle (RBAC)
**Typ:** Security / Feature | **Priorität:** Kritisch

### 📋 Beschreibung
Da das Hub vertrauliche Vertriebsdaten und kostenpflichtige API-Schnittstellen (**AI-Content Generator via Claude API**) steuert, ist eine Absicherung zwingend erforderlich. 

### 👥 User Story
**Als** IT-Sicherheitsbeauftragter  
**möchte ich**, dass der Zugriff auf sensible KI-Werkzeuge nur nach erfolgreichem Login gewährt wird,  
**damit** Unternehmensdaten geschützt sind und keine unbefugten Kosten durch die Claude-API entstehen.

### 🛠️ Technische Anforderungen
* Integration eines OAuth2-Providers (z. B. Supabase Auth / Auth0).
* Implementierung von `Protected Routes` im Frontend.
* Absicherung gegen XSS-Attacken durch strikte Desinfizierung von API-Texten via `DOMPurify`.

---

## 🎨 ISSUE #03: Modulares Komponentensystem & Dynamische Theme-Engine (Tailwind JIT)
**Typ:** Refactoring / DX | **Priorität:** Mittel

### 📋 Beschreibung
Der aktuelle HTML-Code leidet unter starker Redundanz (wiederholte Tailwind-Klassen für Hover-Effekte). Der Code muss in wiederverwendbare Komponenten zerlegt und um einen Dark Mode erweitert werden.

### 👥 User Story
**Als** Frontend-Entwickler  
**möchte ich** eine einzige, zentrale `<ProjectCard>`-Komponente nutzen,  
**damit** der Code wartbar bleibt und globale UI-Änderungen an einer Stelle durchgeführt werden können.

### 🛠️ Technische Anforderungen
* Extraktion des Card-Layouts in eine eigene Komponente (`ProjectCard.tsx`).
* Abstraktion der Hover- und Transition-Klassen.
* Konfiguration von Tailwind CSS für klassenbasierten Dark Mode (`darkMode: 'class'`).