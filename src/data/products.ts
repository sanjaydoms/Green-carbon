import type { Product } from '../types';

// DATA POLICY
// Values shown are either (a) the reference typical values published in the
// ASTM D1765 classification for the named carbon black grade, or (b) declared
// as "On request" where a figure is batch-, carrier- or formulation-specific.
// No typical value is published here unless it is traceable to a standard.
export const SPEC_POLICY =
'Figures shown are traceable to ASTM D1765 grade classification. Values marked “On request” are confirmed per batch against the certificate of analysis — FINSTER does not publish unverified typical values.';

export const products: Product[] = [
{
  id: 'n330',
  name: 'N330',
  category: 'Carbon Black',
  grade: 'HAF — High Abrasion Furnace',
  positioning:
  'A reinforcing furnace black for treads and technical rubber where abrasion resistance governs service life.',
  applications: ['Automotive', 'Rubber', 'Coatings'],
  performance: ['High reinforcement', 'Abrasion resistance'],
  specs: [
  { label: 'ASTM designation', value: 'N330', reference: 'ASTM D1765' },
  { label: 'Iodine adsorption', value: '82 g/kg', reference: 'ASTM D1765 typical' },
  { label: 'Oil absorption (OAN)', value: '102 mL/100 g', reference: 'ASTM D1765 typical' },
  { label: 'Carbon content', value: 'On request' },
  { label: 'Moisture', value: 'On request' },
  { label: 'Packaging', value: '25 kg sacks / bulk bags / bulk' }],

  technicalNote:
  'Supplied in pelletised form. Sieve residue, heating loss and pour density are reported per lot on the certificate of analysis.'
},
{
  id: 'n550',
  name: 'N550',
  category: 'Carbon Black',
  grade: 'FEF — Fast Extruding Furnace',
  positioning:
  'A semi-reinforcing black selected where extrusion smoothness and dimensional stability lead the specification.',
  applications: ['Rubber', 'Pipes & Infrastructure', 'Automotive'],
  performance: ['Extrusion stability', 'High structure'],
  specs: [
  { label: 'ASTM designation', value: 'N550', reference: 'ASTM D1765' },
  { label: 'Iodine adsorption', value: '43 g/kg', reference: 'ASTM D1765 typical' },
  { label: 'Oil absorption (OAN)', value: '121 mL/100 g', reference: 'ASTM D1765 typical' },
  { label: 'Carbon content', value: 'On request' },
  { label: 'Moisture', value: 'On request' },
  { label: 'Packaging', value: '25 kg sacks / bulk bags / bulk' }],

  technicalNote:
  'High structure supports fast extrusion rates and low die swell in profile and hose compounds.'
},
{
  id: 'n660',
  name: 'N660',
  category: 'Carbon Black',
  grade: 'GPF — General Purpose Furnace',
  positioning:
  'A general purpose black for high-loading technical goods where processing economy and consistency matter most.',
  applications: ['Rubber', 'Plastics', 'Agriculture'],
  performance: ['Process economy', 'Low hysteresis'],
  specs: [
  { label: 'ASTM designation', value: 'N660', reference: 'ASTM D1765' },
  { label: 'Iodine adsorption', value: '36 g/kg', reference: 'ASTM D1765 typical' },
  { label: 'Oil absorption (OAN)', value: '90 mL/100 g', reference: 'ASTM D1765 typical' },
  { label: 'Carbon content', value: 'On request' },
  { label: 'Moisture', value: 'On request' },
  { label: 'Packaging', value: '25 kg sacks / bulk bags / bulk' }],

  technicalNote:
  'Selected for high loading levels in mechanical goods, mats and general moulded rubber.'
},
{
  id: 'black-masterbatch',
  name: 'Black Masterbatch',
  category: 'Masterbatch',
  grade: 'Standard carrier range',
  positioning:
  'Dispersion-controlled black concentrate engineered for consistent colour and let-down across converting lines.',
  applications: ['Plastics', 'Films & Packaging', 'Pipes & Infrastructure'],
  performance: ['Dispersion control', 'Colour consistency'],
  specs: [
  { label: 'Carrier polymer', value: 'LLDPE / LDPE — specified per order' },
  { label: 'Carbon black loading', value: 'On request' },
  { label: 'MFI', value: 'On request', reference: 'ISO 1133' },
  { label: 'Density', value: 'On request', reference: 'ISO 1183' },
  { label: 'Moisture', value: 'On request' },
  { label: 'Packaging', value: '25 kg sacks / bulk bags' }],

  technicalNote:
  'Dispersion is assessed on pressed film against an agreed reference before release. Let-down ratio is set with your line data.'
},
{
  id: 'lldpe-carrier',
  name: 'LLDPE Carrier',
  category: 'Masterbatch',
  grade: 'Linear low-density carrier',
  positioning:
  'A tough, film-oriented carrier system for blown and cast film where gel count and draw stability are critical.',
  applications: ['Films & Packaging', 'Agriculture'],
  performance: ['Film strength', 'Low gel count'],
  specs: [
  { label: 'Carrier polymer', value: 'LLDPE' },
  { label: 'MFI', value: 'On request', reference: 'ISO 1133' },
  { label: 'Density', value: 'On request', reference: 'ISO 1183' },
  { label: 'Heat stability', value: 'On request' },
  { label: 'Moisture', value: 'On request' },
  { label: 'Packaging', value: '25 kg sacks / bulk bags' }],

  technicalNote: 'Recommended where downgauging places the film close to its mechanical limit.'
},
{
  id: 'ldpe-carrier',
  name: 'LDPE Carrier',
  category: 'Masterbatch',
  grade: 'Low-density carrier',
  positioning:
  'A high-flow carrier for injection and extrusion processes that reward fast, even pigment distribution.',
  applications: ['Plastics', 'Films & Packaging'],
  performance: ['High flow', 'Fast distribution'],
  specs: [
  { label: 'Carrier polymer', value: 'LDPE' },
  { label: 'MFI', value: 'On request', reference: 'ISO 1133' },
  { label: 'Density', value: 'On request', reference: 'ISO 1183' },
  { label: 'Heat stability', value: 'On request' },
  { label: 'Moisture', value: 'On request' },
  { label: 'Packaging', value: '25 kg sacks / bulk bags' }],

  technicalNote: 'Suited to thin-wall moulding where cycle time limits mixing energy.'
},
{
  id: 'virgin-lldpe',
  name: 'Virgin LLDPE',
  category: 'Masterbatch',
  grade: 'Prime polymer supply',
  positioning:
  'Prime linear low-density polyethylene supplied alongside masterbatch to hold one specification across the line.',
  applications: ['Films & Packaging', 'Plastics'],
  performance: ['Prime grade', 'Single-source supply'],
  specs: [
  { label: 'Polymer', value: 'LLDPE — prime' },
  { label: 'MFI', value: 'On request', reference: 'ISO 1133' },
  { label: 'Density', value: 'On request', reference: 'ISO 1183' },
  { label: 'Moisture', value: 'On request' },
  { label: 'Packaging', value: '25 kg sacks / bulk bags' }],

  technicalNote:
  'Grade selection is matched to your converting window rather than offered from a fixed list.'
},
{
  id: 'additives',
  name: 'Additives',
  category: 'Masterbatch',
  grade: 'Functional concentrates',
  positioning:
  'Functional concentrates — processing, stabilisation and surface systems — dosed into your existing formulation.',
  applications: ['Plastics', 'Films & Packaging', 'Agriculture'],
  performance: ['Stabilisation', 'Process aid'],
  specs: [
  { label: 'System', value: 'Defined against application' },
  { label: 'Carrier polymer', value: 'Specified per order' },
  { label: 'Dosage', value: 'On request' },
  { label: 'Heat stability', value: 'On request' },
  { label: 'Packaging', value: '25 kg sacks' }],

  technicalNote:
  'Additive systems are only proposed after review of the incumbent formulation and process conditions.'
},
{
  id: 'custom-solutions',
  name: 'Custom Solutions',
  category: 'Masterbatch',
  grade: 'Developed to specification',
  positioning:
  'A development route for compounds that do not exist yet — built from your line data, tolerances and end-use tests.',
  applications: ['Plastics', 'Rubber', 'Automotive', 'Coatings'],
  performance: ['Bespoke development', 'Trial support'],
  specs: [
  { label: 'Scope', value: 'Defined in development brief' },
  { label: 'Sampling', value: 'Laboratory then line trial' },
  { label: 'Documentation', value: 'Specification sheet on approval' },
  { label: 'Packaging', value: 'Agreed at industrialisation' }],

  technicalNote:
  'Development runs in stages with agreed exit criteria at each step, so the specification is earned rather than assumed.'
},
{
  id: 'rcb',
  name: 'Recovered Carbon Black',
  category: 'Circular Materials',
  grade: 'rCB — pyrolysis recovered',
  positioning:
  'Carbon recovered from end-of-life tyres, processed to a controlled specification for partial substitution in black compounds.',
  applications: ['Rubber', 'Plastics', 'Automotive'],
  performance: ['Circular content', 'Substitution ready'],
  specs: [
  { label: 'Source', value: 'End-of-life tyre pyrolysis' },
  { label: 'Carbon content', value: 'On request' },
  { label: 'Ash content', value: 'On request' },
  { label: 'Particle size', value: 'On request' },
  { label: 'Moisture', value: 'On request' },
  { label: 'Packaging', value: 'Bulk bags' }],

  technicalNote:
  'Substitution levels are established by compound trial. We publish the measured lot data rather than a nominal equivalence to a virgin grade.'
},
{
  id: 'tpo',
  name: 'Tyre Pyrolysis Oil',
  category: 'Circular Materials',
  grade: 'TPO — recovered liquid',
  positioning:
  'A recovered liquid hydrocarbon stream for industrial energy and downstream chemical processing routes.',
  applications: ['Rubber', 'Coatings'],
  performance: ['Circular content', 'Energy recovery'],
  specs: [
  { label: 'Source', value: 'End-of-life tyre pyrolysis' },
  { label: 'Density', value: 'On request' },
  { label: 'Calorific value', value: 'On request' },
  { label: 'Moisture', value: 'On request' },
  { label: 'Packaging', value: 'Drums / flexitank / bulk' }],

  technicalNote:
  'Each consignment is released against its own analysis; the stream is not offered to a fixed nominal figure.'
},
{
  id: 'crumb-rubber',
  name: 'Crumb Rubber',
  category: 'Circular Materials',
  grade: 'Granulated rubber',
  positioning:
  'Granulated tyre rubber, sized and cleaned for moulded goods, surfacing and compound extension.',
  applications: ['Rubber', 'Pipes & Infrastructure', 'Agriculture'],
  performance: ['Circular content', 'Sized fractions'],
  specs: [
  { label: 'Source', value: 'End-of-life tyre granulation' },
  { label: 'Particle size', value: 'Fraction specified per order' },
  { label: 'Steel / fibre residue', value: 'On request' },
  { label: 'Moisture', value: 'On request' },
  { label: 'Packaging', value: 'Bulk bags' }],

  technicalNote: 'Fractions are cut to the tolerance your process requires and screened before dispatch.'
},
{
  id: 'recovered-steel',
  name: 'Recovered Steel',
  category: 'Circular Materials',
  grade: 'Liberated tyre wire',
  positioning:
  'High-tensile wire liberated from tyre carcasses and baled for return to the steel value chain.',
  applications: ['Automotive', 'Pipes & Infrastructure'],
  performance: ['Circular content', 'Baled for melt'],
  specs: [
  { label: 'Source', value: 'End-of-life tyre liberation' },
  { label: 'Rubber residue', value: 'On request' },
  { label: 'Form', value: 'Baled' },
  { label: 'Packaging', value: 'Bales — loaded loose' }],

  technicalNote: 'Contract terms follow the receiving mill’s acceptance criteria for residue and bale density.'
}];


export const productCategories: Array<Product['category']> = [
'Carbon Black',
'Masterbatch',
'Circular Materials'];


export const applicationFilters = [
'Plastics',
'Rubber',
'Automotive',
'Pipes & Infrastructure',
'Films & Packaging',
'Agriculture',
'Coatings'];


export const performanceFilters = [
'High reinforcement',
'Abrasion resistance',
'Extrusion stability',
'High structure',
'Process economy',
'Low hysteresis',
'Dispersion control',
'Colour consistency',
'Film strength',
'Low gel count',
'High flow',
'Fast distribution',
'Prime grade',
'Single-source supply',
'Stabilisation',
'Process aid',
'Bespoke development',
'Trial support',
'Circular content',
'Substitution ready',
'Energy recovery',
'Sized fractions',
'Baled for melt'];