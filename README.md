# Gentlemen's Barber Mölln – Website-Relaunch

Kompletter Neuentwurf der Website für **Gentlemen's Barber, Hauptstraße 48, 23879 Mölln** – als Pitch-/Verkaufsgrundlage. Statisches HTML/CSS/JS ohne Framework, ohne WordPress, ohne Cookies.

## Warum ein Relaunch? (Mängel der aktuellen Seite – Argumente fürs Verkaufsgespräch)

1. **Veraltete Technik:** WordPress mit Stock-Theme „Haircut Pro" und einer **Elementor-Entwicklungsversion (3.33.0-dev4)** im Produktivbetrieb – Sicherheits- und Wartungsrisiko.
2. **Footer sagt „© 2022":** wirkt seit Jahren unbetreut.
3. **Rechtschreibfehler** auf der Startseite: „Addresse", „Maschienenhaarschnitt", uneinheitlich „Fönen/Föhnen", Schreibmaschinen-Akzent (´) statt Apostroph.
4. **Kein SEO:** Title nur „Gentlemen´s Barber Mölln", keine Meta-Description, keine strukturierten Daten (schema.org), kein Open Graph, keine Sitemap.
5. **Tote Links:** Buttons in der Preisliste führen auf „#".
6. **One-Pager ohne Unterseiten:** keine eigenen, rankenden Seiten für Leistungen, Galerie, Kontakt.
7. **DSGVO-Risiken:** Google Maps ohne Einwilligung eingebettet, Google Fonts extern geladen (Abmahnthema).
8. **Unoptimierte Bilder:** Handy-Dateinamen (z. B. `IMG20220906162454.jpg`), keine Alt-Texte.
9. **Kein Call-to-Action:** Telefonnummer nicht klickbar hervorgehoben, kein Öffnungsstatus, keine Führung zum Anruf.

## Was die neue Seite besser macht

- **Eigenständiges Design:** warmes Schwarz, Antik-Messing, Creme; Fraunces + Archivo (lokal gehostet); Signatur-Elemente: animiertes Barber-Pole-Band, Goldfolien-Headline, gravierte Preiskarte.
- **Alle echten Inhalte übernommen:** Preise, Öffnungszeiten, Adresse, Telefonnummer, E-Mail, Social-Links, die 5 Original-Fotos und echte Google-Rezensionen (auf der Alt-Seite bereits veröffentlicht).
- **6 echte Unterseiten** + 404: Start, Leistungen & Preise, Galerie (mit Lightbox), Über uns, Kontakt (mit Anfahrt), Impressum, Datenschutz.
- **SEO komplett:** individuelle Titles & Descriptions, `Barbershop`-JSON-LD mit Preiskatalog und Öffnungszeiten, BreadcrumbList, Open Graph, sprechende Bild-Dateinamen + Alt-Texte, `sitemap.xml`, `robots.txt`, Canonicals.
- **DSGVO-freundlich:** keine Cookies, kein Tracking, Fonts lokal, Google Maps nur per **Zwei-Klick-Einwilligung**.
- **Conversion:** klickbare Telefon-CTAs überall, Live-Öffnungsstatus („Jetzt geöffnet · bis 19:00"), „Heute"-Markierung in den Öffnungszeiten.
- **Performance:** kein Framework, 1 CSS + 1 JS, Bilder mit width/height & lazy loading – ideal für den PageSpeed-Live-Vergleich im Verkaufsgespräch.
- **Barrierefrei gedacht:** Skip-Link, Fokus-Stile, ARIA, `prefers-reduced-motion` respektiert.

## Vor dem Launch klären (Checkliste)

- [ ] Impressum: Kammer-/Pflichtangaben mit Inhaber (Ziad Mansour) final abstimmen; Hinweiskästen entfernen.
- [ ] Datenschutz: Hosting-Anbieter eintragen, rechtlich prüfen lassen.
- [ ] Geo-Koordinaten im JSON-LD (53.6194, 10.6872) einmal gegen Google Maps verifizieren.
- [ ] Öffnungszeiten/Preise mit dem Inhaber bestätigen (Stand: Alt-Website).
- [ ] Optional: aktuelle Fotos in höherer Auflösung nachschießen (die Alt-Website liefert nur max. 680 px).
- [ ] Domain auf neues Hosting umziehen, HTTPS aktivieren, Google Search Console + Unternehmensprofil verknüpfen.

## Struktur

```
index.html            Startseite (Hero, Preiskarte, Galerie-Teaser, Rezensionen, Kontakt)
leistungen.html       Alle Leistungen & Preise
galerie.html          Bildergalerie mit Lightbox
ueber-uns.html        Team & Philosophie
kontakt.html          Kontakt, Öffnungszeiten, Anfahrt (2-Klick-Maps)
impressum.html        Impressum
datenschutz.html      Datenschutzerklärung
404.html              Fehlerseite
assets/css|js|img|fonts
sitemap.xml, robots.txt
```

Deployment: beliebiger statischer Hoster (auch GitHub Pages). Keine Build-Schritte nötig.
