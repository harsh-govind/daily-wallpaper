export type ChartBar = {
  key: string;
  ratio: number;
  color: string;
  faded?: boolean;
};

export type ChartLabel = {
  index: number;
  text: string;
};

export type ChartThreshold = {
  ratio: number;
  label: string;
};

export type BarChartContent = {
  bars: ChartBar[];
  labels: ChartLabel[];
  threshold?: ChartThreshold;
  marker?: number;
};

export type ListRow = {
  key: string;
  leading: string;
  title: string;
  detail?: string;
  trailing: string;
  emphasis?: boolean;
};
