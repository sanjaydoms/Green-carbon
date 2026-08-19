import type { RecoveryFrame } from '../types';

export const recoveryFrames: RecoveryFrame[] = [
{
  id: 'tyre',
  step: '01',
  label: 'Tyre',
  image: "/0976f1be-2e15-4d41-9953-218586c9a3a9.jpg",
  caption: 'One end-of-life tyre enters as a single engineered object — rubber, carbon, steel and textile bound together.'
},
{
  id: 'processing',
  step: '02',
  label: 'Processing',
  image: "/c29b8032-e60f-4833-97da-53b4d53e8b7b.jpg",
  caption: 'Shredding opens the carcass and separates the bound materials without degrading what will be recovered.'
},
{
  id: 'granulation',
  step: '03',
  label: 'Granulation',
  image: "/b7483333-d060-4569-9d80-04f421668347.jpg",
  caption: 'Rubber is reduced and screened into defined fractions. Steel and fibre leave the stream here.'
},
{
  id: 'pyrolysis',
  step: '04',
  label: 'Pyrolysis',
  image: "/92f1d33b-ef97-457f-8dea-147c96d346c3.jpg",
  caption: 'In the absence of oxygen, the rubber fraction is thermally decomposed into solid, liquid and gas streams.'
},
{
  id: 'recovery',
  step: '05',
  label: 'Recovery',
  image: "/993ea908-8301-4298-b60a-5628cefb12c3.jpg",
  caption: 'Each stream is refined, characterised and released against its own analysis — four materials, one input.'
}];


export const recoveryOutputs = [
{
  name: 'Recovered Carbon Black',
  detail: 'Solid carbon fraction, processed to a controlled specification for black compounds.'
},
{
  name: 'Tyre Pyrolysis Oil',
  detail: 'Liquid hydrocarbon stream for industrial energy and downstream chemical routes.'
},
{
  name: 'Recovered Steel',
  detail: 'High-tensile wire liberated from the carcass and baled for the steel value chain.'
},
{
  name: 'Pyrolysis Gas',
  detail: 'Non-condensable gas fraction returned to the process as thermal input.'
}];