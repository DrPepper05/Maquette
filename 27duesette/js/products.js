// Demo catalogue. Names, prices and copy are placeholders to be replaced with the atelier's real data.
window.PRODUCTS = [
  {
    id: "notte", neck: "v", name: "Notte", color: "Negru", family: "negru", swatch: "#1d1b1a", price: 349,
    neckline: "Decolteu în V adânc, cu umeri ascuțiți",
    blurb: "Linie sculptată, decolteu în V tăiat adânc și margini ascuțite care alungesc silueta. Se poartă cu un pantalon drept sau peste o fustă de satin.",
    img: "assets/img/notte.jpg", tag: "Cel mai cerut"
  },
  {
    id: "dama-bianca", neck: "v", name: "Dama Bianca", color: "Alb satinat", family: "alb", swatch: "#f3f1ec", price: 389,
    neckline: "Decolteu cu crestătură în V, margini arhitecturale",
    blurb: "Corsetul din campania noastră: satin alb, decolteu cu crestătură în V și o talie strânsă pe 12 balene. Arată la fel de bine cu fusta cu slit ca și cu un jeans.",
    img: "assets/img/look-front.jpg", gallery: ["assets/img/look-front.jpg", "assets/img/look-side.jpg"], tag: "Nou"
  },
  {
    id: "allacciata", neck: "v", name: "Allacciata", color: "Alb", family: "alb", swatch: "#efede8", price: 329,
    neckline: "Decolteu în V cu șnur frontal",
    blurb: "Șnur frontal cu capse argintii, pe care îl strângi exact cât vrei. Cel mai jucăuș model din colecție.",
    img: "assets/img/allacciata.jpg"
  },
  {
    id: "perla", neck: "inima", name: "Perla", color: "Ivoire", family: "alb", swatch: "#ece8df", price: 319,
    neckline: "Decolteu în inimă, cu margine festonată",
    blurb: "Decolteu în inimă cu margine ușor festonată și terminație în colț pe șolduri. Ales des de mirese pentru petrecerea de după.",
    img: "assets/img/perla.jpg"
  },
  {
    id: "cipria", neck: "inima", name: "Cipria", color: "Nude", family: "culori", swatch: "#d8b894", price: 329,
    neckline: "Decolteu în inimă, cupe cusute",
    blurb: "Cupe cusute pe balene vizibile și un vârf în V la talie. Nuanța pudrei se pierde pe piele, ca o a doua siluetă.",
    img: "assets/img/cipria.jpg"
  },
  {
    id: "rosa", neck: "v", name: "Rosa", color: "Roz", family: "culori", swatch: "#eeb3c4", price: 309,
    neckline: "Decolteu drept cu crestătură în V",
    blurb: "Roz bombon, crestătură în V și un tiv în valuri care cade peste șolduri. Pentru zilele în care vrei să fii văzută.",
    img: "assets/img/rosa.jpg"
  },
  {
    id: "nera", neck: "balconette", name: "Nera", color: "Negru", family: "negru", swatch: "#232120", price: 339,
    neckline: "Bustieră cu cupe balconette",
    blurb: "Cupe balconette pe sârmă și o talie scurtă, de purtat cu talie înaltă. Susținere reală, fără bretele.",
    img: "assets/img/nera.jpg"
  },
  {
    id: "avorio", neck: "drept", name: "Avorio", color: "Alb", family: "alb", swatch: "#f2f0eb", price: 349,
    neckline: "Decolteu drept, basque lung",
    blurb: "Basque lung care coboară în vârf sub talie și alungește bustul. Balene drepte, structură fermă.",
    img: "assets/img/avorio.jpg"
  },
  {
    id: "cacao", neck: "drept", name: "Cacao", color: "Ciocolatiu satinat", family: "culori", swatch: "#7a4a2c", price: 339,
    neckline: "Decolteu drept, tiv evazat",
    blurb: "Satin ciocolatiu cu luciu cald și un tiv evazat ca o lalea. Arată spectaculos la lumina serii.",
    img: "assets/img/cacao.jpg"
  },
  {
    id: "rubino", neck: "drept", name: "Rubino", color: "Roșu", family: "culori", swatch: "#b3161f", price: 329,
    neckline: "Decolteu drept, tiv cu vârfuri",
    blurb: "Roșu aprins, decolteu drept și un tiv cu vârfuri pe șolduri. Un singur accesoriu: rujul.",
    img: "assets/img/rubino.jpg"
  }
];

window.SIZES = ["XS", "S", "M", "L", "XL"];
window.formatLei = (n) => `${n.toLocaleString("ro-RO")} lei`;
