'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useAuth } from '@/components/AuthProvider'
import UserLibrary from '@/components/user-library'



// Millisecondi tra uno scorrimento automatico e l'altro
const INTERVAL_MS = 15000
// Quanti film mostrare per volta
const SLIDES_PER_VIEW = 5

export default function HomeHero({ movies }) {
    const { user, loading } = useAuth()
    const [currentIndex, setCurrentIndex] = useState(0)
    // Ultima posizione possibile dello slider
    const maxIndex = Math.max(1, movies.length - SLIDES_PER_VIEW + 1)

    useEffect(() => {
        // Autoplay: avanza da solo ogni INTERVAL_MS
        const id = setInterval(() => {
            setCurrentIndex((index) => (index + 1) % maxIndex)
        }, INTERVAL_MS)

        return () => clearInterval(id)
    }, [maxIndex])

    if (loading) return null

    // Cambia slide avanti/indietro (con ritorno circolare)
    function goTo(step) {
        setCurrentIndex((index) => (index + step + maxIndex) % maxIndex)
    }

    return (
        <> 
            {/* Ospite non loggato: vetrina statica */}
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
            {/* Utente loggato: slider + libreria personale */}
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
