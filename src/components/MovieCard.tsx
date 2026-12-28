import { Bookmark, Star, ArrowUpRight } from 'lucide-react';
import type { Movie } from '../types/movie';
export function MovieCard({ movie, saved, onSave, onOpen }: { movie:Movie; saved:boolean; onSave:()=>void; onOpen:()=>void }) {
  return <article className="movie-card">
    <button className="poster-button" onClick={onOpen} aria-label={`View ${movie.title} details`}>
      <img className="poster" src={movie.posterUrl} alt={`${movie.title} poster`} loading="lazy" />
      <span className="poster-shade" />
      <span className="card-view">View details <ArrowUpRight size={15}/></span>
      <span className="card-rating"><Star size={13} fill="currentColor"/> {movie.imdbRating.toFixed(1)}</span>
    </button>
    <button className={`save-card ${saved?'saved':''}`} aria-label={saved?'Remove from watchlist':'Add to watchlist'} onClick={onSave}><Bookmark size={17} fill={saved?'currentColor':'none'}/></button>
    <div className="card-copy"><div className="card-kicker">{movie.releaseYear} <i/> {movie.industry}</div><button className="title-link" onClick={onOpen}>{movie.title}</button><div className="card-genres">{movie.genres.slice(0,2).join(' · ')}</div></div>
  </article>;
}
