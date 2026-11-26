import RatingForm from './rating-form'
import WatchlistButton from './watchlist-button'


export default async function FilmDetail({ params }) {

    // In Next 15+ params è una Promise: va risolta con await
    const {id} = await params;
    // Chiede a TMDB i dettagli completi del film
    const response = await fetch("https://api.themoviedb.org/3/movie/" + id, {
        headers: { Authorization: "Bearer " + process.env.TMDB_API_KEY },
    });
    const movie = await response.json();

    return (
        <div className="container-detail">
            <div className="detail-content">
                <div className="detail-title">
                    <h2>{movie.title}</h2>
                </div>
                <div className="detail-poster">
                    <img src={"https://image.tmdb.org/t/p/w500" + movie.poster_path} alt={movie.title} />
                    <WatchlistButton tmdbId={movie.id} adult={movie.adult} poster={movie.poster_path} original_lang={movie.original_language} runtime={movie.runtime} release_date={movie.release_date} stato={movie.status} title={movie.title} tagline={movie.tagline} overview={movie.overview}/>
                </div>
                <div className="detail-info">
                    <p>Release date: {movie.release_date}</p>
                    <p>Runtime: {movie.runtime} min</p>
                    <p>Original language: {movie.original_language}</p>
                    <RatingForm tmdbId={movie.id} adult={movie.adult} poster={movie.poster_path} original_lang={movie.original_language} runtime={movie.runtime} release_date={movie.release_date} stato={movie.status} title={movie.title} tagline={movie.tagline} overview={movie.overview}/>
                </div>
                <div className="detail-overview">
                    <p className="detail-tagline">{movie.tagline}</p>
                    <p>{movie.overview}</p>
                </div>
            </div>
        </div>
    )
}