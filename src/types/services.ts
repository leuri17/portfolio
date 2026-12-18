export type Service = {
  id: string;
  name: string;
  summary: string;
  bestFor: string;
  deliverables: string[];
  notIncluded?: string[];
  scope: string;
};

export type ProcessStep = {
  name: string;
  description: string;
};

export type Maintenance = {
  name: string;
  summary: string;
};

export type Booking = {
  label: string;
  url: string | null;
};
