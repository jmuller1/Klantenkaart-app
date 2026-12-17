# Kaart op zak 1.0

Een zelfstandige Nederlandse PWA voor klantenkaarten. Geen backend, CDN, tracking of persoonlijke gegevens in de repository. Kaarten worden opgeslagen in IndexedDB op het apparaat.

## GitHub Pages installeren
1. Maak een nieuwe openbare GitHub-repository, bv. `klantenkaarten`.
2. Pak het ZIP-bestand uit. Upload **alle bestanden uit deze map** naar de hoofdmap van de repository (inclusief de PNG-iconen); commit op `main`.
3. Ga naar repository **Settings → Pages → Build and deployment → Source: Deploy from a branch**. Kies main, /(root), Save.
4. Open de URL die GitHub Pages aangeeft op je Android-telefoon in Chrome.
5. Kies in Chrome-menu **App installeren** of **Toevoegen aan startscherm**. Wacht tot onderaan “Offline beschikbaar” staat.
6. Voeg kaarten toe en test vliegtuigmodus. Laat GitHub Pages actief voor updates.

## Kaarten toevoegen
Scan met camera, kies een screenshot/foto of voer de code handmatig in. Automatische herkenning gebruikt BarcodeDetector (afhankelijk van Android/Chrome/apparaat). Bij niet-herkende afbeeldingen kun je die rechtstreeks bewaren en bijsnijden. Ondersteund voor generatie: QR, EAN-13, EAN-8, UPC-A, Code 128 (ASCII), Code 39, ITF en Codabar. UPC-E, PDF417, Data Matrix en andere formaten kun je als afbeelding bewaren. Gebruik voor dynamische/verlopende codes de officiële winkel-app.

Bij EAN/UPC kun je ook het nummer zonder controlecijfer invoeren; dit wordt dan berekend. Let op het oorspronkelijke type barcode. Verhoog bij de kassa indien nodig handmatig de helderheid; de app probeert het scherm wakker te houden.

Maak periodiek een back-up via Instellingen, en houd die privé. Wis geen sitegegevens als je kaarten wilt behouden. Kaarten zijn niet gesynchroniseerd; andere browser, profiel, telefoon, GitHub Pages-site of repositorypad hebben hun eigen opslag. De database is niet afzonderlijk versleuteld; gebruik schermvergrendeling. Publieke hosting kan bronupdates verspreiden: bescherm je GitHub-account met 2FA en upload nooit back-ups.

## Lokaal ontwikkelen
`python -m http.server 8000` vanuit deze map. Open http://localhost:8000. Voor camera op telefoon is HTTPS vereist. Voor een update: pas bij gewijzigde bestanden de cacheversie in sw.js en versietekst aan.

QR-encoder: Kazuhiko Arase (MIT), uit qrcode-terminal. Zie QR-LICENSE.txt voor de distributielicentie; de oorspronkelijke MIT-vermelding staat in qr.js.
