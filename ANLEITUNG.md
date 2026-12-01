# Sononetz Website: so geht sie online

Die Seite besteht nur aus HTML, CSS und Bildern. Sie braucht keinen Server und keine Datenbank.

## Aufbau

- `index.html`: Startseite Sononetz
- `kongress-2028/index.html`: Save the Date Kongress 2028
- `impressum.html`, `datenschutz.html`
- `assets/style.css`: Gestaltung
- `assets/img/`: Logo und Fotos (verkleinert, ohne Metadaten)

## Online stellen mit GitHub Pages

1. Auf github.com eine Organisation anlegen: Profilbild oben rechts, "Your organizations", "New organization", Free-Plan, Name zum Beispiel `sononetz`.
2. In der Organisation ein neues Repository anlegen, Name `sononetz.github.io`, öffentlich.
3. Diesen Ordner in VS Code öffnen und Claude dort bitten:
   "Lade diesen Ordner in das GitHub-Repository sononetz/sononetz.github.io hoch und aktiviere GitHub Pages aus dem Branch main."
4. Nach ein bis zwei Minuten ist die Seite unter https://sononetz.github.io erreichbar.

## Eigene Domain anschließen (später)

1. Domain sononetz.de ist bei INWX registriert. Die Datei `CNAME` in diesem Ordner sagt GitHub, unter welcher Adresse die Seite laufen soll.
2. In GitHub: Repository, Settings, Pages, "Custom domain" eintragen, zum Beispiel `sononetz.de`, und "Enforce HTTPS" aktivieren.
3. Bei INWX: Domainliste, sononetz.de, DNS bzw. Nameserver-Einträge. Dort vier A-Einträge für `@` anlegen:
   185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   und einen CNAME-Eintrag `www` auf `sononetz.github.io`.
4. Es kann bis zu einen Tag dauern, bis alles greift.

## Vor dem Veröffentlichen prüfen

- Einverständnis aller erkennbaren Personen auf den Fotos
- Abstimmung mit dem AK Hausärztliche Versorgung der DEGUM zum Namen Sononetz
- Kongresstermin erst groß bewerben, wenn die Raumzusage der Uni vorliegt
