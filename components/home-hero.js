'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useAuth } from '@/components/AuthProvider'
import UserLibrary from '@/components/user-library'



const INTERVAL_MS = 15000
const SLIDES_PER_VIEW = 5

export default function HomeHero({ movies }) {
    const { user, loading } = useAuth()
    const [currentIndex, setCurrentIndex] = useState(0)
    const maxIndex = Math.max(1, movies.length - SLIDES_PER_VIEW + 1)

    useEffect(() => {
        const id = setInterval(() => {
            setCurrentIndex((index) => (index + 1) % maxIndex)
        }, INTERVAL_MS)

        return () => clearInterval(id)
    }, [maxIndex])

    if (loading) return null

    function goTo(step) {
        setCurrentIndex((index) => (index + step + maxIndex) % maxIndex)
    }

    return (
        <> 
            {!user && (
                <div className="theater-container">
                    <img src="/theater.jpg" className="theater-img" alt="Sala cinematografica" />
                    <div className="site-desription">
                        <p><i>Review</i> movies you've watched.</p>
                        <p>Read what <i>people</i> thinks about movies.</p>
                        <p>Create your own <i>watchlist</i>.</p>
                    </div>
                </div>
            )}
            {user && (
                <>
                    <div className="slider-container">
                        <div
                            className="slider"
                            style={{ transform: `translateX(-${currentIndex * (100 / SLIDES_PER_VIEW)}%)` }}
                        >
                            {movies.map((movie) => (
                                <Link key={movie.id} href={`/films/${movie.id}`} className="slide">
                                    <img
                                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                                        alt={movie.title}
                                    />
                                </Link>  
                            ))}
                        </div>
                        <button className="prev" onClick={() => goTo(-1)}>❮</button>
                        <button className="next" onClick={() => goTo(1)}>❯</button>
                    </div>
                    <UserLibrary />
                </>
            )}
        </>
    )
}
