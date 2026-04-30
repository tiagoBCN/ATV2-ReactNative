export type Stat = {
  name: string;
  value: number;
};

export type Pokemon = {
  id: number;
  name: string;
  image: string;
  types: string[];
  stats: Stat[];
};