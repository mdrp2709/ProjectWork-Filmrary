/*----------------------Da Controllare-----------------*/

'use cache' // pagina messa in cache

import Link from 'next/link'

// URL base e header (token) per TMDB
const API = 'https://api.themoviedb.org/3'
const HEADERS = { Authorization: 'Bearer ' + process.env.TMDB_API_KEY }

export default async function FilmsPage() {
    // Prende la lista dei generi
    const genresRes = await fetch(`${API}/genre/movie/list?language=en-US`, { headers: HEADERS })
    const { genres } = await genresRes.json()

    // Una richiesta per genere, eseguite in parallelo
    const categories = await Promise.all(
        genres.map(async (genre) => {
            const res = await fetch(
                `${API}/discover/movie?language=en-US&sort_by=popularity.desc&with_genres=${genre.id}`,
                { headers: HEADERS }
            )
            const data = await res.json()
            return { id: genre.id, name: genre.name, movies: data.results }
        })
    )

    return (
        <div className="films-page">
            <h2 className="films-heading">Movies</h2>
            {categories.map((category) => (
                <section className="films-category" key={category.id}>
                    <h3 className="films-category-title">{category.name}</h3>
                    <div className="films-grid">
                        {category.movies.map((movie) => (
                            <Link className="film-card" key={movie.id} href={`/films/${movie.id}`}>
                                <img
                                    className="film-poster"
                                    src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                                    alt={movie.title}
                                />
                                <p className="film-title">{movie.title}</p>
                            </Link>
                        ))}
                    </div>
                </section>
            ))}
        </div>
    )
}
