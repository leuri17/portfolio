/** Joins items for a sentence, so the last pair reads "a, b and c". */
export const andList = (items: string[]) => items.join(', ').replace(/, ([^,]+)$/, ' and $1');
