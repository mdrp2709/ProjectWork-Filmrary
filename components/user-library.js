'use client'

import { useEffect, useState } from 'react'
import { useAuth } from '@/components/AuthProvider'
import { getUserWatchlist, getUserWatched } from '@/app/actions'

export default function UserLibrary() {
    const { user } = useAuth()
    const [watchlist, setWatchlist] = useState([])
    const [watched, setWatched] = useState([])

    // Al mount (e al cambio utente): carica le due liste dal database
    useEffect(() => {
        if (!user) return

        // Flag di cleanup: evita setState se il componente viene smontato
        let active = true;
        (async () => {
            const list = await getUserWatchlist(user.name)
            if (active) setWatchlist(list)
            const watchedList = await getUserWatched(user.name)
            if (active) setWatched(watchedList)
        })()

        return () => {
            active = false
        }
    }, [user])

    return (
        <div className="user-library">
            <section className="library-section">
                <h3 className="library-title">My Watchlist</h3>
                {watchlist.length === 0 ? (
                    <p className="library-empty">No movies in your watchlist yet.</p>
                ) : (
                    <div className="library-row">
                        {watchlist.map((item, i) => (
                            <div className="library-card" key={i}>
                                <img
                                    className="library-poster"
                                    src={`https://image.tmdb.org/t/p/w300${item.poster}`}
                                    alt={item.title}
                                />
                                <p className="library-film-title">{item.title}</p>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            <section className="library-section">
                <h3 className="library-title">My Reviews</h3>
                {watched.length === 0 ? (
                    <p className="library-empty">No reviewed movies yet.</p>
                ) : (
                    <div className="library-row">
                        {watched.map((item, i) => (
                            <div className="library-card" key={i}>
                                <img
                                    className="library-poster"
                                    src={`https://image.tmdb.org/t/p/w300${item.poster}`}
                                    alt={item.title}
                                />
                                <p className="library-film-title">{item.title}</p>
                                <p className="library-vote">Vote: {item.vote}/5</p>
                                <p className="library-review">{item.review || 'No review'}</p>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    )
}
