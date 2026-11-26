'use server'

import pool from '@/lib/db'

export async function getUserWatchlist(username) {
    try {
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
