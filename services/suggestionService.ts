
import type { Scheme } from '../types';

export const getSchemeSuggestion = (description: string, schemes: Scheme[]): Scheme | null => {
  if (!description) return null;
  const lowerCaseDescription = description.toLowerCase();
  
  for (const scheme of schemes) {
    for (const keyword of scheme.keywords) {
      if (lowerCaseDescription.includes(keyword)) {
        return scheme;
      }
    }
  }
  
  return null;
};
