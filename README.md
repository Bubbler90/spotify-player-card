# Spotify Player Card

Eine Home-Assistant-Dashboard-Karte im Look des Spotify-Players, mit den Bedienelementen der echten App.

![Player](images/player.png)
![Warteschlange, Bibliothek, Playlist, Suche](images/views.png)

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
2. Repository-URL dieses Repos eintragen, Typ **Dashboard**, hinzufügen
3. „Spotify Player Card“ herunterladen und die Seite neu laden (Strg+F5 bzw. App-Cache leeren)

Hinweis: Weil das Repository privat ist, braucht HACS Zugriff darauf. Alternativ die manuelle Installation nutzen.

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

## Bekannte Einschränkungen

- Songtexte bietet die Spotify-Web-API nicht an, daher fehlen sie.
- Empfehlungen, „Neu erschienen“ und Kategorien hat Spotify für private Apps gesperrt, deshalb gibt es keine Startseite mit Vorschlägen.
- Sonos-Lautsprecher lassen sich über die Spotify-API nur eingeschränkt steuern.
