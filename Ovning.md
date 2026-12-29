# Projektuppgift – Guestbook

## Introduktion

Under de kommande två veckorna ska du bygga en digital gästbok
där användare kan skriva, läsa och ta bort meddelanden.

Syftet med uppgiften är att repetera och använda de kunskaper
du har fått under TypeScript-kursen.

Du kommer att få använda flera av de koncept vi tidigare har
arbetat med i vår Task Tracker, men den här gången ska du själv
planera, strukturera och implementera funktionaliteten.

Du får ett färdigt startprojekt med HTML, CSS och
TypeScript-konfiguration. Ditt huvudsakliga fokus ska därför
ligga på TypeScript och applikationens funktionalitet.

---

## Lärandemål

Efter uppgiften ska du ha tränat på att:

- Använda TypeScript för att bygga en webbaserad applikation.
- Skapa och använda egna typer.
- Hantera arrayer och objekt.
- Skapa funktioner med parametrar och returvärden.
- Använda villkor, loopar och arraymetoder.
- Läsa och förändra innehåll i DOM.
- Hantera events och formulär.
- Validera användarens inmatning.
- Spara och läsa information med localStorage och JSON.
- Strukturera kod med hjälp av moduler.
- Arbeta självständigt med problemlösning och felsökning.
- Förklara hur din egen kod fungerar.

---

## 1. Startprojekt

Du får ett färdigt startprojekt som innehåller:

- HTML.
- CSS.
- TypeScript-konfiguration.
- Npm-scripts.
- En tom TypeScript-fil.
- En README med information om projektet.

Projektet innehåller redan en färdig design med:

- Ett formulär för namn och meddelande.
- En knapp för att publicera meddelanden.
- En yta för felmeddelanden.
- En yta där publicerade inlägg ska visas.
- En räknare för antal inlägg.
- Ett meddelande som visas när gästboken är tom.
- Styling för gästboksinlägg och knappar.

### Komma igång

Packa upp startprojektet och öppna projektmappen i VS Code.

Installera projektets beroenden:

```bash
npm install
```

Kompilera TypeScript:

```bash
npm run build
```

Starta den lokala webbservern:

```bash
npm run serve
```

Öppna applikationen i webbläsaren:

http://localhost:8080

Du kan även starta automatisk kompilering av TypeScript
i en separat terminal:

```bash
npm run watch
```

Läs igenom startprojektets README innan du börjar arbeta.

---

## 2. Applikationens funktionalitet

Din gästbok ska göra det möjligt för användaren att:

- Skriva sitt namn.
- Skriva ett meddelande.
- Publicera ett inlägg.
- Läsa publicerade inlägg.
- Ta bort ett inlägg.
- Se hur många inlägg som finns i gästboken.
- Behålla sina inlägg när sidan laddas om.

Applikationen ska även hantera felaktig inmatning och visa
ett tydligt meddelande när gästboken är tom.

Gästboken är en lokal applikation. Inläggen sparas i användarens
webbläsare och delas inte mellan olika användare eller enheter.

Du behöver inte skapa någon backend, databas eller
inloggningsfunktion.

---

## 3. Grundkrav

Samtliga grundkrav ska implementeras innan du börjar arbeta
med extrauppgifterna.

### 3.1 Datamodell

Skapa en egen typ eller ett interface som beskriver
ett gästboksinlägg.

Varje inlägg ska innehålla:

| Egenskap | Datatyp | Beskrivning |
|----------|---------|-------------|
| id | string | Ett unikt id för inlägget |
| name | string | Namnet på personen som skrev inlägget |
| message | string | Inläggets meddelande |
| createdAt | string | Datum och tid då inlägget skapades |

Alla inlägg ska lagras i en typad array.

Varje inlägg ska ha ett unikt id så att applikationen
kan identifiera ett specifikt inlägg.

Tips: Du kan använda `crypto.randomUUID()` för att skapa
unika id:n.

### 3.2 Publicera ett inlägg

Användaren ska kunna fylla i sitt namn och ett meddelande
och sedan publicera inlägget.

När formuläret skickas ska applikationen:

1. Läsa värdena från formuläret.
2. Validera användarens inmatning.
3. Skapa ett nytt gästboksinlägg.
4. Tilldela inlägget ett unikt id.
5. Spara datum och tid då inlägget skapades.
6. Lägga till inlägget i arrayen.
7. Uppdatera innehållet på sidan.
8. Uppdatera räknaren för antal inlägg.
9. Tömma formuläret efter en lyckad publicering.

Sidan ska inte laddas om när formuläret skickas.

### 3.3 Validera formuläret

Både namn och meddelande är obligatoriska.

Användaren ska inte kunna publicera ett inlägg om:

- Namnet är tomt.
- Meddelandet är tomt.
- Namnet endast innehåller blanksteg.
- Meddelandet endast innehåller blanksteg.

Om inmatningen är felaktig ska ett tydligt felmeddelande
visas på sidan.

Felmeddelandet ska försvinna när användaren lyckas
publicera ett giltigt inlägg.

Tips: Undersök hur strängmetoden `trim()` fungerar.

### 3.4 Visa inlägg

Alla publicerade inlägg ska visas på sidan.

Varje inlägg ska visa:

- Namnet på personen som skrev inlägget.
- Meddelandet.
- Datum då inlägget skapades.
- En knapp för att ta bort inlägget.

Inläggen ska genereras dynamiskt med TypeScript utifrån
innehållet i din array.

När innehållet i arrayen förändras ska även innehållet
på sidan uppdateras.

Använd den HTML-struktur och de CSS-klasser som beskrivs
i startprojektets README.

#### Säker hantering av innehåll

Namn och meddelanden kommer från användaren och ska
behandlas som vanlig text.

Använd exempelvis `textContent` när du lägger in
användarens text i DOM.

Undvik att lägga in användarens namn eller meddelande
direkt i `innerHTML`.

### 3.5 Ta bort inlägg

Varje inlägg ska ha en knapp för borttagning.

När användaren klickar på knappen ska:

1. Rätt inlägg identifieras.
2. Inlägget tas bort från arrayen.
3. Inläggen på sidan uppdateras.
4. Räknaren för antal inlägg uppdateras.

Det ska endast vara det valda inlägget som tas bort.

Använd inläggets unika id för att identifiera vilket
inlägg som ska tas bort.

### 3.6 Visa antal inlägg

Applikationen ska visa hur många inlägg som finns
i gästboken.

Antalet ska uppdateras automatiskt när:

- Ett nytt inlägg publiceras.
- Ett befintligt inlägg tas bort.
- Sparade inlägg läses in från localStorage.

Antalet ska alltid motsvara det faktiska antalet
inlägg i arrayen.

### 3.7 Hantera en tom gästbok

När det inte finns några inlägg ska ett meddelande
visas som informerar användaren om att gästboken är tom.

När det första inlägget publiceras ska meddelandet
försvinna.

Om användaren tar bort det sista inlägget ska
meddelandet visas igen.

### 3.8 Spara inlägg med localStorage

Gästbokens innehåll ska sparas i webbläsarens localStorage.

Det innebär att användaren ska kunna:

- Publicera ett eller flera inlägg.
- Ladda om sidan.
- Fortfarande se sina tidigare inlägg.

Informationen ska sparas när:

- Ett nytt inlägg publiceras.
- Ett befintligt inlägg tas bort.

När applikationen startar ska tidigare sparade inlägg
läsas in från localStorage.

Om det inte finns någon sparad information ska
applikationen starta med en tom gästbok.

Använd JSON för att omvandla informationen när den
sparas och läses in.

---

## 4. Tekniska krav

### TypeScript

Applikationens funktionalitet ska skrivas i TypeScript.

Du ska:

- Använda strict mode.
- Använda lämpliga datatyper.
- Skapa minst en egen typ eller ett interface.
- Använda typade arrayer.
- Använda funktioner för att dela upp applikationens logik.
- Hantera värden som kan vara `null` eller `undefined`.
- Undvika datatypen `any`.
- Se till att projektet kan kompileras utan TypeScript-fel.

Använd inte `any` eller typkonverteringar enbart för
att dölja TypeScript-fel.

Försök istället förstå varför felet uppstår.

### Funktioner

Dela upp applikationens funktionalitet i mindre funktioner.

Undvik att skriva all kod i en enda stor funktion
eller event listener.

Fundera exempelvis på vilka delar av applikationen
som ansvarar för att:

- Skapa inlägg.
- Ta bort inlägg.
- Visa inlägg.
- Uppdatera räknaren.
- Validera formuläret.
- Spara information.
- Läsa in information.

Varje funktion bör ha ett tydligt ansvarsområde.

Använd beskrivande namn på funktioner och variabler.

### Moduler

Din TypeScript-kod ska delas upp i flera filer
med hjälp av moduler.

Använd `import` och `export` för att dela funktioner
och typer mellan olika filer.

Du bestämmer själv hur du vill strukturera projektet,
men försök att samla kod som har liknande ansvar.

Du behöver inte skapa en avancerad projektstruktur.
En enkel och tydlig struktur är tillräcklig.

### DOM och events

Du ska använda TypeScript för att:

- Hämta HTML-element från DOM.
- Läsa information från formulärfält.
- Lyssna på events.
- Skapa och uppdatera innehåll på sidan.
- Visa och dölja information.

### HTML och CSS

HTML och CSS tillhandahålls för att du ska kunna
fokusera på TypeScript och applikationens funktionalitet.

Du behöver inte förändra den befintliga designen.

När samtliga grundkrav är uppfyllda får du, om tid finns,
anpassa utseendet efter egna önskemål.

Designförändringar ingår inte i bedömningen av uppgiften.

Se till att du inte försämrar applikationens
tillgänglighet om du förändrar HTML eller CSS.

### Git och GitHub

Använd Git för versionshantering under projektet.

Du ska:

- Skapa ett eget Git-repository för projektet.
- Göra regelbundna commits under arbetets gång.
- Använda tydliga commit-meddelanden.
- Publicera projektet i ett repository på GitHub.

Gör gärna en commit varje gång du har färdigställt
en funktion eller ett mindre delmål.

Undvik att vänta med alla commits till slutet av projektet.

### Verktyg och bibliotek

Använd de verktyg och tekniker vi har arbetat med
under kursen.

Du ska inte använda:

- JavaScript- eller TypeScript-ramverk.
- Externa UI-bibliotek.
- Vite eller andra bundlers.
- Backend eller databaser.
- Externa bibliotek för applikationens funktionalitet.

De utvecklingsverktyg som redan ingår i startprojektet
får naturligtvis användas.

---

## 5. Rekommenderad arbetsordning

Försök att inte lösa hela uppgiften på en gång.

Dela istället upp arbetet i mindre delar och kontrollera
att varje del fungerar innan du går vidare.

### Delmål 1 – Förstå projektet

- [ ] Starta projektet.
- [ ] Läs igenom README.
- [ ] Undersök den befintliga HTML-strukturen.
- [ ] Identifiera vilka HTML-element du behöver använda.
- [ ] Skapa din datamodell.
- [ ] Skapa en array för gästboksinläggen.

**Kontrollpunkt:** Du kan skapa ett gästboksinlägg som
ett objekt och lagra det i din array.

### Delmål 2 – Visa inlägg

- [ ] Skapa några tillfälliga testinlägg.
- [ ] Skapa funktionalitet för att visa inläggen på sidan.
- [ ] Visa namn, meddelande och datum.
- [ ] Använd de befintliga CSS-klasserna.

**Kontrollpunkt:** Du kan lägga till ett objekt direkt
i arrayen och se att det visas på sidan.

### Delmål 3 – Publicera inlägg

- [ ] Hämta formulärets HTML-element.
- [ ] Hantera formulärets submit-event.
- [ ] Läs användarens inmatning.
- [ ] Skapa ett nytt gästboksinlägg.
- [ ] Lägg till inlägget i arrayen.
- [ ] Uppdatera innehållet på sidan.
- [ ] Töm formuläret efter publicering.

**Kontrollpunkt:** Du kan publicera ett inlägg genom
formuläret och se det på sidan.

### Delmål 4 – Validering och borttagning

- [ ] Validera namn och meddelande.
- [ ] Visa felmeddelanden.
- [ ] Implementera borttagning av inlägg.
- [ ] Visa korrekt antal inlägg.
- [ ] Hantera en tom gästbok.

**Kontrollpunkt:** Du kan lägga till och ta bort inlägg,
och applikationen hanterar felaktig inmatning.

### Delmål 5 – localStorage

- [ ] Spara inlägg i localStorage.
- [ ] Läs in sparade inlägg när applikationen startar.
- [ ] Uppdatera sparad information vid förändringar.
- [ ] Kontrollera att borttagna inlägg inte kommer tillbaka.
- [ ] Ta bort eventuella tillfälliga testinlägg.

**Kontrollpunkt:** Du kan ladda om sidan utan att
förlora dina publicerade inlägg.

### Delmål 6 – Moduler och kodstruktur

- [ ] Dela upp koden i flera TypeScript-filer.
- [ ] Använd import och export.
- [ ] Kontrollera namn på funktioner och variabler.
- [ ] Ta bort onödig och duplicerad kod.
- [ ] Kontrollera att TypeScript kompilerar utan fel.

**Kontrollpunkt:** Applikationen fungerar fortfarande
efter att koden har delats upp i moduler.

### Delmål 7 – Testning och färdigställande

- [ ] Testa samtliga grundkrav.
- [ ] Åtgärda eventuella fel.
- [ ] Kontrollera applikationen i webbläsaren.
- [ ] Kontrollera webbläsarens konsol.
- [ ] Uppdatera projektets README.
- [ ] Förbered dig inför kodsnacket.

**Kontrollpunkt:** Du har en fungerande applikation
och kan förklara hur den fungerar.

---

## 6. Rekommenderad tidsplan

Projektet genomförs under två veckor med ett begränsat
antal arbetsdagar.

Följande tidsplan är ett förslag på hur du kan
fördela ditt arbete.

### Vecka 1 – 28–30 december

| Dag | Rekommenderat arbete |
|-----|----------------------|
| Måndag | Startprojekt, datamodell och visa inlägg |
| Tisdag | Publicera inlägg via formuläret |
| Onsdag | Validering, borttagning, räknare och tom gästbok |

### Vecka 2 – 4–8 januari

| Dag | Rekommenderat arbete |
|-----|----------------------|
| Tisdag | localStorage och JSON |
| Torsdag | Moduler och färdigställande av grundkrav |
| Fredag | Kodsnack |

Tidsplanen är en rekommendation och inte en uppsättning
individuella deadlines.

Arbeta i din egen takt, men prioritera alltid
grundkraven framför extrauppgifterna.

---

## 7. Extrauppgifter

Extrauppgifterna är frivilliga.

Börja inte med dessa förrän samtliga grundkrav fungerar.

Du behöver inte genomföra alla extrauppgifter.
Välj de som du tycker verkar intressanta.

### Extra 1 – Sortera inlägg

Låt användaren välja i vilken ordning inläggen visas.

Exempel:

- Nyaste först.
- Äldsta först.
- Alfabetisk ordning efter namn.

Tips: Undersök arraymetoden `sort()`.

### Extra 2 – Sök efter inlägg

Lägg till ett sökfält där användaren kan söka efter
inlägg baserat på namn eller meddelande.

Listan ska uppdateras när användaren skriver
i sökfältet.

Sökningen ska inte skilja mellan stora och små bokstäver.

Tips: Undersök `filter()`, `includes()` och
`toLowerCase()`.

### Extra 3 – Teckenräknare

Visa hur många tecken användaren har skrivit
i meddelandefältet.

Bestäm en maximal längd för ett meddelande,
exempelvis 300 tecken.

Exempel:

```text
42 / 300 characters
```

Räknaren ska uppdateras medan användaren skriver.

### Extra 4 – Bekräfta borttagning

Innan ett inlägg tas bort ska användaren få
bekräfta sitt val.

Om användaren avbryter ska inlägget finnas kvar.

### Extra 5 – Redigera inlägg

Låt användaren redigera ett befintligt inlägg.

Användaren ska kunna förändra namn och meddelande
utan att behöva ta bort och skapa ett nytt inlägg.

Det uppdaterade inlägget ska även sparas i localStorage.

### Extra 6 – Gilla inlägg

Lägg till en knapp för att gilla ett inlägg.

Varje inlägg ska visa hur många gillningar det har.

Informationen om antalet gillningar ska sparas
i localStorage.

Fundera på hur datamodellen behöver förändras
för att stödja den nya funktionaliteten.

### Extra 7 – Töm gästboken

Lägg till en knapp som gör det möjligt att
ta bort samtliga inlägg.

Användaren ska behöva bekräfta sitt val innan
alla inlägg tas bort.

Även informationen i localStorage ska uppdateras.

### Extra 8 – Initialer

Visa en enkel avatar med initialer för personen
som har skrivit ett inlägg.

Exempel:

| Namn | Initialer |
|------|-----------|
| Anna Andersson | AA |
| Erik Svensson | ES |
| Maria | M |

Tips: Undersök vilka strängmetoder du kan använda
för att dela upp och bearbeta ett namn.

### Extra 9 – Hantera felaktig sparad information

Fundera på vad som händer om informationen i
localStorage inte innehåller giltig JSON eller
inte har den struktur som applikationen förväntar sig.

Förbättra applikationen så att den kan hantera
sådana situationer utan att sluta fungera.

---

## 8. Testning

Innan du betraktar uppgiften som färdig ska du
testa applikationens funktionalitet.

Använd följande checklista som stöd.

### Publicering

- [ ] Det går att publicera ett giltigt inlägg.
- [ ] Det går att publicera flera inlägg.
- [ ] Rätt namn och meddelande visas.
- [ ] Datum visas för varje inlägg.
- [ ] Formuläret töms efter publicering.
- [ ] Sidan laddas inte om vid publicering.

### Validering

- [ ] Det går inte att publicera utan namn.
- [ ] Det går inte att publicera utan meddelande.
- [ ] Det går inte att publicera enbart blanksteg.
- [ ] Ett tydligt felmeddelande visas.
- [ ] Felmeddelandet försvinner efter en lyckad publicering.

### Borttagning

- [ ] Det går att ta bort ett inlägg.
- [ ] Rätt inlägg tas bort.
- [ ] Övriga inlägg finns kvar.
- [ ] Det går att ta bort det sista inlägget.

### Antal inlägg och tom gästbok

- [ ] Rätt antal inlägg visas.
- [ ] Antalet uppdateras vid publicering.
- [ ] Antalet uppdateras vid borttagning.
- [ ] Ett meddelande visas när gästboken är tom.
- [ ] Meddelandet försvinner när det finns inlägg.

### localStorage

- [ ] Inlägg finns kvar efter omladdning.
- [ ] Borttagna inlägg kommer inte tillbaka efter omladdning.
- [ ] Rätt antal inlägg visas efter omladdning.
- [ ] Applikationen fungerar när localStorage är tom.

### Kodkvalitet

- [ ] Projektet kompilerar utan TypeScript-fel.
- [ ] Inga oväntade fel visas i webbläsarens konsol.
- [ ] Koden är uppdelad i tydliga funktioner.
- [ ] Koden är uppdelad i moduler.
- [ ] Funktioner och variabler har beskrivande namn.
- [ ] Onödig kod och tillfälliga testinlägg har tagits bort.

---

## 9. Dokumentation

Uppdatera projektets README med en kort beskrivning
av din färdiga applikation.

README-filen ska innehålla:

- Projektets namn.
- En kort beskrivning av applikationen.
- Vilka tekniker som används.
- Instruktioner för att installera och starta projektet.
- Vilken funktionalitet du har implementerat.
- Eventuella extrauppgifter som du har genomfört.
- Eventuella kända problem eller begränsningar.

Dokumentationen behöver inte vara lång eller avancerad.

Det viktiga är att någon annan kan förstå vad projektet
gör och hur det startas.

---

## 10. Kodsnack

På fredagen avslutar vi projektet med ett kodsnack.

Du kommer att diskutera din lösning tillsammans med
andra deltagare och jämföra hur ni har löst olika
delar av uppgiften.

Förbered dig genom att fundera på följande frågor:

- Hur har du valt att representera ett gästboksinlägg?
- Var lagras applikationens information?
- Vilka problem stötte du på under utvecklingen?
- Hur löste du de problemen?
- Hur har du valt att dela upp koden i moduler?
- Vilken del av uppgiften tyckte du var svårast?
- Finns det något du skulle göra annorlunda nästa gång?

Var beredd på att visa och förklara delar av din egen kod.

Syftet med kodsnacket är inte att avgöra vem som har
byggt den bästa eller mest avancerade applikationen.

Syftet är att diskutera olika lösningar, lära av varandra
och utveckla förståelsen för TypeScript.

---

## 11. När du fastnar

Det är en naturlig del av programmering att stöta
på problem.

Om du fastnar kan du prova följande:

1. Läs felmeddelandet noggrant.
2. Fundera på vad du förväntar dig ska hända.
3. Kontrollera vad som faktiskt händer.
4. Använd console.log() för att undersöka värden.
5. Kontrollera webbläsarens konsol.
6. Dela upp problemet i mindre delar.
7. Titta tillbaka på tidigare kursmaterial och Task Tracker.
8. Läs dokumentation, exempelvis MDN eller TypeScript Handbook.
9. Diskutera problemet med en kurskamrat eller lärare.

Försök förstå problemet innan du försöker hitta
en färdig lösning.

Det är viktigare att förstå varför en lösning fungerar
än att bara få bort ett felmeddelande.

---

## 12. Prioritering

Kom ihåg att uppgiften framför allt handlar om att
repetera och befästa dina kunskaper i TypeScript.

Prioritera arbetet i följande ordning:

1. Fungerande grundfunktionalitet.
2. Förståelse för din egen kod.
3. Tydlig kodstruktur.
4. Testning och felsökning.
5. Frivilliga extrauppgifter.
6. Eventuella designförändringar.

Du behöver inte bygga en avancerad eller perfekt
applikation.

En mindre, fungerande applikation där du förstår
din egen kod är betydligt mer värdefull än en stor
applikation som du inte kan förklara.

Lycka till!