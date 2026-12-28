import type { Movie, MoviePreferences } from '../types/movie';
export function recommend(movies: Movie[], prefs: MoviePreferences, watched: string[] = [], limit = 8): Movie[] {
  return movies.filter(m => !prefs.excludeWatched || !watched.includes(m.id))
    .filter(m => !prefs.genres.length || prefs.genres.some(g => m.genres.includes(g)))
    .filter(m => prefs.industry === 'All industries' || m.industry === prefs.industry)
    .filter(m => prefs.language === 'Any language' || m.originalLanguage === prefs.language)
    .filter(m => m.imdbRating >= prefs.minRating)
    .filter(m => prefs.platform === 'Any platform' || m.ottPlatforms.includes(prefs.platform))
    .filter(m => prefs.period === 'Any time' || (prefs.period === '2020s' ? m.releaseYear >= 2020 : prefs.period === '2010s' ? m.releaseYear >= 2010 && m.releaseYear < 2020 : m.releaseYear < 2010))
    .filter(m => !prefs.mood || m.mood.includes(prefs.mood))
    .sort((a,b) => b.imdbRating-a.imdbRating || b.releaseYear-a.releaseYear).slice(0,limit);
}
export function similarMovies(all: Movie[], source: Movie, limit = 8): Movie[] {
  return all.filter(m => m.id !== source.id).map(m => {
    let score = m.genres.filter(g => source.genres.includes(g)).length * 3;
    score += m.themes.filter(t => source.themes.includes(t)).length * 2;
    if (m.director === source.director) score += 4;
    if (m.originalLanguage === source.originalLanguage) score += 1;
    if (m.industry === source.industry) score += 1;
    return { movie:m, score };
  }).sort((a,b) => b.score-a.score || b.movie.imdbRating-a.movie.imdbRating).slice(0,limit).map(x => x.movie).sort((a,b) => b.imdbRating-a.imdbRating);
}
