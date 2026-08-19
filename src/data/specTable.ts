export interface SpecColumn {
  name: string;
  note: string;
}

export const specColumns: SpecColumn[] = [
{ name: 'N330', note: 'HAF' },
{ name: 'N550', note: 'FEF' },
{ name: 'N660', note: 'GPF' },
{ name: 'Black Masterbatch', note: 'Concentrate' },
{ name: 'Recovered CB', note: 'rCB' }];


export interface SpecRow {
  parameter: string;
  method?: string;
  values: string[];
}

// Only standard-traceable figures are published. Anything batch-, carrier- or
// formulation-specific is declared "On request" and confirmed on the COA.
export const specRows: SpecRow[] = [
{
  parameter: 'Iodine adsorption',
  method: 'ASTM D1765 typical',
  values: ['82 g/kg', '43 g/kg', '36 g/kg', '—', 'On request']
},
{
  parameter: 'Oil absorption (OAN)',
  method: 'ASTM D1765 typical',
  values: ['102 mL/100 g', '121 mL/100 g', '90 mL/100 g', '—', 'On request']
},
{
  parameter: 'Carbon content',
  method: 'Per COA',
  values: ['On request', 'On request', 'On request', 'On request', 'On request']
},
{
  parameter: 'MFI',
  method: 'ISO 1133',
  values: ['—', '—', '—', 'On request', '—']
},
{
  parameter: 'Density',
  method: 'ISO 1183',
  values: ['On request', 'On request', 'On request', 'On request', 'On request']
},
{
  parameter: 'Moisture',
  method: 'Per COA',
  values: ['On request', 'On request', 'On request', 'On request', 'On request']
},
{
  parameter: 'Particle size',
  method: 'Per COA',
  values: ['On request', 'On request', 'On request', '—', 'On request']
},
{
  parameter: 'Carrier polymer',
  method: 'Specified per order',
  values: ['—', '—', '—', 'LLDPE / LDPE', '—']
},
{
  parameter: 'Heat stability',
  method: 'Per COA',
  values: ['—', '—', '—', 'On request', '—']
},
{
  parameter: 'Packaging',
  method: 'Format options',
  values: [
  '25 kg / bulk bag / bulk',
  '25 kg / bulk bag / bulk',
  '25 kg / bulk bag / bulk',
  '25 kg / bulk bag',
  'Bulk bag']

}];