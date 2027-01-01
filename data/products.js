const originalProducts = [
  {
    id: "industrial-ovens",
    name: "Industrial Ovens",
    category: "Ovens",
    photo: "/images/product-gallery/cartridge-heater-1.jpeg",
    image: "/images/product-gallery/band-heater-4.jpeg",
    description: "Custom industrial ovens for drying, curing and powder coating. Tell us your batch size, chamber dimensions and target temperature so we can help select a configuration.",
    features: ["Custom chamber dimensions", "Insulated doors", "Temperature control panel"],
  },
  {
    id: "muffle-furnaces",
    name: "Muffle Furnaces",
    category: "Furnaces",
    image: "/images/products/muffle-furnace.png",
    description: "Insulated furnaces for laboratory and industrial applications. Confirm operating limits and installation requirements for the selected model.",
    features: ["Up to 1400 degrees", "Advanced thermoinsulation", "Insulated enclosure"],
  },
  {
    id: "ceramic-band-heater",
    name: "Ceramic Band Heater",
    category: "Heaters",
    // We add this new line:
    image: "/images/products/ceramic-band-heater.png",
    description: "Manufactured in two halves and provided with a spring-loaded clamping system for an excellent vertical grip. Features an inside cover to protect against frequent die dismantling.",
    features: ["Spring-loaded clamping", "Vertical mounting grip", "Internal protective cover"],
  },
  {
    id: "ceramic-strip-heater",
    name: "Ceramic Strip Heater",
    category: "Heaters",
    image: "/images/products/ceramic-strip-heater.png",
    description: "Used for duct heating, space heaters, drying ovens, food warmers, shrinking tunnels, and air heating/curing applications.",
    features: ["Versatile applications", "Duct & space heating", "Durable ceramic build"],
  },
  {
    id: "immersion-heaters",
    name: "Immersion Heaters",
    category: "Heaters",
    image: "/images/products/immersion-heater.png",
    description: "A fast and efficient solution for heating liquid solutions in processing equipment and large tanks. With minimal maintenance requirements, these are an excellent solution for rapid heating.",
    features: ["Fast liquid heating", "Minimal maintenance", "Standard pipe coupling mount"],
  },
  {
    id: "mica-band-heaters",
    name: "Mica Band Heaters",
    category: "Heaters",
    image: "/images/products/mica-band-heater.png",
    description: "Flexible, inexpensive, and reliable heaters with optional insulation. Very simple to fit with integral clamping arrangements.",
    features: ["Optional insulation", "Flexible and reliable", "Round, flat, or box section options"],
  },
  {
    id: "mica-strip-heaters",
    name: "Mica Strip Heaters",
    category: "Heaters",
    image: "/images/products/mica-strip-heater.png",
    description: "Made up of high-quality Nichrome Ribbon wire insulated in fluted refractory. Specially selected Mica strip provides maximum heat distribution and life.",
    features: ["Nichrome Ribbon wire", "Fluted refractory insulation", "Maximum heat distribution"],
  },
  {
    id: "titanium-heaters",
    name: "Titanium Heaters",
    category: "Heaters",
    image: "/images/products/titanium-heater.png",
    description: "Designed for selected corrosive environments. Specify the fluid, concentration and operating temperature for a compatibility review.",
    features: ["Corrosion-resistant", "Confirm fluid compatibility", "Titanium construction"],
  },
  {
    id: "cartridge-heaters",
    name: "Cartridge Heaters",
    category: "Heaters",
    image: "/images/products/cartridge-heater.png",
    description: "Manufactured in brass or SS 304 pipe for moderate density, offering shock and vibration resistance. Designed for maximum performance and long life.",
    features: ["Brass or SS 304 pipe", "Shock/vibration resistant", "Moderate density"],
  },
  {
    id: "tubular-heaters",
    name: "Tubular Heaters",
    category: "Heaters",
    image: "/images/products/tubular-heater.png",
    description: "Highly versatile heaters that can be formed into any shape to heat liquids, gases, solids, and surfaces.",
    features: ["Custom shapes", "Multi-surface heating", "Versatile application"],
  },
  {
    id: "high-density-bobbin-air-heater",
    name: "High Density Bobbin Air Heater",
    category: "Heaters",
    image: "/images/products/high-density-bobbin-air-heater.png",
    description: "Used in high hot air flow guns, such as LEISTER equipment used in the packaging industry.",
    features: ["High hot air flow", "Packaging industry ready", "Bobbin design"],
  },
  {
    id: "thermocouples-and-sensors",
    name: "Thermocouples & Sensors",
    category: "Sensors",
    image: "/images/products/thermocouples-and-sensors.png",
    description: "A complete range of thermocouples and RTDs predominantly used for plastic moulding and packaging machines. Custom designs can be produced for any machine or process.",
    features: ["Customized designs", "RTDs & Thermocouples", "Plastic moulding focus"],
  }
];
// Images extracted from the supplied product catalogue, pages 6, 7 and 10.
// Ask for sizing details instead of assuming undocumented model ratings.
function listing(id, name, description, features) {
  return { id, name, description, features, catalogue: `/images/catalogue/${id}.webp` };
}

const additions = [
  listing('air-circulation-ovens', 'Air Circulation Ovens',
    'Circulating air carries heat around a batch of parts during drying or curing. Describe how the parts will be loaded so the team can review the airflow path.',
    ['Chamber dimensions', 'Tray layout and batch weight', 'Required temperature range']),
  listing('laboratory-ovens', 'Laboratory Ovens',
    'For laboratory work that involves drying samples or holding them at a controlled temperature. Specify the sample material and the number of shelves needed.',
    ['Sample type', 'Usable shelf space', 'Temperature and holding time']),
  listing('horizontal-ovens', 'Horizontal Ovens',
    'A horizontal chamber can accommodate long parts or loads arranged side by side. Share the workpiece dimensions and loading method for a layout review.',
    ['Longest workpiece', 'Available floor space', 'Loading and unloading method']),
  listing('air-flow-cabinets', 'Air Flow Cabinets',
    'Cabinet-style equipment for processes that need air movement around a load. Specify whether your application also requires heating.',
    ['Cabinet size', 'Airflow requirements', 'Heating requirements']),
  listing('bench-ovens', 'Bench Ovens',
    'A compact oven format for small batches and bench-scale work. Provide your workspace dimensions and the size of the largest item to be heated.',
    ['Bench footprint', 'Load dimensions', 'Operating temperature']),
  listing('high-temperature-ovens', 'High Temperature Ovens',
    'For processes with elevated temperature requirements. Share the full heating cycle so the team can confirm the appropriate equipment and operating limits.',
    ['Working and peak temperatures', 'Holding time', 'Material and batch size']),
  listing('hot-conveyor-systems', 'Hot Conveyor Systems',
    'A conveyor moves workpieces through a heated zone for continuous processing. Belt width and time in the heated zone depend on the product and production rate.',
    ['Workpiece dimensions', 'Units per hour', 'Required heating time']),
  listing('bobbin-immersion-heaters', 'Bobbin Immersion Heaters',
    'A porcelain heating element fits inside a thermowell to heat liquids, gases or semi-solids. Share the medium and thermowell dimensions to check compatibility.',
    ['Process medium', 'Thermowell length and bore', 'Mild steel or stainless steel preference']),
  listing('duct-heaters', 'Duct Heaters',
    'Heating elements mounted in a duct warm a moving air stream. Provide the duct opening and airflow so the team can review the required temperature rise.',
    ['Duct width and height', 'Airflow rate', 'Inlet and outlet temperatures']),
  listing('circulation-heaters', 'Circulation Heaters',
    'A process fluid flows through a heated housing. The fluid, flow rate and operating conditions determine the appropriate heater configuration.',
    ['Fluid and flow rate', 'Operating pressure', 'Inlet and outlet temperatures']),
  listing('hot-air-blowers', 'Hot Air Blowers',
    'For applications that direct heated air onto a part or into a process. Describe the area to be heated and how the air will reach it.',
    ['Air volume', 'Outlet temperature', 'Outlet or duct dimensions']),
  listing('steam-boxes', 'Steam Boxes',
    'An enclosure for steam-based processing. Describe the material being treated, the batch dimensions and the available steam supply.',
    ['Material and batch size', 'Steam supply conditions', 'Process duration']),
  listing('panel-boards', 'Panel Boards',
    'Electrical panels for heating equipment bring operating controls and indicators together. Share the equipment list and the number of heating zones.',
    ['Equipment and connected loads', 'Supply details', 'Number of control zones']),
];

const range = [...originalProducts, ...additions];
function category(id, name, groups) {
  return { id, name, groups: Object.entries(groups).map(([label, ids]) => ({
    label, items: ids.map(key => {
      const item = range.find(p => p.id === key);
      if (!item) throw Error('Unknown product: ' + key);
      return { ...item, category: name, categoryId: id, subcategory: label,
        preview: item.photo || item.catalogue || `/images/views/${item.id}.webp` };
    })
  })) };
}

export const categories = [
  category('ovens', 'Industrial Ovens', {
    'Oven range': ['industrial-ovens'],
    'Batch ovens': ['air-circulation-ovens', 'horizontal-ovens', 'high-temperature-ovens'],
    'Laboratory & bench ovens': ['laboratory-ovens', 'bench-ovens'],
    'Cabinets & conveyors': ['air-flow-cabinets', 'hot-conveyor-systems'],
  }),
  category('furnaces', 'Industrial Furnaces', { 'Muffle furnaces': ['muffle-furnaces'] }),
  category('heaters', 'Industrial Heaters', {
    'Band heaters': ['ceramic-band-heater','mica-band-heaters'],
    'Strip heaters': ['ceramic-strip-heater','mica-strip-heaters'],
    'Immersion & process heaters': ['immersion-heaters','bobbin-immersion-heaters','titanium-heaters','circulation-heaters'],
    'Air & duct heaters': ['duct-heaters','high-density-bobbin-air-heater'],
    'Cartridge & tubular heaters': ['cartridge-heaters','tubular-heaters'],
  }),
  category('equipment', 'Heating Equipment', { 'Hot air & steam': ['hot-air-blowers','steam-boxes'] }),
  category('sensors', 'Temperature Sensors', { 'Thermocouples & RTDs': ['thermocouples-and-sensors'] }),
  category('controls', 'Electrical Controls', { 'Control panels': ['panel-boards'] }),
];
export const products = categories.flatMap(c => c.groups.flatMap(g => g.items));
if (new Set(products.map(p => p.id)).size !== range.length || products.length !== range.length)
  throw Error('Each product must belong to exactly one subcategory');
