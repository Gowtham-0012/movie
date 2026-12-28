export type Industry = 'Hollywood' | 'Bollywood' | 'Kollywood' | 'Tollywood' | 'Mollywood' | 'Sandalwood' | 'International';
export interface Movie {
  id: string; title: string; releaseYear: number; imdbRating: number; runtime: number;
  industry: Industry; genres: string[]; originalLanguage: string; availableLanguages: string[];
  director: string; cast: string[]; supportingCast: string[]; description: string;
  posterUrl: string; backdropUrl: string; ottPlatforms: string[]; trailerUrl: string;
  themes: string[]; mood: string[];
}
export type MoviePreferences = { genres: string[]; industry: string; language: string; minRating: number; platform: string; period: string; mood: string; excludeWatched: boolean };
