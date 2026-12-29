# Guestbook – startprojekt

HTML och CSS är färdiga. Din uppgift är att implementera funktionaliteten med TypeScript. Ingen backend eller något ramverk behövs.

## Kom igång

1. Öppna projektmappen i VS Code.
2. Kör `npm install`.
3. Kör `npm run build` för att kompilera TypeScript.
4. Kör `npm run serve` och öppna http://localhost:8080.
5. Kör gärna `npm run watch` i en separat terminal för automatisk kompilering när du sparar. Ladda om webbläsaren för att se ändringar.

Projektet använder en enkel lokal HTTP-server, inte Vite. När du delar upp koden i moduler använder du `.js` i relativa importsökvägar, även när källfilen är en `.ts`-fil.

## Befintliga DOM-element

| ID | Element / syfte |
| --- | --- |
| `guestbook-form` | Formulär |
| `name` | Namnfält |
| `message` | Meddelandefält |
| `form-error` | Felmeddelande |
| `entry-count` | Antal inlägg |
| `empty-state` | Meddelande när listan är tom |
| `entry-list` | Lista där inlägg ska renderas |

Formuläret har `novalidate` eftersom du själv ska hantera valideringen i TypeScript.

## Exempel på HTML för ett inlägg

Följande är endast ett exempel på strukturen som din TypeScript-kod kan skapa. Lägg inte in exemplet permanent i index.html.

```html
<li class="entry">
    <div class="entry-header">
        <div>
            <h3 class="entry-author">Anna</h3>
            <time class="entry-date" datetime="2026-12-28">28 Dec 2026</time>
        </div>
        <button class="button button-danger" type="button">Delete</button>
    </div>
    <p class="entry-message">Hello everyone!</p>
</li>
```

Använd `textContent` när du lägger in användarens namn och meddelande i DOM. Behandla inte användarens text som HTML. CSS har stöd för `hidden` och `aria-invalid`.

## Uppgiften i korthet

Implementera publicering, visning och borttagning av inlägg, antal inlägg, formulärvalidering och lagring med localStorage och JSON. Använd egna typer, funktioner och moduler. Den fullständiga uppgiftsbeskrivningen och eventuella extrauppgifter tillhandahålls separat av läraren.

Du behöver inte ändra HTML eller CSS för att komma igång. Prioritera TypeScript och funktionalitet.
