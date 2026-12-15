# Bestilling i skolekafeen · `nb`-mappen

Åpne `index.html` i nettleseren (eller med Live Server i VS Code) og rediger `app.js`, `index.html` og `style.css`.

## Tre nivåer å velge mellom

1. **Nivå 1 (Start):** koble til alle `+`-knappene i `app.js`, få «Tøm handlekurven» til å virke, og tilpass navn, priser eller farger.
2. **Nivå 2 (Basis):** tell antall per vare (`#qty-<id>`), koble til `−`-knappene (ikke under `0`) og legg inn 10 % rabatt fra `150 kr`.
3. **Nivå 3 (Viderekommen):** vis kvitteringslinjer i `#receiptList`, koble til filterknappene «Alle / Mat / Drikke» og lagre kurven i `localStorage`.

## Slik pusher du endringene

```bash
git status
git add .
git commit -m "Fullførte skolekafé-oppgaven"
git push
```
