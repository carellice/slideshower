<div align="center">

<img src="build/icon.png" width="160" alt="Logo di D Slideshow">

# D Slideshow

**Scegli una cartella. Al resto pensiamo noi.**

Presentazioni automatiche di foto e video, fluide e personalizzabili,
per **Mac**, **Windows** e **Android** — e anche direttamente nel browser.

[![Ultima versione](https://img.shields.io/github/v/release/carellice/slideshower?label=versione&color=9a45ff)](https://github.com/carellice/slideshower/releases/latest)
[![Download](https://img.shields.io/github/downloads/carellice/slideshower/total?label=download&color=ff5a92)](https://github.com/carellice/slideshower/releases/latest)
[![Web app](https://img.shields.io/badge/web%20app-apri-ffa44a)](https://carellice.github.io/slideshower/)

<img src="docs/home.png" width="760" alt="Schermata iniziale di D Slideshow">

</div>

## Download

D Slideshow è il nuovo nome di Slideshower. Su Android la versione 1.2.0 si installa separatamente. La vecchia app e i suoi dati restano sul dispositivo. Nella nuova app seleziona di nuovo la cartella da mostrare.


I collegamenti puntano sempre all'ultima versione pubblicata.

| Sistema | Download | Note |
|---|---|---|
| 🍎 **Mac** (Apple Silicon: M1, M2, M3…) | [**D-Slideshow-mac-arm64.dmg**](https://github.com/carellice/slideshower/releases/latest/download/D-Slideshow-mac-arm64.dmg) | macOS 12 o successivo |
| 🍎 **Mac** (Intel) | [**D-Slideshow-mac-x64.dmg**](https://github.com/carellice/slideshower/releases/latest/download/D-Slideshow-mac-x64.dmg) | macOS 12 o successivo |
| 🪟 **Windows** (64 bit) | [**D-Slideshow-windows.zip**](https://github.com/carellice/slideshower/releases/latest/download/D-Slideshow-windows.zip) | Windows 10 o 11 |
| 🤖 **Android** | [**D-Slideshow-android.apk**](https://github.com/carellice/slideshower/releases/latest/download/D-Slideshow-android.apk) | Android 7 o successivo |
| 🌐 **Web app** | [**carellice.github.io/slideshower**](https://carellice.github.io/slideshower/) | nessuna installazione |

Tutte le versioni: [pagina delle release](https://github.com/carellice/slideshower/releases/latest).

### Come si installa

<details>
<summary><b>Mac</b></summary>

1. Apri il file `.dmg` e trascina **D Slideshow** nella cartella **Applicazioni**.
2. Apri il **Terminale** ed esegui questo comando (vedi la nota qui sotto):

   ```bash
   xattr -cr "/Applications/D Slideshow.app"
   ```
3. Avvia D Slideshow dalla cartella Applicazioni.
</details>

> [!IMPORTANT]
> **Mac: «D Slideshow è danneggiato e non può essere aperto»**
>
> L'app non è danneggiata: non è firmata con un certificato Apple a pagamento, quindi macOS blocca la copia scaricata da Internet.
> Dopo averla trascinata in Applicazioni, apri il **Terminale** ed esegui una volta:
>
> ```bash
> xattr -cr "/Applications/D Slideshow.app"
> ```
>
> Il comando toglie il contrassegno di "quarantena" che macOS applica ai file scaricati; non serve la password.
> Va ripetuto dopo ogni aggiornamento. Se tieni l'app in un'altra cartella, adatta il percorso.
> Sui Mac Intel, se compare «impossibile verificare lo sviluppatore», puoi anche andare in **Impostazioni di Sistema → Privacy e sicurezza** e premere **Apri comunque**.

<details>
<summary><b>Windows</b></summary>

1. Estrai lo zip in una cartella a tua scelta (per esempio `Documenti\D Slideshow`).
2. Avvia `D Slideshow.exe`.
3. Se compare l'avviso di SmartScreen, premi **Ulteriori informazioni → Esegui comunque**.
</details>

<details>
<summary><b>Android</b></summary>

1. Scarica il file `.apk` sul telefono e aprilo.
2. Se richiesto, consenti l'installazione di app da questa origine.
</details>

<details>
<summary><b>Web app</b></summary>

Apri [carellice.github.io/slideshower](https://carellice.github.io/slideshower/) con un browser da computer (Chrome, Edge, Safari, Firefox) e scegli la cartella.
Le foto e i video **restano sul tuo dispositivo**: non viene caricato nulla in rete.
La versione web non ricorda le cartelle recenti e non converte le foto HEIC.
</details>

## Funzioni

- **Una cartella, tutto automatico** — scegli la cartella (o trascinala nella finestra su Mac e PC) e la presentazione parte. Le ultime cartelle restano tra i *Recenti*.
- **Foto e video insieme** — durata di ogni foto da 1 secondo a 10 minuti; i video possono andare per intero, avere un tempo massimo oppure durare quanto le foto.
- **Ordine** — per nome, per data o casuale, anche al contrario. Alla fine ricomincia da capo oppure si ferma, e in ordine casuale può rimescolare a ogni giro.
- **12 transizioni** — dissolvenza, scorrimento, verticale, zoom, sfocatura, copertura, capovolgi, cubo 3D, tendina, cerchio, nessuna e casuale, con durata regolabile e anteprima animata.
- **Aspetto** — foto intera con sfondo sfocato o nero, oppure a tutto schermo; movimento lento sulle foto (effetto Ken Burns); barra di avanzamento, contatore, nome del file e orologio a scelta.
- **Contenuti** — solo foto, solo video o entrambi; sottocartelle incluse o escluse.
- **Comodità** — schermo intero, schermo sempre acceso, audio e volume dei video, riapertura dell'ultima cartella all'avvio.
- **Introduzione al primo avvio** — una breve guida spiega come funziona l'app; puoi rivederla quando vuoi da *Impostazioni → Aiuto*.
- **Aggiornamenti integrati** — l'app controlla da sola se esiste una versione più recente e la scarica dalle impostazioni.

Ogni modifica alle impostazioni si applica subito, anche mentre la presentazione scorre.

<div align="center">
<img src="docs/impostazioni.png" width="760" alt="Pannello delle impostazioni">
</div>

### Formati supportati

| | Formati |
|---|---|
| Foto | JPG, PNG, GIF, WebP, AVIF, BMP, SVG — e **HEIC** su Mac |
| Video | MP4, MOV, M4V, WebM, MKV, OGV, 3GP (secondo i codec disponibili sul dispositivo) |

### Comandi

| Tasto (Mac e PC) | Azione |
|---|---|
| <kbd>Spazio</kbd> | Pausa / riprendi |
| <kbd>←</kbd> <kbd>→</kbd> | Precedente / successivo |
| <kbd>F</kbd> | Schermo intero |
| <kbd>R</kbd> | Ordine casuale |
| <kbd>L</kbd> | Ripetizione |
| <kbd>M</kbd> | Audio |
| <kbd>S</kbd> | Impostazioni |
| <kbd>Esc</kbd> | Esci dalla presentazione |

Su Android: **scorri** a destra o sinistra per cambiare, **tocca** per mostrare i comandi.

## Aggiornamenti

In **Impostazioni → Aggiornamenti** trovi la versione installata e il pulsante **Controlla**.
Se esiste una versione più recente compare **Scarica e installa** (e un puntino sull'icona delle impostazioni):

- **Mac** — scarica il `.dmg` nella cartella Download e lo apre: trascina l'app in Applicazioni sostituendo la precedente. Poi esegui di nuovo il comando `xattr` indicato in [Come si installa](#come-si-installa).
- **Windows** — scarica lo zip nella cartella Download: estrailo sopra la versione precedente.
- **Android** — scarica l'`.apk` e apre l'installazione di sistema.

## Per chi sviluppa

L'interfaccia è un'unica app web (cartella [`app/`](app)), senza framework e senza passaggi di compilazione.
Viene incapsulata con [Electron](https://www.electronjs.org/) su Mac e Windows e con [Capacitor](https://capacitorjs.com/) su Android, dove un piccolo plugin nativo gestisce la scelta della cartella e gli aggiornamenti.

```
app/        interfaccia condivisa (HTML, CSS, JavaScript)
desktop/    processo principale Electron (finestra, scansione cartelle, download aggiornamenti)
android/    progetto Android con il plugin nativo
build/      icone generate
scripts/    generatore delle icone
```

Servono [Node.js](https://nodejs.org/) 20+ e, per Android, Android Studio.

```bash
npm install
```

```bash
npm start
```

| Comando | Risultato |
|---|---|
| `npm start` | avvia l'app desktop in sviluppo |
| `npm run dist:mac` | crea i `.dmg` per Mac in `dist/` |
| `npm run dist:win` | crea lo zip per Windows in `dist/` |
| `npm run android:apk` | crea l'`.apk` Android in `dist/` |
| `npm run icons` | rigenera tutte le icone da `scripts/make-icons.mjs` |

### Pubblicare una nuova versione

Su Mac basta un doppio clic su [`rilascia.command`](rilascia.command). Lo script:

1. chiede il numero della nuova versione;
2. compila i pacchetti per Mac (Apple Silicon e Intel), Windows e Android;
3. salva il codice su GitHub, il che aggiorna anche la web app su GitHub Pages;
4. pubblica quella nuova con i quattro pacchetti.

Per la firma Android servono i file privati `.release/dslideshow.jks` e `.release/password`. Per una build locale di prova usa `npx cap sync android` e poi `./gradlew assembleDebug` nella cartella `android`.

Richiede la [GitHub CLI](https://cli.github.com/) con l'accesso già effettuato (`gh auth login`).
