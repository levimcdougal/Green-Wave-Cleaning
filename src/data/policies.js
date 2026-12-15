export const petTiers = [
  ['1–9 Cats/Dogs', 'Per-pet fee applies'],
  ['10+ Cats/Dogs', 'Service unavailable (Exceeds standard residential scope)'],
]
export const petIntro = 'A flat per-visit fee is added to your subtotal to cover specialized pet-hair removal passes, deep baseboard dusting, and extra vacuum filtration maintenance. This applies strictly to free-roaming cats and dogs (tanks, cages, and aquariums are always free).'
export const petDensity = 'Pet Density Cap: To maintain our high standards of quality and safety, Green Wave Cleaning LLC reserves the right to decline service for homes with a high concentration of animals relative to a small square footage (e.g., a large number of free-roaming pets in a small apartment or restricted floor plan). These environments require specialized deep restoration cleaning that falls outside our standard residential scope.'
export const petPolicy = [petIntro, ...petTiers.map(([label, fee]) => `${label}: ${fee}`), petDensity].join('\n\n')
export const hoursPolicy = 'Monday–Friday: 8:00 AM–5:00 PM. Saturday: 12:00 PM–6:00 PM. Sunday: closed. Sunday cleanings and after-hours appointments are subject to availability and carry an after-hours surcharge.'
export const serviceArea = ['Columbus', 'Ashley', 'Cardington', 'Delaware', 'Dublin', 'Galena', 'Kilbourne', 'Lewis Center', 'Marengo', 'Marion', 'Marysville', 'Ostrander', 'Powell', 'Radnor', 'Sunbury', 'Waldo', 'Westerville', 'Worthington']
export const travelPolicy = 'Service is hubbed from Delaware, OH 43015. A travel surcharge applies to properties beyond a 20-mile radius. Locations 1 or more hours away require custom administrative review and travel surcharges prior to approval.'

export const propertyConditionPolicy = 'Standard turnover cleaning applies exclusively to vacant units delivered in broom-clean condition, showing only light dust accumulation and standard residential wear. A broom-clean property must be entirely cleared of bulk debris, abandoned furniture, and active trash-outs prior to arrival. Any surfaces exhibiting heavy soil levels—including but not limited to severe kitchen grease build-up, hard-water scale neglect, heavy nicotine/smoke film, or animal waste—fall outside the scope of a standard turn. Intensive detailing needed to prepare the property for turnover is billed separately.'
