import type { Application } from '../types';

export const applications: Application[] = [
{
  id: 'plastics',
  name: 'Plastics',
  image: "/886f4b01-258c-4d55-9626-ae9fe23a6d84.jpg",
  lede: 'Colour and dispersion held constant across moulding and extrusion lines.',
  body: 'Moulded and extruded parts fail on inconsistency long before they fail on formulation. Our masterbatch programmes are set against your line data — screw profile, residence time, let-down ratio — so the part leaving the tool at hour twelve matches the part approved at hour one.',
  materials: ['Black Masterbatch', 'LDPE Carrier', 'N660', 'Recovered Carbon Black'],
  requirements: ['Dispersion', 'Colour repeatability', 'Cycle stability']
},
{
  id: 'rubber',
  name: 'Rubber',
  image: "/ba872666-7d0a-4992-abf8-2437c8ef0c41.jpg",
  lede: 'Reinforcement selected against the mechanical duty of the compound.',
  body: 'Reinforcing and semi-reinforcing furnace blacks are specified by the property that governs service life rather than by habit. We work from the compound outward: abrasion, hysteresis, extrusion behaviour, then grade.',
  materials: ['N330', 'N550', 'N660', 'Crumb Rubber'],
  requirements: ['Abrasion', 'Hysteresis', 'Mixing energy']
},
{
  id: 'automotive',
  name: 'Automotive',
  image: "/3d9e2f01-9453-4999-add2-393c9436d1aa.jpg",
  lede: 'Tyre and sealing components under long qualification cycles.',
  body: 'Automotive programmes reward materials that do not move. Lot-to-lot documentation, change control and traceable circular content are treated as part of the specification, not as an afterthought to it.',
  materials: ['N330', 'N550', 'Recovered Carbon Black', 'Recovered Steel'],
  requirements: ['Change control', 'Traceability', 'Durability']
},
{
  id: 'pipes-infrastructure',
  name: 'Pipes & Infrastructure',
  image: "/dc5c9141-79f7-419a-bbf0-6703bb396cbf.jpg",
  lede: 'Long-service systems where dispersion decides service life.',
  body: 'Pressure pipe and conduit are specified in decades. Carbon dispersion and distribution are the difference between a wall that resists weathering across that horizon and one that does not, so both are measured before release.',
  materials: ['Black Masterbatch', 'N550', 'Crumb Rubber'],
  requirements: ['UV protection', 'Dispersion', 'Long-term stability']
},
{
  id: 'films-packaging',
  name: 'Films & Packaging',
  image: "/8b202e7c-8014-4f77-b1c9-f3a214f4a21e.jpg",
  lede: 'Downgauged film where gel count and draw stability lead.',
  body: 'As films get thinner, the tolerance for a single gel disappears. Carrier selection, filtration and dispersion assessment on pressed film are the working controls behind every film-grade concentrate we release.',
  materials: ['LLDPE Carrier', 'Virgin LLDPE', 'Additives'],
  requirements: ['Gel count', 'Draw stability', 'Opacity']
},
{
  id: 'agriculture',
  name: 'Agriculture',
  image: "/8c68f2f1-4151-4525-9560-e97e88e1c67f.jpg",
  lede: 'Field-exposed films and pipe under sustained UV load.',
  body: 'Mulch film, silage film and irrigation pipe live outdoors for their whole life. Stabilisation and pigment systems are built for that exposure profile and validated against the season the product actually works in.',
  materials: ['Additives', 'LLDPE Carrier', 'N660'],
  requirements: ['UV resistance', 'Weathering', 'Cost in use']
},
{
  id: 'coatings',
  name: 'Coatings',
  image: "/c934a4a6-c6d4-4da8-a136-e909374961b9.jpg",
  lede: 'Pigment behaviour under grind, jetness and tone control.',
  body: 'In coatings, the material is judged on how it disperses and how it looks. Grade selection is made against your mill base and dispersion route, with tone and jetness assessed on drawn-down panels rather than on paper.',
  materials: ['N330', 'Custom Solutions', 'Tyre Pyrolysis Oil'],
  requirements: ['Jetness', 'Tone', 'Grind stability']
}];