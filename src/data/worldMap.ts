// Stylised dot-matrix world silhouette. Each entry is a row of the grid and the
// column ranges that carry a dot. Geographic detail is deliberately coarse —
// this is a graphic device, not a survey map.
export const MAP_COLS = 56;
export const MAP_ROWS = 26;

export const mapRows: Array<[number, Array<[number, number]>]> = [
[0, [[16, 19], [31, 45]]],
[1, [[8, 18], [20, 23], [28, 48]]],
[2, [[6, 19], [21, 23], [27, 49]]],
[3, [[5, 19], [22, 23], [26, 50]]],
[4, [[5, 20], [25, 51]]],
[5, [[6, 20], [25, 52]]],
[6, [[7, 20], [26, 52]]],
[7, [[8, 20], [26, 31], [33, 51]]],
[8, [[9, 19], [27, 32], [34, 50]]],
[9, [[10, 18], [26, 36], [37, 48]]],
[10, [[11, 16], [26, 34], [39, 42], [44, 47]]],
[11, [[13, 17], [26, 34], [39, 42], [44, 48]]],
[12, [[15, 18], [26, 35], [39, 42], [45, 48]]],
[13, [[16, 19], [27, 36], [45, 49]]],
[14, [[18, 21], [28, 36], [46, 50]]],
[15, [[18, 23], [29, 36], [46, 51]]],
[16, [[18, 24], [29, 36], [46, 52]]],
[17, [[18, 25], [29, 36], [47, 52]]],
[18, [[19, 25], [29, 35], [48, 52]]],
[19, [[19, 25], [29, 34], [49, 54]]],
[20, [[20, 25], [29, 34], [48, 54]]],
[21, [[20, 24], [30, 33], [48, 54]]],
[22, [[20, 23], [30, 32], [49, 53]]],
[23, [[20, 22], [50, 52], [55, 55]]],
[24, [[20, 22], [55, 55]]],
[25, [[20, 21]]]];


export interface NetworkFunction {
  id: string;
  name: string;
  role: string;
}

// No site is plotted until it is verified. The four functions below describe the
// structure of the network; individual locations are published only once confirmed.
export const networkFunctions: NetworkFunction[] = [
{ id: 'manufacturing', name: 'Manufacturing', role: 'Production of carbon materials, masterbatch and recovered streams.' },
{ id: 'rd', name: 'R&D', role: 'Formulation development, dispersion assessment and release testing.' },
{ id: 'commercial', name: 'Commercial', role: 'Technical sales, specification support and contract management.' },
{ id: 'distribution', name: 'Distribution', role: 'Warehousing, packaging formats and outbound logistics.' }];