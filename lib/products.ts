import { Product } from "./types";

export const products: Product[] = [
  {
    slug: "marigold-static-low-tide-radio",
    catalogNo: "SH-001",
    title: "Low Tide Radio",
    artistOrBrand: "Marigold Static",
    category: "vinyl",
    price: 1899,
    year: 2019,
    format: '12" LP, 180g',
    description:
      "Debut full-length from Marigold Static, recorded in a converted boathouse over one low winter. Six songs about staying in a town after everyone else leaves it.",
    specs: [
      { label: "Format", value: '12" LP, 180g' },
      { label: "Pressing", value: "First repress, 2023" },
      { label: "Sleeve", value: "Matte, spot-varnish" },
      { label: "Runtime", value: "34:18" },
    ],
    tracklist: [
      { no: 1, title: "Boathouse", duration: "3:41" },
      { no: 2, title: "Low Tide Radio", duration: "4:55" },
      { no: 3, title: "Nobody's Harbourmaster", duration: "5:02" },
      { no: 4, title: "February Money", duration: "3:58" },
      { no: 5, title: "Salt Line", duration: "6:14" },
      { no: 6, title: "Last One Out", duration: "10:28" },
    ],
    palette: ["#2c4a4e", "#b8842e"],
    featured: true,
    stock: 6,
  },
  {
    slug: "faultlines-concrete-weather",
    catalogNo: "SH-002",
    title: "Concrete Weather",
    artistOrBrand: "The Faultlines",
    category: "vinyl",
    price: 2099,
    year: 2021,
    format: '12" LP, 140g',
    description:
      "Four-piece post-punk outfit's second record, tracked live to tape in three days. Tighter and meaner than their debut, with a rhythm section that never lets up.",
    specs: [
      { label: "Format", value: '12" LP, 140g' },
      { label: "Pressing", value: "Original, 2021" },
      { label: "Sleeve", value: "Uncoated, tip-on" },
      { label: "Runtime", value: "29:47" },
    ],
    tracklist: [
      { no: 1, title: "Rebar", duration: "2:58" },
      { no: 2, title: "Concrete Weather", duration: "3:20" },
      { no: 3, title: "Overpass", duration: "4:01" },
      { no: 4, title: "Site Visit", duration: "3:15" },
      { no: 5, title: "Demolition Clause", duration: "5:40" },
      { no: 6, title: "Foundation", duration: "10:33" },
    ],
    palette: ["#17181a", "#b5402f"],
    stock: 9,
  },
  {
    slug: "nadia-cole-rooms-i-used-to-sleep-in",
    catalogNo: "SH-003",
    title: "Rooms I Used to Sleep In",
    artistOrBrand: "Nadia Cole",
    category: "vinyl",
    price: 1799,
    year: 2017,
    format: '12" LP, 180g, gatefold',
    description:
      "Solo piano and voice, recorded in one take across nine childhood bedrooms. A quiet record best played on a turntable that isn't perfectly level.",
    specs: [
      { label: "Format", value: '12" LP, 180g, gatefold' },
      { label: "Pressing", value: "Anniversary repress, 2024" },
      { label: "Sleeve", value: "Gatefold, uncoated" },
      { label: "Runtime", value: "38:02" },
    ],
    tracklist: [
      { no: 1, title: "Childhood Home, First Floor", duration: "4:12" },
      { no: 2, title: "Aunt Ro's Spare Room", duration: "3:40" },
      { no: 3, title: "Dorm, Third Year", duration: "5:55" },
      { no: 4, title: "The Apartment on Coval", duration: "6:20" },
      { no: 5, title: "Rooms I Used to Sleep In", duration: "8:01" },
      { no: 6, title: "Guest Bed", duration: "9:54" },
    ],
    palette: ["#4a4d47", "#edefe4"],
    stock: 4,
  },
  {
    slug: "echo-valley-trio-live-at-kettle-hall",
    catalogNo: "SH-004",
    title: "Live at Kettle Hall",
    artistOrBrand: "Echo Valley Trio",
    category: "vinyl",
    price: 2199,
    year: 2022,
    format: "2x12\" LP, live recording",
    description:
      "Double LP of an upright bass, brushed kit, and Rhodes trio stretching four standards past the twenty-minute mark. Room noise and all.",
    specs: [
      { label: "Format", value: "2x12\" LP" },
      { label: "Pressing", value: "Original, 2022" },
      { label: "Sleeve", value: "Textured, embossed" },
      { label: "Runtime", value: "71:16" },
    ],
    tracklist: [
      { no: 1, title: "Kettle Hall, Pt. 1", duration: "22:04" },
      { no: 2, title: "Kettle Hall, Pt. 2", duration: "19:47" },
      { no: 3, title: "Kettle Hall, Pt. 3", duration: "14:30" },
      { no: 4, title: "Kettle Hall, Pt. 4", duration: "14:55" },
    ],
    palette: ["#b8842e", "#17181a"],
    stock: 3,
  },
  {
    slug: "ossuary-choir-vespers",
    catalogNo: "SH-005",
    title: "Vespers",
    artistOrBrand: "Ossuary Choir",
    category: "vinyl",
    price: 1999,
    year: 2020,
    format: '12" LP, clear vinyl',
    description:
      "Eleven-voice choir recorded in an empty stone chapel with a single stereo pair. No overdubs, no click track, just a very long reverb tail.",
    specs: [
      { label: "Format", value: '12" LP, clear vinyl' },
      { label: "Pressing", value: "Original, 2020" },
      { label: "Sleeve", value: "Matte, thread-stitched" },
      { label: "Runtime", value: "41:09" },
    ],
    tracklist: [
      { no: 1, title: "Vespers I", duration: "6:03" },
      { no: 2, title: "Vespers II", duration: "7:44" },
      { no: 3, title: "Vespers III", duration: "5:58" },
      { no: 4, title: "Vespers IV", duration: "9:12" },
      { no: 5, title: "Vespers V", duration: "12:12" },
    ],
    palette: ["#edefe4", "#2c4a4e"],
    stock: 7,
  },
  {
    slug: "tomas-reyes-nightbus",
    catalogNo: "SH-006",
    title: "Nightbus",
    artistOrBrand: "Tomas Reyes",
    category: "vinyl",
    price: 1699,
    year: 2023,
    format: '12" LP, 140g',
    description:
      "Synth and drum machine record made almost entirely on overnight bus rides. Sequenced, looping, built for headphones and motorway lights.",
    specs: [
      { label: "Format", value: '12" LP, 140g' },
      { label: "Pressing", value: "Original, 2023" },
      { label: "Sleeve", value: "Matte, single sleeve" },
      { label: "Runtime", value: "36:40" },
    ],
    tracklist: [
      { no: 1, title: "Departure Board", duration: "3:02" },
      { no: 2, title: "Nightbus", duration: "5:14" },
      { no: 3, title: "Service Station", duration: "4:38" },
      { no: 4, title: "Sleep, Sitting Up", duration: "6:01" },
      { no: 5, title: "Arrivals", duration: "5:45" },
      { no: 6, title: "First Light", duration: "12:00" },
    ],
    palette: ["#17181a", "#4a4d47"],
    featured: true,
    stock: 11,
  },
  {
    slug: "hearthline-model-3-turntable",
    catalogNo: "SH-007",
    title: "Model 3 Turntable",
    artistOrBrand: "Hearthline Audio",
    category: "audio",
    price: 18999,
    format: "Belt-drive turntable",
    description:
      "Belt-drive turntable with a solid plinth, adjustable counterweight, and a pre-fitted moving-magnet cartridge. Built to be opened up and serviced, not replaced.",
    specs: [
      { label: "Drive type", value: "Belt-drive" },
      { label: "Speeds", value: "33⅓ / 45 RPM" },
      { label: "Cartridge", value: "Moving magnet, pre-fitted" },
      { label: "Plinth", value: "MDF, walnut veneer" },
      { label: "Output", value: "RCA + built-in phono stage" },
    ],
    palette: ["#4a4d47", "#b8842e"],
    featured: true,
    stock: 5,
  },
  {
    slug: "hearthline-aux-1-speakers",
    catalogNo: "SH-008",
    title: "Aux-1 Bookshelf Speakers",
    artistOrBrand: "Hearthline Audio",
    category: "audio",
    price: 12499,
    format: "Passive bookshelf speakers, pair",
    description:
      "Two-way bookshelf speakers voiced for small rooms. Ported cabinet, a slightly forward midrange, and a pair of magnetic grilles you'll probably leave off.",
    specs: [
      { label: "Type", value: "2-way, ported, passive" },
      { label: "Impedance", value: "6 ohms" },
      { label: "Frequency range", value: "48Hz–22kHz" },
      { label: "Pair weight", value: "8.6 kg" },
    ],
    palette: ["#17181a", "#edefe4"],
    stock: 8,
  },
  {
    slug: "cobalt-wren-mc-40-cartridge",
    catalogNo: "SH-009",
    title: "MC-40 Cartridge",
    artistOrBrand: "Cobalt & Wren",
    category: "audio",
    price: 4999,
    format: "Moving magnet cartridge",
    description:
      "Drop-in upgrade cartridge with an elliptical stylus. Noticeably tighter bass and less sibilance than most stock cartridges in this price range.",
    specs: [
      { label: "Type", value: "Moving magnet" },
      { label: "Stylus", value: "Elliptical" },
      { label: "Output", value: "4.0 mV" },
      { label: "Mount", value: "Standard 1/2\" (P-mount adaptor included)" },
    ],
    palette: ["#b5402f", "#edefe4"],
    stock: 14,
  },
  {
    slug: "static-house-weighted-record-mat",
    catalogNo: "SH-010",
    title: "Weighted Record Mat",
    artistOrBrand: "Static House",
    category: "accessories",
    price: 1299,
    format: "Cork and rubber platter mat",
    description:
      "Cork-and-rubber mat that sits between record and platter, damping resonance without deadening the top end. Shop's own design, made locally.",
    specs: [
      { label: "Material", value: "Cork, rubber core" },
      { label: "Thickness", value: "3mm" },
      { label: "Compatible with", value: "Most belt and direct-drive tables" },
    ],
    palette: ["#b8842e", "#17181a"],
    stock: 20,
  },
  {
    slug: "static-house-anti-static-brush-kit",
    catalogNo: "SH-011",
    title: "Anti-Static Brush Kit",
    artistOrBrand: "Static House",
    category: "accessories",
    price: 699,
    format: "Carbon-fibre brush + stylus brush",
    description:
      "A carbon-fibre sweep brush for the record and a soft stylus brush for the cartridge, in a canvas roll. The kit we hand every new turntable buyer.",
    specs: [
      { label: "Includes", value: "Sweep brush, stylus brush, canvas roll" },
      { label: "Bristle", value: "Carbon-fibre" },
    ],
    palette: ["#2c4a4e", "#edefe4"],
    stock: 30,
  },
  {
    slug: "static-house-record-crate",
    catalogNo: "SH-012",
    title: "Field Record Crate",
    artistOrBrand: "Static House",
    category: "accessories",
    price: 2499,
    format: "Solid pine crate, holds ~40 LPs",
    description:
      "Finger-jointed pine crate sized for a working collection, not a display shelf. Stackable, with a cut handle on each end.",
    specs: [
      { label: "Capacity", value: "~40 LPs" },
      { label: "Material", value: "Solid pine" },
      { label: "Joinery", value: "Finger-jointed" },
    ],
    palette: ["#edefe4", "#b8842e"],
    stock: 12,
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getFeatured() {
  return products.filter((p) => p.featured);
}

export function getByCategory(category: string) {
  if (category === "all") return products;
  return products.filter((p) => p.category === category);
}
