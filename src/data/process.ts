import type { ProcessStage } from '../types';

export const processStages: ProcessStage[] = [
{
  index: '01',
  name: 'Material preparation',
  detail: 'Incoming feedstock is inspected, classified and staged so every downstream stage starts from a known input.',
  control: 'Feedstock classification'
},
{
  index: '02',
  name: 'Shredding',
  detail: 'The carcass is opened mechanically, breaking the bond between rubber, steel and textile.',
  control: 'Size reduction'
},
{
  index: '03',
  name: 'Granulation',
  detail: 'Rubber is reduced and screened into defined fractions, with steel and fibre removed from the stream.',
  control: 'Fraction screening'
},
{
  index: '04',
  name: 'Pyrolysis',
  detail: 'Thermal decomposition in the absence of oxygen separates the rubber fraction into solid, liquid and gas.',
  control: 'Temperature & residence time'
},
{
  index: '05',
  name: 'Recovery',
  detail: 'Each output stream is collected, condensed or de-dusted and routed to its own refinement line.',
  control: 'Stream separation'
},
{
  index: '06',
  name: 'Refinement',
  detail: 'Solid and liquid streams are treated to bring them within the working specification for industrial use.',
  control: 'Specification conditioning'
},
{
  index: '07',
  name: 'Masterbatch production',
  detail: 'Carbon is compounded into the specified carrier polymer under controlled mixing energy and filtration.',
  control: 'Dispersion & filtration'
},
{
  index: '08',
  name: 'Quality control',
  detail: 'Lots are characterised and released against the agreed specification, with results reported on the certificate of analysis.',
  control: 'Release testing'
}];