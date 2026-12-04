export type DialArc = {
  from: number;
  to: number;
  color: string;
};

export type SunDialContent = {
  arcs: DialArc[];
  markers: number[];
  hourMarks: number;
  hour12: boolean;
  centerValue: string;
  centerLabel: string;
};
