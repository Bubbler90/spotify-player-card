# Spotify Player Card

Eine Home-Assistant-Dashboard-Karte im Look des Spotify-Players, mit den Bedienelementen der echten App.

![Player](images/player.png)
![Warteschlange, Bibliothek, Playlist, Suche](images/views.png)
![Footer-Modus auf dem Handy: kompakt, Suche, ausgeklappt](images/footer.png)

## Funktionen

- **Player:** Cover, Titel, Interpret, Playlist-Kontext, Play/Pause, Vor/Zurück, Seek-Leiste mit Live-Fortschritt, Zufallswiedergabe, Wiederholen (aus / alle / einen Titel), Lautstärke, Stumm, Liken (Herz)
- **Warteschlange:** aktueller Titel und alle folgenden Titel; Tippen auf einen Titel springt dorthin
- **Bibliothek:** Playlists, Lieblingssongs (inkl. „Alle abspielen“ mit Zufall), Alben, Künstler, zuletzt gehört, Podcasts, mit Filter
- **Detailansicht:** Playlist, Album, Künstler (Top-Titel) oder Podcast öffnen, ganz oder zufällig abspielen, einzelnen Titel im Kontext starten
- **Suche:** Songs, Künstler, Alben, Playlists und Podcasts
- **Zur Warteschlange hinzufügen** bei jedem Titel
- **Geräte (Spotify Connect):** Wiedergabe auf ein anderes Gerät übertragen, Liste aktualisieren
- **Mini-Player** unten in allen Ansichten außer dem Player

## Voraussetzungen

1. Spotify Premium (Spotify verlangt Premium für die Web-API und für Steuerbefehle).
2. Die Integration **SpotifyPlus** von thlucas1, installiert über HACS und eingerichtet:
   - HACS → Integrationen → „SpotifyPlus“ suchen → herunterladen → Home Assistant neu starten
   - Einstellungen → Geräte & Dienste → Integration hinzufügen → „SpotifyPlus“
   - Die Client-ID und das Secret deiner bestehenden Spotify-Developer-App können wiederverwendet werden. Als Redirect-URI muss in der Developer-App `https://my.home-assistant.io/redirect/oauth` eingetragen sein.
   - Doku: https://github.com/thlucas1/homeassistantcomponent_spotifyplus/wiki

Die offizielle Spotify-Integration kann parallel eingerichtet bleiben. Die Karte nutzt aber die `media_player`-Entität von SpotifyPlus.

## Installation über HACS

1. HACS → Menü (⋮) → **Benutzerdefinierte Repositories**
2. `https://github.com/Bubbler90/spotify-player-card` eintragen, Typ **Dashboard**, hinzufügen
3. „Spotify Player Card“ herunterladen und die Seite neu laden (Strg+F5 bzw. App-Cache leeren)

## Manuelle Installation

1. `dist/spotify-player-card.js` nach `/config/www/spotify-player-card.js` kopieren
2. Einstellungen → Dashboards → Menü (⋮) → **Ressourcen** → Ressource hinzufügen:
   URL `/local/spotify-player-card.js`, Typ **JavaScript-Modul**
3. Seite neu laden

## Karte hinzufügen

```yaml
type: custom:spotify-player-card
entity: media_player.spotifyplus_dein_name
height: 680          # optional, Höhe in Pixeln (Standard 640)
default_tab: player  # optional: player | queue | library | search | devices
```

Tipp: Für ein Vollbild-Erlebnis in der Home-Assistant-App die Karte in einer Ansicht vom Typ **Panel** verwenden.

### Als Footer-Player (empfohlen für die Mobile-App)

In einer **Abschnitte**-Ansicht (Sections) kann eine Karte als Fußzeile unten angeheftet werden:

1. Dashboard bearbeiten → **Fußzeile hinzufügen** → Kartentyp „Manuell“
2. Diese Konfiguration einfügen:

```yaml
type: custom:spotify-player-card
entity: media_player.spotifyplus_dein_name
layout: footer
compact_height: 10vh   # optional, Höhe der kompakten Leiste
auto_expand: false     # optional, true = am Seitenende automatisch aufklappen
```

Verhalten:

- Oben auf der Seite zeigt die Karte nur eine kompakte Leiste (ca. 1/10 des Bildschirms) mit Cover, Titel, Herz, Zurück, Play und Weiter, das Albumcover liegt unscharf im Hintergrund.
- Ein Tipp auf den Pfeil (oder auf Cover/Titel) klappt den vollen Player mit Warteschlange, Bibliothek, Suche und Geräten auf.
- Mit dem Pfeil oben rechts oder durch Hochscrollen wird er wieder kompakt.
- Optional `auto_expand: true`: Dann klappt der Player auch automatisch auf, wenn du ganz nach unten scrollst.

### Play aus dem Leerlauf

Läuft gerade nichts, zeigt die Karte den zuletzt gehörten Titel. Ein Tipp auf Play fragt, auf welchem Gerät abgespielt werden soll, und setzt dann diesen Titel (samt Playlist bzw. Album) dort fort.

## Bekannte Einschränkungen

- Songtexte bietet die Spotify-Web-API nicht an, daher fehlen sie.
- Empfehlungen, „Neu erschienen“ und Kategorien hat Spotify für private Apps gesperrt, deshalb gibt es keine Startseite mit Vorschlägen.
- Sonos-Lautsprecher lassen sich über die Spotify-API nur eingeschränkt steuern.
