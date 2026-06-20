import type { CampsiteConfig } from "../types";

const IMG = "/campsites/campingtulln";

const campingtulln: CampsiteConfig = {
  name: "Donaupark Camping Tulln",
  shortName: "Donaupark",
  slug: "campingtulln",
  ort: "Tulln an der Donau",
  region: "Niederösterreich",
  brandKind: "Camping",
  see: "Aubad",
  regionLong: "Tulln an der Donau · Niederösterreich · Österreich",

  heroVariant: "center",

  claim: "Im Radparadies direkt an der Donau",
  claimEmphasis: "an der Donau",
  emailDetail: "euer eigenes Naturfreibad gleich neben dem Platz",
  intro:
    "Du campst direkt am Donauradweg, mitten im Grünen und doch nah an Wien und der Wachau — 120 Stellplätze auf 100.000 m², mit eigenem Naturfreibad und kurzen Wegen zu Wein, Rad und Stadt.",

  logo: { src: `${IMG}/logo.png`, alt: "Donaupark Camping Tulln Logo" },

  statement: {
    text: "Du liegst direkt am Donauradweg — und das Aubad nebenan ist für Gäste gratis.",
    emphasis: "direkt am Donauradweg",
  },

  pillars: [
    { title: "Mitten im Grünen an der Donau", text: "100.000 m² parkartiges Gelände zwischen Donau, Wachau und Wien — und doch nur Minuten vom Stadtzentrum.", image: { src: `${IMG}/luftaufnahme.webp`, alt: "Luftaufnahme: Mobilheime unter hohem Baumbestand am Donaupark Camping Tulln" } },
    { title: "Ein Paradies für Radfahrer", text: "Der Donauradweg führt direkt am Platz vorbei — beste Ausgangslage für Touren ins Tullnerfeld und die Wachau.", image: { src: `${IMG}/donauradweg.webp`, alt: "Donauradweg direkt am Campingplatz Tulln" } },
    { title: "Eigenes Naturfreibad Aubad", text: "Der naturbelassene Badesee grenzt direkt an den Platz und ist für unsere Gäste gratis zugänglich.", image: { src: `${IMG}/aubad-see.webp`, alt: "Naturbadesee Aubad neben dem Donaupark Camping Tulln" } },
  ],

  usps: ["Direkt am Donauradweg", "Naturfreibad gratis", "WLAN & TV gratis", "Hunde willkommen", "Rad- & E-Bike-Verleih"],

  trust: {
    heading: "Donau, Rad und Naturbad an einem Platz",
    headingEmphasis: "Naturbad",
    intro: "Ein ÖAMTC-Campingplatz für Radler und Familien: 120 Stellplätze unter altem Baumbestand, ein eigenes Naturfreibad gleich nebenan und kurze Wege nach Wien, in die Wachau und zu den Heurigen des Tullnerfeldes.",
  },

  awards: [],

  saison: { von: "März", bis: "Oktober" },

  hero: {
    aerial: { src: `${IMG}/hero-aubad.webp`, alt: "Luftaufnahme: Naturbadesee Aubad am Donaupark Camping Tulln" },
  },

  breather: {
    image: { src: `${IMG}/park.webp`, alt: "Parkartige Gartenanlage am Donaupark Camping Tulln" },
    line: "100.000 m² Grün und hoher Baumbestand — Raum zum Durchatmen.",
  },

  camping: {
    heading: "Camping unter alten Bäumen",
    intro: "Du findest 120 Stellplätze auf weitläufigen 100.000 m², eine große Zeltwiese, Strom und WLAN überall — und alles, was ein entspannter Campingtag braucht.",
    features: [
      { title: "Stellplätze unter Bäumen", text: "Schattige und sonnige Plätze unter hohem Baumbestand — jeder mit Stromanschluss und CEE-Normsteckdose.", image: { src: `${IMG}/stellplaetze.webp`, alt: "Stellplätze unter Bäumen am Donaupark Camping Tulln" } },
      { title: "Rezeption & Frühstücksshop", text: "An der Rezeption findest du den Frühstücksshop ab 7:30 Uhr und alle Infos für deinen Tag am Platz.", image: { src: `${IMG}/rezeption.webp`, alt: "Rezeption des Donaupark Camping Tulln" } },
      { title: "Restaurant Taverne2", text: "Die Taverne2 verwöhnt dich mit regionaler Küche und einem lauschigen Gastgarten direkt am Platz.", image: { src: `${IMG}/taverne-garten.webp`, alt: "Gastgarten der Taverne2 am Donaupark Camping Tulln" } },
      { title: "Große Zeltwiese", text: "Viel Platz zum Zelten auf der weiten Wiese — Raum zum Spielen, Grillen und Durchatmen im Grünen.", image: { src: `${IMG}/zeltwiese.webp`, alt: "Große Zeltwiese am Donaupark Camping Tulln" } },
      { title: "Rad- & E-Bike-Verleih", text: "Räder und E-Bikes mietest du direkt am Platz — perfekt für den Start auf den Donauradweg.", image: { src: `${IMG}/ebike-verleih.webp`, alt: "Rad- und E-Bike-Verleih am Donaupark Camping Tulln" } },
      { title: "Lounge zum Verweilen", text: "Gemütliche Lounge-Ecken mit weichen Polstern laden zum Ausklang nach einem langen Radtag ein.", image: { src: `${IMG}/taverne-schmankerl.webp`, alt: "Überdachte Lounge-Sitzecke mit weichen Polstern am Donaupark Camping Tulln" } },
    ],
  },

  mobilheime: {
    heading: "Komfort-Mobilheime am Platz",
    intro: "Unsere 17 modern ausgestatteten Mobilheime bieten auf 35 bis 40 m² zwei Schlafräume, zwei Bäder, eine voll ausgestattete Küche und eine große Terrasse.",
    items: [
      {
        name: "Komfort-Mobilheim",
        kind: "bis zu 4 Schlafplätze",
        text: "Helle, moderne Einrichtung mit Sitzecke, voll ausgestatteter Küche und großer überdachter Terrasse.",
        image: { src: `${IMG}/mobilheim-aussen.webp`, alt: "Komfort-Mobilheim am Donaupark Camping Tulln" },
        priceFrom: 110,
        features: ["2 Schlafräume", "2 Bäder & WC", "Voll ausgestattete Küche", "Große Terrasse"],
      },
    ],
  },

  kinder: {
    heading: "Am Aubad wird Kindern nie langweilig",
    intro: "Wasserspielplatz, Abenteuerschiff und der flache Badesee — am Aubad können Kinder den ganzen Tag draußen sein.",
    features: [
      { title: "Wasserspielplatz am Aubad", text: "Sprudelnde Fontänen und ein Wasserspielplatz direkt am Badesee — hier wird geplanscht, bis die Sonne untergeht.", image: { src: `${IMG}/wasserspielplatz.webp`, alt: "Wasserspielplatz am Aubad neben dem Donaupark Camping Tulln" } },
      { title: "Abenteuerschiff am Ufer", text: "Das hölzerne Spielschiff Arche Noah am Seeufer lädt zu Stunden voller Klettern und Entdecken ein.", image: { src: `${IMG}/spielschiff.webp`, alt: "Spielschiff Arche Noah am Aubad in Tulln" } },
    ],
  },

  aktivitaeten: {
    heading: "Wein, Wien und Wachau in Reichweite",
    intro: "Per Rad in die Wachau, mit dem Zug nach Wien, Weinverkostung in den Kellergassen oder Padel direkt am Platz — von hier aus erlebst du Niederösterreich.",
    items: [
      { title: "Wein & Kellergassen", text: "Österreichs größtes Weinbaugebiet — verkoste den Wein in den Kellergassen des Tullnerfeldes.", image: { src: `${IMG}/wein.webp`, alt: "Weinverkostung in den Kellergassen des Tullnerfeldes" } },
      { title: "Wien mit dem Zug", text: "Der Bahnhof Tulln liegt nur 800 m entfernt — mit der direkten Zugverbindung bist du schnell mitten in Wien.", image: { src: `${IMG}/wien.webp`, alt: "Ausflug nach Wien, Schönbrunn Gloriette" } },
      { title: "Die Garten Tulln", text: "Die Blumenstadt Tulln mit Garten Tulln, Baumwipfelweg und Wochenmarkt ist nur eine kurze Radtour entfernt.", image: { src: `${IMG}/garten-tulln.webp`, alt: "Die Garten Tulln nahe dem Campingplatz" } },
      { title: "Padel am Platz", text: "Drei neue Padel-Courts mit Schlägerverleih sorgen direkt am Gelände für sportlichen Spielspaß für jedermann.", image: { src: `${IMG}/padel.webp`, alt: "Padel-Court am Donaupark Camping Tulln" } },
    ],
  },

  anreise: {
    heading: "Dein Weg nach Tulln",
    modes: [
      { title: "Mit dem Auto", text: "Tipp von Westen: über die A1 auf die S33, dann über die Donaubrücke Traismauer und die S5 nach Tulln." },
      { title: "Mit der Bahn", text: "Direkte Zugverbindung bis Tulln — der Bahnhof liegt rund 800 m vom Campingplatz entfernt." },
      { title: "Mit dem Rad", text: "Der Donauradweg führt direkt am Platz vorbei — ideal für die Anreise auf zwei Rädern." },
    ],
  },

  galerie: {
    heading: "Eindrücke vom Donaupark",
    headingEmphasis: "Donaupark",
    intro: "Vom hellen Mobilheim über die Taverne bis zur Gartenanlage — ein paar Eindrücke von deinem Platz an der Donau.",
    tag: "Saison März bis Oktober",
    moreCount: 24,
    images: [
      { src: `${IMG}/mobilheim-wohnen.webp`, alt: "Heller Wohnraum im Komfort-Mobilheim" },
      { src: `${IMG}/lounge.webp`, alt: "Regionale Schmankerl-Platte in der Taverne2" },
      { src: `${IMG}/garten-flora.webp`, alt: "Blühende Gartenanlage am Donaupark Camping Tulln" },
      { src: `${IMG}/baeume-weg.webp`, alt: "Schattenplätze unter alten Bäumen am Platz" },
    ],
  },

  booking: {
    heading: "Sichere dir deinen Platz an der Donau",
    headingEmphasis: "an der Donau",
    intro: "Wähle Zeitraum und Personen — das Team vom Donaupark meldet sich persönlich mit deiner Verfügbarkeit.",
    pricesArePlaceholder: false,
    priceNote: "Stellplatz Nebensaison: Platz € 11 + 2 Erwachsene (je € 12) + Strom € 5; Mobilheim ab € 110/Tag — zzgl. Ortstaxe € 2,60 ab 15 J. Stand Saison 2026, bitte bestätigen.",
    highlight: { title: "Naturfreibad inklusive", text: "Gratis-Eintritt ins Aubad für alle Campinggäste." },
    categories: [
      { id: "stellplatz", label: "Stellplatz", perNight: 40, perExtraGuest: 12 },
      { id: "mobilheim", label: "Komfort-Mobilheim", perNight: 110, perExtraGuest: 12 },
    ],
  },

  kontakt: {
    tel: "+43 2272 65200",
    telHref: "tel:+43227265200",
    mail: "camptulln@oeamtc.at",
    facebook: "http://www.facebook.com/DonauparkCampingTulln",
    adresse: "Donaulände 76 · 3430 Tulln an der Donau · Niederösterreich",
    coords: { lat: 48.33257, lng: 16.07193 },
  },

  languages: ["DE", "EN"],

  nav: [
    { label: "Camping", href: "#camping", children: [
      { label: "Stellplätze", href: "#camping" },
      { label: "Mobilheime", href: "#mobilheime" },
    ]},
    { label: "Aktiv & Familie", href: "#aktivitaeten", children: [
      { label: "Aktivitäten", href: "#aktivitaeten" },
      { label: "Kinder", href: "#kinder" },
    ]},
    { label: "Galerie", href: "#galerie" },
    { label: "Preise & Lage", href: "#booking", children: [
      { label: "Preise", href: "#booking" },
      { label: "Anreise", href: "#anreise" },
    ]},
  ],
};

export default campingtulln;
