# Åpne telleren · VG1 IM

[GitHub](https://github.com/avedevelop/vg1-counter)

Velg én måte. Hvis du bare vil gjøre oppgaven, velg metode 2.

## Metode 1 · Eget GitHub-repositorium

1. Logg inn på GitHub. På malsiden velger du Use this template → Create a new repository.

2. Skriv inn et navn, f.eks. my-counter, og trykk Create repository. Nå har du din egen kopi.

3. I din egen kopi trykker du Code → HTTPS og kopierer adressen. I VS Code velger du Terminal → New Terminal, eller åpner terminalen på PC-en. Gå til mappen du vil laste ned prosjektet i.

4. Skriv git clone i terminalen, sett inn et mellomrom, lim inn adressen uten parenteser og trykk Enter. Kommandoen laster ned prosjektet i en egen mappe.

5. Hvis du kalte det my-counter, skriver du cd my-counter. Ellers bruker du navnet du valgte. I VS Code velger du File → Open Folder og åpner mappen du lastet ned.

## Metode 2 · Kun på datamaskinen

Du trenger ikke GitHub-konto. Velg Terminal → New Terminal i VS Code eller åpne terminalen på PC-en. Lim inn kommandoen og trykk Enter:

```sh
git clone https://github.com/avedevelop/vg1-counter
```

Når nedlastingen er ferdig, skriv inn kommandoen under. Velg File → Open Folder i VS Code og åpne mappen. Ikke bruk git push til en mal du ikke eier.

```sh
cd vg1-counter
```

### Har du ikke Git? Last ned ZIP

Åpne malen → Code → Download ZIP. Pakk ut arkivet i Nedlastinger: høyreklikk → Pakk ut alle på Windows, dobbeltklikk på Mac. Åpne den utpakkede mappen i VS Code, ikke ZIP-filen.

## 2. Åpne telleren

1. Gå til mappen nb i prosjektet du lastet ned. Dobbeltklikk på nb/index.html for å åpne den i nettleseren. Trykk på «+» én gang: telleren skal vise 1.

2. I VS Code åpner du nb/app.js fra den samme mappen. Endre kun app.js. Du trenger verken npm eller Live Server.

## 3. Endre telleren

count er en variabel som lagrer et tall. En funksjon er noen linjer kode som kjøres sammen. «+»-knappen kjører allerede plus(). Linjen show() oppdaterer tallet på siden.

Etter hver oppgave: lagre app.js (Ctrl+S eller ⌘S), last nettleserfanen på nytt og test knappene. Telleren starter på null igjen når du laster inn siden på nytt.

1. I plus(), bytt 1 med 2. Lagre, last inn på nytt og trykk «+» én gang: tallet skal være 2.

2. I minus(), trekk fra 1 ved å bruke plus() som eksempel. Lagre, last inn på nytt, trykk «+» og så «−»: tallet skal være 1.

3. I resetCount(), sett tallet tilbake til null. Lagre, last inn på nytt, trykk «+» og så «Nullstill»: tallet skal være 0.

**+ → + → − → 0: 2 → 4 → 3 → 0**

<details>
<summary>show()</summary>

I plus() endrer én linje count. Den andre linjen viser det nye tallet. «−»-knappen og «Nullstill» er allerede koblet til funksjonene sine. Kall show() etter at du har endret count. Hvis tallet ikke endrer seg: Sjekk at begge filene er i samme mappe, at du lagret app.js, og at du lastet inn siden på nytt.

</details>

<details>
<summary>Valgfritt: last opp arbeidet til GitHub</summary>

Bruk disse kommandoene i terminalen bare i mappen til din egen kopi (metode 1). Du kan også bare vise resultatet i nettleseren.

```sh
git add .
git commit -m "Complete counter"
git push
```

</details>
