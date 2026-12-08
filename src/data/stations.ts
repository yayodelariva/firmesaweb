/**
 * El directorio de emisoras, con forma declarada.
 *
 * El JSON por sí solo le da a TypeScript un tipo por cada variante de ficha
 * que encuentra, y las fichas no son todas iguales: `audio` y `gain` sólo
 * están donde hay un flujo en HTTPS, y `stream` falta en las dos emisoras que
 * no publican sitio. Declarar la forma una vez evita que añadir una emisora
 * incompleta rompa la página que la pinta.
 */
import data from './stations.json';

export interface Station {
  name: string;
  frequency: string;
  callSign: string;
  programming: string;
  /** Sitio de la emisora. Falta cuando no tiene. */
  stream?: string;
  /** Flujo directo en HTTPS, el que suena en la página. */
  audio?: string;
  /** Atenuación que la nivela con las demás; la mide `scripts/measure-loudness.py`. */
  gain?: number;
  /**
   * Potencia de transmisión en watts, de las tarifas publicadas 2027. Una
   * entrada por siglas: las emisoras que salen en AM y FM traen dos.
   */
  power: { callSign: string; watts: number }[];
  /** Tarifa 2027 por spot, en pesos: cuatro cifras, en el orden de `spots`. */
  rates: number[];
}

/** Las cuatro duraciones de spot de la tarifa, con las palabras que caben en cada una. */
export const spots = [
  { length: '10"', words: 25 },
  { length: '20"', words: 60 },
  { length: '30"', words: 75 },
  { length: '40"', words: 100 },
] as const;

/** La nota al pie de la tarifa publicada. */
export const ratesNote = 'Noticiarios y programas especiales: +30 %.';

export interface City {
  city: string;
  /** Coordenadas de GeoNames y su proyección en el mapa; las pone `scripts/make-map.py`. */
  lat: number;
  lon: number;
  x: number;
  y: number;
  stations: Station[];
}

export interface State {
  state: string;
  cities: City[];
}

export const stations: State[] = data;

/**
 * Los conteos del directorio, calculados una vez: la página de Radio los
 * muestra en su encabezado y el mapa los usa en su texto accesible.
 */
export const totals = {
  stations: stations.reduce(
    (n, state) => n + state.cities.reduce((m, city) => m + city.stations.length, 0),
    0,
  ),
  cities: stations.reduce((n, state) => n + state.cities.length, 0),
  states: stations.length,
};
