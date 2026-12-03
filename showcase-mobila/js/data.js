/* Lucarna demo content. Swap this file to rebrand the showcase for a real company.
   Elevation specs: w/h in mm, parts = vertical divisions, t = opening type
   f fixed | t-l/t-r turn (hinge left/right) | tt-l/tt-r tilt-and-turn | k tilt | p top-hung
   s-l/s-r sliding | door-l/door-r entrance door. top = transom above a part, box = shutter box. */
window.LUC = {
  cats: [
    { id: 'all', ro: 'Toate', en: 'All' },
    { id: 'case', ro: 'Case', en: 'Houses' },
    { id: 'blocuri', ro: 'Apartamente și blocuri', en: 'Apartments' },
    { id: 'comercial', ro: 'Spații comerciale', en: 'Commercial' },
    { id: 'renovari', ro: 'Renovări', en: 'Renovations' }
  ],

  projects: [
    {
      id: 'cabana-moieciu', cat: 'case', year: 2024, place: 'Moieciu de Sus, Brașov', col: 'oak', uw: 0.78,
      name: { ro: 'Cabană în Moieciu de Sus', en: 'Cabin in Moieciu de Sus' },
      alt: { ro: 'Cabană din lemn luminată seara, cu fronton vitrat', en: 'Timber cabin lit up at dusk, with a glazed gable' },
      desc: { ro: 'Cabană din lemn la peste 1 000 m altitudine. Frontonul are 6 m lățime și e împărțit în panouri fixe, ca să țină la vânt și la zăpadă, iar ferestrele au folie de stejar pe ambele fețe.', en: 'A timber cabin above 1,000 m. The 6 m wide gable is split into fixed panels to cope with wind and snow, and the windows have an oak finish on both faces.' },
      sys: { ro: 'PVC 82 mm, 7 camere', en: 'PVC 82 mm, 7 chambers' },
      glass: { ro: 'Triplă, Low-E', en: 'Triple, low-E' },
      color: { ro: 'Stejar auriu pe ambele fețe', en: 'Golden oak on both faces' },
      fit: { ro: '3 zile', en: '3 days' },
      items: [
        { c: 'F1', n: 1, name: { ro: 'Fronton vitrat fix', en: 'Fixed glazed gable' }, s: { w: 6000, h: 3200, parts: [{ w: 1500, t: 'f' }, { w: 1500, t: 'f' }, { w: 1500, t: 'f' }, { w: 1500, t: 'f' }] } },
        { c: 'U1', n: 1, name: { ro: 'Ușă dublă spre terasă', en: 'Double door to the terrace' }, s: { w: 1800, h: 2300, parts: [{ w: 900, t: 't-l' }, { w: 900, t: 'tt-r' }] } },
        { c: 'F2', n: 8, name: { ro: 'Fereastră oscilobatantă', en: 'Tilt-and-turn window' }, s: { w: 1000, h: 1400, parts: [{ w: 1000, t: 'tt-r' }] } }
      ]
    },
    {
      id: 'vila-sanpetru', cat: 'case', year: 2025, place: 'Sânpetru, Brașov', col: '9005', uw: 0.9,
      name: { ro: 'Vila Sânpetru', en: 'Sânpetru villa' },
      alt: { ro: 'Vilă modernă la apus, cu parterul vitrat și uși glisante mari', en: 'Modern villa at dusk with a glazed ground floor and large sliding doors' },
      desc: { ro: 'Casă nouă cu parterul deschis spre grădină. Ușile glisante HST au 2,6 m înălțime și prag îngropat în pardoseală, iar la etaj am montat un colț vitrat fix, cu sticlă triplă.', en: 'A new house whose ground floor opens onto the garden. The lift-and-slide doors are 2.6 m tall with the threshold set flush into the floor, and upstairs we fitted a fixed, triple-glazed corner.' },
      sys: { ro: 'Aluminiu cu barieră termică, 75 mm', en: 'Thermally broken aluminium, 75 mm' },
      glass: { ro: 'Triplă, Low-E, securizată la parter', en: 'Triple, low-E, toughened on the ground floor' },
      color: { ro: 'Negru mat RAL 9005', en: 'Matt black RAL 9005' },
      fit: { ro: '4 zile', en: '4 days' },
      items: [
        { c: 'U1', n: 1, name: { ro: 'Ușă glisantă HST', en: 'Lift-and-slide door' }, s: { w: 5400, h: 2600, parts: [{ w: 2700, t: 'f' }, { w: 2700, t: 's-l' }] } },
        { c: 'U2', n: 1, name: { ro: 'Ușă glisantă HST, latura de est', en: 'Lift-and-slide door, east side' }, s: { w: 4200, h: 2600, parts: [{ w: 2100, t: 's-r' }, { w: 2100, t: 'f' }] } },
        { c: 'F1', n: 2, name: { ro: 'Vitraj fix în colț, etaj', en: 'Fixed corner glazing, upper floor' }, s: { w: 3600, h: 2400, parts: [{ w: 1200, t: 'f' }, { w: 1200, t: 'f' }, { w: 1200, t: 'f' }] } },
        { c: 'F2', n: 9, name: { ro: 'Fereastră oscilobatantă', en: 'Tilt-and-turn window' }, s: { w: 900, h: 1500, parts: [{ w: 900, t: 'tt-l' }] } }
      ]
    },
    {
      id: 'bloc-brasov', cat: 'blocuri', year: 2024, place: 'Brașov', col: '7016', uw: 1.1,
      name: { ro: 'Bloc de locuințe, Brașov', en: 'Apartment block, Brașov' },
      alt: { ro: 'Bloc de locuințe din cărămidă aparentă, cu ferestre antracit', en: 'Brick apartment block with anthracite windows' },
      desc: { ro: '186 de elemente pentru un bloc cu 42 de apartamente. Am livrat și montat pe etaje, în ritmul antreprenorului general, iar fiecare fereastră a plecat din fabrică etichetată cu apartamentul și golul ei.', en: '186 units for a 42-apartment block. We delivered and installed floor by floor at the main contractor’s pace, and every window left the factory labelled with its apartment and opening.' },
      sys: { ro: 'PVC 76 mm, 6 camere', en: 'PVC 76 mm, 6 chambers' },
      glass: { ro: 'Dublă, Low-E, cu argon', en: 'Double, low-E, argon filled' },
      color: { ro: 'Antracit RAL 7016 afară, alb în interior', en: 'Anthracite RAL 7016 outside, white inside' },
      fit: { ro: '6 săptămâni, pe etaje', en: '6 weeks, floor by floor' },
      items: [
        { c: 'F1', n: 96, name: { ro: 'Fereastră oscilobatantă', en: 'Tilt-and-turn window' }, s: { w: 1200, h: 1500, parts: [{ w: 1200, t: 'tt-l' }] } },
        { c: 'F2', n: 48, name: { ro: 'Fereastră cu două canate', en: 'Two-sash window' }, s: { w: 1800, h: 1500, parts: [{ w: 900, t: 't-l' }, { w: 900, t: 'tt-r' }] } },
        { c: 'U1', n: 42, name: { ro: 'Ușă de balcon', en: 'Balcony door' }, s: { w: 900, h: 2300, parts: [{ w: 900, t: 'tt-r' }] } }
      ]
    },
    {
      id: 'birouri-ghimbav', cat: 'comercial', year: 2023, place: 'Ghimbav, Brașov', col: 'other', uw: 1.1,
      name: { ro: 'Clădire de birouri, Ghimbav', en: 'Office building, Ghimbav' },
      alt: { ro: 'Clădire de birouri cu fațadă cortină din sticlă și aluminiu', en: 'Office building with a glass and aluminium curtain wall' },
      desc: { ro: 'Fațadă cortină de 1 400 m² pe trei laturi. Montanții și traversele au fost debitați și prelucrați în fabrică, așa că pe șantier doar am asamblat și am vitrat. Ferestrele de aerisire stau în rasterul fațadei, fără să-i strice liniile.', en: 'A 1,400 m² curtain wall on three sides. Mullions and transoms were cut and machined in the factory, so on site we only assembled and glazed. The opening vents sit inside the facade grid without breaking its lines.' },
      sys: { ro: 'Fațadă cortină din aluminiu, 50 mm', en: 'Aluminium curtain wall, 50 mm' },
      glass: { ro: 'Dublă, cu control solar', en: 'Double, solar control' },
      color: { ro: 'Gri RAL 9007', en: 'Grey RAL 9007' },
      fit: { ro: '9 săptămâni', en: '9 weeks' },
      items: [
        { c: 'P1', n: 212, name: { ro: 'Modul de fațadă', en: 'Facade module' }, s: { w: 1500, h: 3300, parts: [{ w: 1500, t: 'f', top: { h: 1100, t: 'f' } }] } },
        { c: 'F1', n: 64, name: { ro: 'Fereastră proiectantă în fațadă', en: 'Top-hung vent in the facade' }, s: { w: 1500, h: 1200, parts: [{ w: 1500, t: 'p' }] } },
        { c: 'U1', n: 2, name: { ro: 'Ușă dublă de acces', en: 'Double entrance door' }, s: { w: 2000, h: 2600, parts: [{ w: 1000, t: 't-l' }, { w: 1000, t: 't-r' }] } }
      ]
    },
    {
      id: 'sibiu-istoric', cat: 'renovari', year: 2023, place: 'Sibiu', col: 'other', uw: 1.1,
      name: { ro: 'Clădire istorică, Sibiu', en: 'Historic building, Sibiu' },
      alt: { ro: 'Fațadă istorică gri închis cu ferestre înalte, arcuite', en: 'Dark grey historic facade with tall arched windows' },
      desc: { ro: 'Am înlocuit 42 de ferestre degradate într-o clădire din zona protejată. Profilul, împărțirea și arcul au fost copiate după ferestrele vechi și avizate de Direcția Județeană pentru Cultură înainte de producție.', en: 'We replaced 42 worn-out windows in a building inside the protected zone. The profile, divisions and arch were copied from the old windows and approved by the county heritage office before production.' },
      sys: { ro: 'Lemn stratificat de molid, 78 mm', en: 'Laminated spruce, 78 mm' },
      glass: { ro: 'Dublă, cu șprosuri aplicate', en: 'Double, with applied glazing bars' },
      color: { ro: 'Gri grafit, lazură mată', en: 'Graphite grey, matt stain' },
      fit: { ro: '5 săptămâni, în trei etape', en: '5 weeks, in three stages' },
      items: [
        { c: 'F1', n: 28, name: { ro: 'Fereastră dublă cu supralumină', en: 'Double casement with fanlight' }, s: { w: 1100, h: 2200, parts: [{ w: 550, t: 't-l', top: { h: 560, t: 'f' } }, { w: 550, t: 'tt-r', top: { h: 560, t: 'f' } }] } },
        { c: 'F2', n: 14, name: { ro: 'Fereastră dublă, ultimul etaj', en: 'Double casement, top floor' }, s: { w: 1100, h: 1600, parts: [{ w: 550, t: 't-l' }, { w: 550, t: 'tt-r' }] } }
      ]
    },
    {
      id: 'apartament-constanta', cat: 'blocuri', year: 2025, place: 'Constanța', col: '9005', uw: 1.3,
      name: { ro: 'Apartament cu vedere la mare, Constanța', en: 'Sea-view apartment, Constanța' },
      alt: { ro: 'Balcon cu uși glisante negre și vedere spre mare', en: 'Balcony with black sliding doors and a view of the sea' },
      desc: { ro: 'Am înlocuit ferestrele vechi ale unui apartament de la etajul 9 cu glisante din aluminiu cu montanți subțiri. Profilele au vopsire pentru zone de coastă, care rezistă la aerul sărat.', en: 'We replaced the old windows of a 9th-floor apartment with slim aluminium sliders. The profiles have a coastal-grade powder coat that stands up to salt air.' },
      sys: { ro: 'Aluminiu glisant cu barieră termică', en: 'Thermally broken aluminium sliders' },
      glass: { ro: 'Dublă, securizată, control solar', en: 'Double, toughened, solar control' },
      color: { ro: 'Negru RAL 9005, pentru zone de coastă', en: 'Black RAL 9005, coastal grade' },
      fit: { ro: '1 zi', en: '1 day' },
      items: [
        { c: 'U1', n: 1, name: { ro: 'Glisantă cu trei panouri', en: 'Three-panel slider' }, s: { w: 4200, h: 2400, parts: [{ w: 1400, t: 's-r' }, { w: 1400, t: 'f' }, { w: 1400, t: 's-l' }] } },
        { c: 'F1', n: 3, name: { ro: 'Fereastră cu două canate', en: 'Two-sash window' }, s: { w: 1600, h: 1500, parts: [{ w: 800, t: 't-l' }, { w: 800, t: 'tt-r' }] } },
        { c: 'U2', n: 1, name: { ro: 'Ușă de balcon', en: 'Balcony door' }, s: { w: 800, h: 2300, parts: [{ w: 800, t: 'tt-l' }] } }
      ]
    },
    {
      id: 'loft-cluj', cat: 'renovari', year: 2024, place: 'Cluj-Napoca', col: '9005', uw: 1.2,
      name: { ro: 'Loft într-o fostă fabrică, Cluj-Napoca', en: 'Loft in a former factory, Cluj-Napoca' },
      alt: { ro: 'Spațiu gol cu ferestre înalte cu rame negre și traverse', en: 'Empty room with tall black-framed windows and transoms' },
      desc: { ro: 'Ferestrele industriale din oțel nu mai puteau fi recondiționate. Le-am refăcut în aluminiu cu montanți îngustați, păstrând împărțirea originală, iar ochiurile de sus se rabatează pentru aerisire.', en: 'The steel factory windows were beyond repair. We rebuilt them in aluminium with slimmed-down mullions, keeping the original divisions, and the top lights tilt in for ventilation.' },
      sys: { ro: 'Aluminiu 65 mm, montanți de 50 mm', en: 'Aluminium 65 mm, 50 mm mullions' },
      glass: { ro: 'Dublă, Low-E', en: 'Double, low-E' },
      color: { ro: 'Negru texturat RAL 9005', en: 'Textured black RAL 9005' },
      fit: { ro: '2 zile', en: '2 days' },
      items: [
        { c: 'F1', n: 6, name: { ro: 'Fereastră industrială cu ochiuri rabatabile', en: 'Factory window with tilting top lights' }, s: { w: 3000, h: 2700, parts: [{ w: 1000, t: 'f', top: { h: 700, t: 'k' } }, { w: 1000, t: 'f', top: { h: 700, t: 'f' } }, { w: 1000, t: 'f', top: { h: 700, t: 'k' } }] } },
        { c: 'U1', n: 1, name: { ro: 'Ușă spre terasă', en: 'Door to the terrace' }, s: { w: 1000, h: 2700, parts: [{ w: 1000, t: 't-r', top: { h: 700, t: 'f' } }] } }
      ]
    },
    {
      id: 'pavilion-poiana', cat: 'comercial', year: 2024, place: 'Poiana Brașov', col: '7016', uw: 1.0,
      name: { ro: 'Restaurant, Poiana Brașov', en: 'Restaurant, Poiana Brașov' },
      alt: { ro: 'Restaurant din cărămidă cu fațadă vitrată spre o terasă pavată', en: 'Brick restaurant with a glazed front facing a paved terrace' },
      desc: { ro: 'Fațada dinspre terasă e vitrată pe toată înălțimea. Vara, glisantele cu patru panouri se deschid aproape complet, iar iarna sticla triplă ține căldura în sală.', en: 'The terrace side is glazed full height. In summer the four-panel sliders open almost completely; in winter the triple glazing keeps the dining room warm.' },
      sys: { ro: 'Aluminiu 75 mm cu barieră termică', en: 'Thermally broken aluminium, 75 mm' },
      glass: { ro: 'Triplă, securizată', en: 'Triple, toughened' },
      color: { ro: 'Antracit RAL 7016', en: 'Anthracite RAL 7016' },
      fit: { ro: '4 zile, în extrasezon', en: '4 days, off-season' },
      items: [
        { c: 'U1', n: 2, name: { ro: 'Glisantă cu patru panouri', en: 'Four-panel slider' }, s: { w: 6400, h: 2700, parts: [{ w: 1600, t: 's-r' }, { w: 1600, t: 'f' }, { w: 1600, t: 'f' }, { w: 1600, t: 's-l' }] } },
        { c: 'F1', n: 1, name: { ro: 'Fronton vitrat', en: 'Glazed gable' }, s: { w: 6400, h: 1800, parts: [{ w: 1600, t: 'f' }, { w: 1600, t: 'f' }, { w: 1600, t: 'f' }, { w: 1600, t: 'f' }] } },
        { c: 'U2', n: 1, name: { ro: 'Ușă de intrare', en: 'Entrance door' }, s: { w: 1100, h: 2300, parts: [{ w: 1100, t: 'door-l' }] } }
      ]
    },
    {
      id: 'case-floresti', cat: 'case', year: 2025, place: 'Florești, Cluj', col: '7016', uw: 0.9,
      name: { ro: 'Case înșiruite, Florești', en: 'Terraced houses, Florești' },
      alt: { ro: 'Case înșiruite albe, cu ferestre mari antracit și balcoane', en: 'White terraced houses with large anthracite windows and balconies' },
      desc: { ro: 'Patru case identice pentru același dezvoltator. Toate ferestrele au rulouri exterioare cu motor, cu caseta ascunsă în termoizolație.', en: 'Four identical houses for one developer. Every window has a motorised external shutter with its box hidden in the insulation.' },
      sys: { ro: 'PVC 76 mm, 6 camere', en: 'PVC 76 mm, 6 chambers' },
      glass: { ro: 'Triplă, Low-E', en: 'Triple, low-E' },
      color: { ro: 'Antracit RAL 7016 afară, alb în interior', en: 'Anthracite RAL 7016 outside, white inside' },
      fit: { ro: '8 zile pentru toate patru', en: '8 days for all four' },
      items: [
        { c: 'F1', n: 32, name: { ro: 'Fereastră cu rulou exterior', en: 'Window with external shutter' }, s: { w: 1200, h: 1400, box: 250, parts: [{ w: 1200, t: 'tt-l' }] } },
        { c: 'F2', n: 16, name: { ro: 'Fereastră dublă cu rulou', en: 'Two-sash window with shutter' }, s: { w: 2000, h: 1400, box: 250, parts: [{ w: 1000, t: 't-l' }, { w: 1000, t: 'tt-r' }] } },
        { c: 'U1', n: 8, name: { ro: 'Ușă de terasă cu rulou', en: 'Terrace door with shutter' }, s: { w: 900, h: 2300, box: 250, parts: [{ w: 900, t: 'tt-r' }] } }
      ]
    }
  ],

  products: [
    {
      name: { ro: 'Ferestre din PVC', en: 'PVC windows' },
      text: { ro: 'Profile de 76 și 82 mm, cu 6 sau 7 camere. Sticlă dublă sau triplă și orice decor din paletarul de folii.', en: 'Profiles of 76 and 82 mm with 6 or 7 chambers. Double or triple glazing and any finish from the foil range.' },
      spec: { ro: 'Uw de la 0,78 W/m²K', en: 'Uw from 0.78 W/m²K' },
      s: { w: 1500, h: 1500, parts: [{ w: 750, t: 't-l' }, { w: 750, t: 'tt-r' }] }
    },
    {
      name: { ro: 'Ferestre din aluminiu', en: 'Aluminium windows' },
      text: { ro: 'Montanți subțiri pentru suprafețe mari de sticlă, cu barieră termică și vopsire în orice culoare RAL.', en: 'Slim frames for large areas of glass, thermally broken and powder coated in any RAL colour.' },
      spec: { ro: 'Uw de la 1,0 W/m²K', en: 'Uw from 1.0 W/m²K' },
      s: { w: 1200, h: 2400, parts: [{ w: 1200, t: 'f', top: { h: 800, t: 'k' } }] }
    },
    {
      name: { ro: 'Uși glisante HST', en: 'Lift-and-slide doors' },
      text: { ro: 'Panoul se ridică de pe garnituri și culisează ușor, chiar dacă are 300 kg. Pragul rămâne la nivelul pardoselii.', en: 'The panel lifts off its seals and glides easily, even at 300 kg. The threshold stays level with the floor.' },
      spec: { ro: 'Până la 6,5 m lățime', en: 'Up to 6.5 m wide' },
      s: { w: 3600, h: 2400, parts: [{ w: 1800, t: 'f' }, { w: 1800, t: 's-l' }] }
    },
    {
      name: { ro: 'Uși de intrare', en: 'Front doors' },
      text: { ro: 'Panouri din aluminiu cu miez izolant, închidere în trei puncte și cititor de amprentă la cerere.', en: 'Insulated aluminium panels, three-point locking and an optional fingerprint reader.' },
      spec: { ro: 'Ud de la 0,8 W/m²K', en: 'Ud from 0.8 W/m²K' },
      s: { w: 1400, h: 2300, parts: [{ w: 1000, t: 'door-l' }, { w: 400, t: 'f' }] }
    },
    {
      name: { ro: 'Rulouri exterioare', en: 'External shutters' },
      text: { ro: 'Lamele din aluminiu umplute cu spumă poliuretanică, acționate manual sau cu motor și telecomandă.', en: 'Foam-filled aluminium slats, operated by hand or by motor and remote.' },
      spec: { ro: 'Casetă aparentă sau ascunsă', en: 'Surface or concealed box' },
      s: { w: 1200, h: 1400, box: 250, shutter: 0.36, parts: [{ w: 1200, t: 'tt-l' }] }
    },
    {
      name: { ro: 'Închideri de terase', en: 'Terrace enclosures' },
      text: { ro: 'Panouri de sticlă securizată pe șine, fără profile verticale. Se strâng complet într-o parte când vrei terasa deschisă.', en: 'Toughened glass panels on tracks with no vertical frames. They stack fully to one side when you want the terrace open.' },
      spec: { ro: 'Sticlă securizată de 10 mm', en: '10 mm toughened glass' },
      s: { w: 4000, h: 2300, frameless: true, parts: [{ w: 1000, t: 's-r' }, { w: 1000, t: 's-r' }, { w: 1000, t: 's-l' }, { w: 1000, t: 's-l' }] }
    }
  ],

  ui: {
    docTitle: { ro: 'Lucarna, ferestre și uși · concept by Maquette', en: 'Lucarna, windows and doors · concept by Maquette' },
    units: { ro: 'elemente', en: 'units' },
    unitsT: { ro: 'Elemente', en: 'Units' },
    sys: { ro: 'Sistem', en: 'System' },
    glass: { ro: 'Sticlă', en: 'Glazing' },
    color: { ro: 'Culoare', en: 'Colour' },
    fit: { ro: 'Montaj', en: 'Installation' },
    quote: { ro: 'Cere ofertă', en: 'Get a quote' },
    quoteNote: { ro: 'Menționăm proiectul în cererea ta.', en: 'We add this project to your request.' },
    sched: { ro: 'Fișa de tâmplărie', en: 'Window schedule' },
    schedNote: { ro: 'Desene la aceeași scară, vedere din exterior, cote în milimetri.', en: 'Drawn to one scale, seen from outside, sizes in millimetres.' },
    pcs: { ro: 'buc.', en: 'pcs' },
    count: { ro: '{i} din {n}', en: '{i} of {n}' },
    similar: { ro: 'Mă interesează o lucrare asemănătoare cu proiectul „{p}”.', en: 'I’m interested in something similar to the “{p}” project.' },
    copied: { ro: 'Copiat. Îl poți lipi într-un email sau mesaj.', en: 'Copied. You can paste it into an email or message.' },
    copyFail: { ro: 'Nu am putut copia automat. Selectează textul de mai sus.', en: 'Could not copy automatically. Select the text above instead.' }
  },

  en: {
    'skip': 'Skip to projects',
    'nav.work': 'Projects', 'nav.products': 'Products', 'nav.process': 'How we work', 'nav.about': 'About', 'nav.contact': 'Contact',
    'lang.label': 'Language', 'cta.quote': 'Get a quote', 'menu': 'Menu', 'cta.work': 'See our projects',
    'hero.title': 'Windows and doors made to measure in Brașov',
    'hero.lead': 'We make PVC and aluminium windows and doors, fit them with our own crews and stand behind them for ten years.',
    'hero.alt': 'Sânpetru villa at dusk: a glazed ground floor with sliding doors and a glazed corner upstairs',
    'tb.project': 'Project', 'tb.year': 'Year', 'tb.scale': 'Units',
    'tb.l1': 'Aluminium lift-and-slide door, 5\u00A0400\u00A0× 2\u00A0600',
    'tb.l2': 'Fixed corner glazing upstairs, triple glazed',
    'tb.link': 'Open the project sheet',
    'work.title': 'Projects from the last three years',
    'work.lead': 'New houses, apartment blocks, offices and historic facades. Open a project to see which windows we fitted, with sizes and quantities.',
    'work.filter': 'Filter projects', 'work.noscript': 'Turn on JavaScript to see the portfolio.',
    'prod.title': 'What we make',
    'prod.lead': 'The drawings share one scale, so you can see how large each element can get next to an ordinary window.',
    'proc.title': 'From survey to installation',
    'proc.lead': 'One contact person from the first visit to handover. The timings below are typical for a house.',
    'proc.d1': 'within 3 working days', 'proc.t1': 'We measure on site',
    'proc.p1': 'We check every opening with a laser and talk through the options there and then. Within Brașov county the visit is free.',
    'proc.d2': 'within 48 hours', 'proc.t2': 'You get an itemised quote',
    'proc.p2': 'Every unit has a drawing, sizes, profile, glass and price. Installation is included, with no extras added on site.',
    'proc.d3': '3–5 weeks', 'proc.t3': 'We build it in Brașov',
    'proc.p3': 'Profiles are cut, welded and fitted with hardware in our own plant. We send you photos when the order is ready to ship.',
    'proc.d4': '1–3 days', 'proc.t4': 'We install to RAL guidelines',
    'proc.p4': 'Each opening is sealed in three layers: inner tape, foam and outer membrane. We take the rubble away with us.',
    'proc.d5': '10 years', 'proc.t5': 'We stay under warranty',
    'proc.p5': 'Ten years on profiles, five on hardware. After the first year we come back to adjust the hardware, free of charge.',
    'about.title': 'A small factory with its own installation crews',
    'about.p1': 'Lucarna started in 2009 as a PVC joinery workshop. We have since added aluminium and laminated timber, but kept the first rule: whoever measures is also responsible for the fitting.',
    'about.p2': 'We do not use subcontractors. Our fitters are employees, trained on the systems we make, and they arrive in the same van on every job.',
    'about.k1': 'Production', 'about.v1': '2,400 m² plant in Brașov',
    'about.k2': 'Team', 'about.v2': '38 people, 14 of them fitters',
    'about.k3': 'Systems', 'about.v3': 'PVC 76 and 82 mm, aluminium 65 and 75 mm, laminated timber 78 mm',
    'about.k4': 'Where we fit', 'about.v4': 'Brașov, Sibiu, Covasna and Prahova; larger projects anywhere in Romania',
    'ct.title': 'Get a quote',
    'ct.lead': 'Tell us what you need. We call back the same working day to book the survey.',
    'ct.phone': 'Phone', 'ct.show': 'Showroom and factory', 'ct.addr': 'Bartolomeu industrial area, Brașov',
    'ct.hours': 'Opening hours', 'ct.hoursv': 'Mon–Fri 8–17, Sat 9–13',
    'f.name': 'Name', 'e.name': 'Tell us your name.',
    'f.tel': 'Phone', 'e.tel': 'Add a phone number so we can call you.',
    'f.mail': 'Email', 'f.opt': 'optional', 'e.mail': 'This email address looks incomplete.',
    'f.city': 'Where the job is', 'f.kind': 'Type of job',
    'k.case': 'New house', 'k.renovari': 'Renovation', 'k.blocuri': 'Apartment or block', 'k.comercial': 'Commercial space',
    'f.need': 'What you need',
    'n.win': 'Windows', 'n.door': 'Front door', 'n.slide': 'Sliding doors', 'n.shut': 'Shutters', 'n.terr': 'Terrace enclosure',
    'f.color': 'Profile colour',
    'c.white': 'White', 'c.anth': 'Anthracite 7016', 'c.oak': 'Golden oak', 'c.black': 'Black 9005', 'c.other': 'Other RAL colour',
    'f.count': 'Roughly how many units', 'f.msg': 'Details',
    'f.msgph': 'For example: 6 windows on the ground floor and a sliding door to the garden; the openings are ready.',
    'f.files': 'Plans or photos', 'f.drop': 'Choose files or drop them here. PDF, JPG, PNG or DWG.',
    'f.ok': 'I agree to be contacted about this request.', 'e.ok': 'Tick the box, otherwise we cannot contact you.',
    'f.send': 'Send request',
    's.title': 'Your request is ready',
    's.note': 'This is a demo site, so the form does not send data anywhere. On the live site, the request goes straight to the sales office.',
    's.copy': 'Copy request', 's.edit': 'Edit request',
    'foot.line': 'PVC, aluminium and laminated timber windows and doors. Made and fitted from Brașov.',
    'foot.nav': 'Footer',
    'foot.demo': 'Demo site: the company, projects and contact details are fictional. Photos from Unsplash.',
    'd.prev': 'Previous project', 'd.next': 'Next project', 'd.close': 'Close'
  }
};
