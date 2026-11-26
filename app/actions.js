'use server'

import pool from '@/lib/db'

// Ritorna i film nella watchlist dell'utente
export async function getUserWatchlist(username) {
    try {
        // JOIN: unisce utente, watchlist e film
        const [rows] = await pool.query(
            `SELECT film.title, film.poster
             FROM watchlist
             JOIN users ON users.id_user = watchlist.id_user
             JOIN film ON film.id_film = watchlist.id_film
             WHERE users.username = ?
             ORDER BY film.title`,
            [username]
        )
        return rows
    } catch (error) {
        console.error(error.message)
        return []
    }
}

// Ritorna i film votati/recensiti dall'utente
export async function getUserWatched(username) {
    try {
        const [rows] = await pool.query(
            `SELECT film.title, film.poster, watched.vote, watched.review
             FROM watched
             JOIN users ON users.id_user = watched.id_user
             JOIN film ON film.id_film = watched.id_film
             WHERE users.username = ?
             ORDER BY film.title`,
            [username]
        )
        return rows
    } catch (error) {
        console.error(error.message)
        return []
    }
}
