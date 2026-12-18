type BaseExperience = {
  initDate: string;
  title: string;
  company: string;
  /** Rendered as bullets in place of `shortDescription`, which stays as the plain-text summary for `llms.txt`. */
  highlights?: string[];
};

type WithDescriptions =
  | {
      shortDescription: string;
      fullDescription?: string;
    }
  | {
      fullDescription: string;
      shortDescription?: string;
    };

type CurrentExperience = BaseExperience &
  WithDescriptions & {
    current: true;
    finishDate?: never;
  };

type PastExperience = BaseExperience &
  WithDescriptions & {
    current: false;
    finishDate: string;
  };

export type Experience = CurrentExperience | PastExperience;
