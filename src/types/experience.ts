type BaseExperience = {
  initDate: string;
  title: string;
  company: string;
  shortDescription: string;
  /** Rendered as bullets in place of `shortDescription`, which stays as the plain-text summary for `llms.txt`. */
  highlights?: string[];
};

type CurrentExperience = BaseExperience & {
  current: true;
  finishDate?: never;
};

type PastExperience = BaseExperience & {
  current: false;
  finishDate: string;
};

export type Experience = CurrentExperience | PastExperience;
