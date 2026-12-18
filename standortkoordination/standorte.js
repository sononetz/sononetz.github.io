/*
  Standortkoordination: Status der Standorte für die Karte.

  So pflegt ihr die Liste:
  - Pro Standort steht genau eine Zeile.
  - Bei status gibt es drei Werte:
      "steht"      = die Standortkoordination ist ausgewählt
      "bewerbung"  = es ist mindestens eine Bewerbung eingegangen
      "gesucht"    = wir suchen noch jemanden
  - Zum Ändern nur das Wort zwischen den Anführungszeichen austauschen.
  - Bitte hier nie Namen von Personen eintragen und nie einen Status wie "abgelehnt".
  - lat und lon sind die Koordinaten für den Punkt auf der Karte und bleiben, wie sie sind.
*/
window.STANDORTE = [
  { name: "Aachen",             lat: 50.776, lon: 6.084,  status: "gesucht" },
  { name: "Augsburg",           lat: 48.371, lon: 10.898, status: "gesucht" },
  { name: "Berlin (Charité)",   lat: 52.526, lon: 13.377, status: "bewerbung" },
  { name: "Berlin (MSB)",       lat: 52.630, lon: 13.500, status: "gesucht" },
  { name: "Bielefeld",          lat: 52.030, lon: 8.532,  status: "gesucht" },
  { name: "Bochum",             lat: 51.482, lon: 7.216,  status: "gesucht" },
  { name: "Bonn",               lat: 50.737, lon: 7.098,  status: "gesucht" },
  { name: "Brandenburg (MHB)",  lat: 52.925, lon: 12.808, status: "bewerbung" },
  { name: "Cottbus",            lat: 51.756, lon: 14.333, status: "gesucht" },
  { name: "Dresden",            lat: 51.051, lon: 13.738, status: "bewerbung" },
  { name: "Duisburg-Essen",     lat: 51.435, lon: 6.990,  status: "bewerbung" },
  { name: "Düsseldorf",         lat: 51.227, lon: 6.774,  status: "gesucht" },
  { name: "Erfurt (HMU)",       lat: 50.978, lon: 11.029, status: "gesucht" },
  { name: "Erlangen",           lat: 49.590, lon: 11.004, status: "gesucht" },
  { name: "Frankfurt",          lat: 50.095, lon: 8.660,  status: "gesucht" },
  { name: "Freiburg",           lat: 47.999, lon: 7.842,  status: "gesucht" },
  { name: "Gießen",             lat: 50.584, lon: 8.678,  status: "bewerbung" },
  { name: "Göttingen",          lat: 51.541, lon: 9.916,  status: "gesucht" },
  { name: "Greifswald",         lat: 54.093, lon: 13.387, status: "gesucht" },
  { name: "Halle",              lat: 51.483, lon: 11.970, status: "gesucht" },
  { name: "Hamburg (UKE)",      lat: 53.589, lon: 9.975,  status: "bewerbung" },
  { name: "Hamburg (MSH)",      lat: 53.530, lon: 10.020, status: "gesucht" },
  { name: "Hannover",           lat: 52.384, lon: 9.806,  status: "gesucht" },
  { name: "Heidelberg",         lat: 49.398, lon: 8.672,  status: "bewerbung" },
  { name: "Homburg",            lat: 49.327, lon: 7.338,  status: "gesucht" },
  { name: "Jena",               lat: 50.927, lon: 11.586, status: "bewerbung" },
  { name: "Kiel",               lat: 54.323, lon: 10.123, status: "bewerbung" },
  { name: "Köln",               lat: 50.938, lon: 6.920,  status: "bewerbung" },
  { name: "Leipzig",            lat: 51.340, lon: 12.375, status: "gesucht" },
  { name: "Lübeck",             lat: 53.866, lon: 10.686, status: "gesucht" },
  { name: "Magdeburg",          lat: 52.120, lon: 11.628, status: "gesucht" },
  { name: "Mainz",              lat: 49.993, lon: 8.247,  status: "bewerbung" },
  { name: "Mannheim",           lat: 49.488, lon: 8.466,  status: "gesucht" },
  { name: "Marburg",            lat: 50.810, lon: 8.770,  status: "gesucht" },
  { name: "München (LMU)",      lat: 48.110, lon: 11.540, status: "bewerbung" },
  { name: "München (TUM)",      lat: 48.137, lon: 11.610, status: "gesucht" },
  { name: "Münster",            lat: 51.961, lon: 7.626,  status: "gesucht" },
  { name: "Oldenburg",          lat: 53.143, lon: 8.214,  status: "gesucht" },
  { name: "Potsdam (HMU)",      lat: 52.396, lon: 13.058, status: "gesucht" },
  { name: "Regensburg",         lat: 49.013, lon: 12.101, status: "bewerbung" },
  { name: "Rostock",            lat: 54.092, lon: 12.099, status: "gesucht" },
  { name: "Tübingen",           lat: 48.521, lon: 9.057,  status: "bewerbung" },
  { name: "Ulm",                lat: 48.401, lon: 9.988,  status: "gesucht" },
  { name: "Witten/Herdecke",    lat: 51.443, lon: 7.335,  status: "bewerbung" },
  { name: "Würzburg",           lat: 49.791, lon: 9.953,  status: "gesucht" }
];
