export type Pollutants = {
  pm25: number;
  pm10: number;
  no2: number;
  o3: number;
  so2: number;
  co: number;
};

export type PollenLevels = {
  birch: number;
  grass: number;
  alder: number;
};

export type TrendPoint = {
  hour: string;
  aqi: number;
};

export type CityAirQuality = {
  city: string;
  aqi: number;
  pollutants: Pollutants;
  pollen: PollenLevels;
  trend: TrendPoint[];
};

export const airQualityData: CityAirQuality[] = [
  {
    city: 'Helsinki',
    aqi: 42,
    pollutants: {
      pm25: 12,
      pm10: 20,
      no2: 18,
      o3: 35,
      so2: 4,
      co: 0.5,
    },
    pollen: {
      birch: 32,
      grass: 12,
      alder: 18,
    },
    trend: [
      { hour: '00', aqi: 38 },
      { hour: '03', aqi: 36 },
      { hour: '06', aqi: 40 },
      { hour: '09', aqi: 45 },
      { hour: '12', aqi: 48 },
      { hour: '15', aqi: 44 },
      { hour: '18', aqi: 43 },
      { hour: '21', aqi: 42 },
    ],
  },
  {
    city: 'Espoo',
    aqi: 39,
    pollutants: {
      pm25: 10,
      pm10: 18,
      no2: 16,
      o3: 33,
      so2: 3,
      co: 0.4,
    },
    pollen: {
      birch: 28,
      grass: 10,
      alder: 16,
    },
    trend: [
      { hour: '00', aqi: 34 },
      { hour: '03', aqi: 35 },
      { hour: '06', aqi: 37 },
      { hour: '09', aqi: 41 },
      { hour: '12', aqi: 43 },
      { hour: '15', aqi: 40 },
      { hour: '18', aqi: 39 },
      { hour: '21', aqi: 39 },
    ],
  },
  {
    city: 'Tampere',
    aqi: 51,
    pollutants: {
      pm25: 15,
      pm10: 24,
      no2: 20,
      o3: 37,
      so2: 5,
      co: 0.6,
    },
    pollen: {
      birch: 35,
      grass: 14,
      alder: 20,
    },
    trend: [
      { hour: '00', aqi: 44 },
      { hour: '03', aqi: 46 },
      { hour: '06', aqi: 49 },
      { hour: '09', aqi: 54 },
      { hour: '12', aqi: 57 },
      { hour: '15', aqi: 53 },
      { hour: '18', aqi: 52 },
      { hour: '21', aqi: 51 },
    ],
  },
  {
    city: 'Turku',
    aqi: 47,
    pollutants: {
      pm25: 13,
      pm10: 22,
      no2: 17,
      o3: 34,
      so2: 4,
      co: 0.5,
    },
    pollen: {
      birch: 30,
      grass: 11,
      alder: 17,
    },
    trend: [
      { hour: '00', aqi: 41 },
      { hour: '03', aqi: 40 },
      { hour: '06', aqi: 43 },
      { hour: '09', aqi: 49 },
      { hour: '12', aqi: 51 },
      { hour: '15', aqi: 48 },
      { hour: '18', aqi: 46 },
      { hour: '21', aqi: 47 },
    ],
  },
  {
    city: 'Oulu',
    aqi: 36,
    pollutants: {
      pm25: 9,
      pm10: 16,
      no2: 12,
      o3: 30,
      so2: 3,
      co: 0.4,
    },
    pollen: {
      birch: 24,
      grass: 9,
      alder: 13,
    },
    trend: [
      { hour: '00', aqi: 31 },
      { hour: '03', aqi: 30 },
      { hour: '06', aqi: 33 },
      { hour: '09', aqi: 38 },
      { hour: '12', aqi: 40 },
      { hour: '15', aqi: 37 },
      { hour: '18', aqi: 36 },
      { hour: '21', aqi: 36 },
    ],
  },
  {
    city: 'Rovaniemi',
    aqi: 29,
    pollutants: {
      pm25: 7,
      pm10: 14,
      no2: 10,
      o3: 26,
      so2: 2,
      co: 0.3,
    },
    pollen: {
      birch: 18,
      grass: 6,
      alder: 10,
    },
    trend: [
      { hour: '00', aqi: 24 },
      { hour: '03', aqi: 23 },
      { hour: '06', aqi: 26 },
      { hour: '09', aqi: 31 },
      { hour: '12', aqi: 33 },
      { hour: '15', aqi: 30 },
      { hour: '18', aqi: 29 },
      { hour: '21', aqi: 29 },
    ],
  },
  {
    city: 'Kuopio',
    aqi: 44,
    pollutants: {
      pm25: 11,
      pm10: 19,
      no2: 15,
      o3: 32,
      so2: 4,
      co: 0.5,
    },
    pollen: {
      birch: 29,
      grass: 12,
      alder: 15,
    },
    trend: [
      { hour: '00', aqi: 39 },
      { hour: '03', aqi: 38 },
      { hour: '06', aqi: 41 },
      { hour: '09', aqi: 46 },
      { hour: '12', aqi: 48 },
      { hour: '15', aqi: 45 },
      { hour: '18', aqi: 44 },
      { hour: '21', aqi: 44 },
    ],
  },
  {
    city: 'Lahti',
    aqi: 49,
    pollutants: {
      pm25: 14,
      pm10: 23,
      no2: 19,
      o3: 36,
      so2: 4,
      co: 0.6,
    },
    pollen: {
      birch: 31,
      grass: 13,
      alder: 18,
    },
    trend: [
      { hour: '00', aqi: 43 },
      { hour: '03', aqi: 42 },
      { hour: '06', aqi: 45 },
      { hour: '09', aqi: 50 },
      { hour: '12', aqi: 53 },
      { hour: '15', aqi: 50 },
      { hour: '18', aqi: 48 },
      { hour: '21', aqi: 49 },
    ],
  },
  {
    city: 'Jyväskylä',
    aqi: 41,
    pollutants: {
      pm25: 10,
      pm10: 17,
      no2: 14,
      o3: 31,
      so2: 3,
      co: 0.4,
    },
    pollen: {
      birch: 26,
      grass: 10,
      alder: 14,
    },
    trend: [
      { hour: '00', aqi: 35 },
      { hour: '03', aqi: 36 },
      { hour: '06', aqi: 38 },
      { hour: '09', aqi: 43 },
      { hour: '12', aqi: 45 },
      { hour: '15', aqi: 42 },
      { hour: '18', aqi: 41 },
      { hour: '21', aqi: 41 },
    ],
  },
  {
    city: 'Vaasa',
    aqi: 34,
    pollutants: {
      pm25: 8,
      pm10: 15,
      no2: 11,
      o3: 28,
      so2: 2,
      co: 0.3,
    },
    pollen: {
      birch: 22,
      grass: 8,
      alder: 12,
    },
    trend: [
      { hour: '00', aqi: 28 },
      { hour: '03', aqi: 29 },
      { hour: '06', aqi: 31 },
      { hour: '09', aqi: 36 },
      { hour: '12', aqi: 38 },
      { hour: '15', aqi: 35 },
      { hour: '18', aqi: 34 },
      { hour: '21', aqi: 34 },
    ],
  },
];