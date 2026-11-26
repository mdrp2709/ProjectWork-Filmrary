'use server'

import pool from '@/lib/db'

/* ----------------------------------GET-------------------------------*/

// Voto dell'utente per il film (0 se non ha votato)
export async function getRating(idUser, idFilm) {
    try {
        const [rows] = await pool.query(
            'SELECT vote FROM watched WHERE id_user = ? AND id_film = ?',
            [idUser, idFilm]
        )
        return rows.length > 0 ? rows[0].vote : 0
    } catch (error) {
        return 0
    }
}

// Recensione salvata dell'utente ('' se assente)
export async function getReview(idUser, idFilm) {
    try {
        const [rows] = await pool.query(
            'SELECT review FROM watched WHERE id_user = ? AND id_film = ?',
            [idUser, idFilm]
        )
        return rows.length > 0 && rows[0].review ? rows[0].review : ''
    } catch (error) {
        return ''
    }
}

// id interno del film partendo dall'id TMDB
export async function getIdFilm(tmdbId) {
    try {
        const [rows] = await pool.query(
            'SELECT id_film FROM film WHERE id_tmdb = ?',
            [tmdbId]
        )
        return rows.length > 0 ? rows[0].id_film : null
    } catch (error) {
        console.error(error.message)
        return null
    }
}

// id interno dell'utente partendo dallo username
export async function getIdUser(username) {
    try {
        const [rows] = await pool.query(
            'SELECT id_user FROM users WHERE username = ?',
            [username]
        )
        return rows.length > 0 ? rows[0].id_user : null
    } catch (error) {
        console.error(error.message)
        return null
    }
}

/* ----------------------------------CHECK-------------------------------*/

// True se il film è già presente nella tabella film
export async function filmAlreadyInsert(tmdbId){
        try {
            const idFilm = await getIdFilm(tmdbId)
            return idFilm !== null
        } catch (error) {
            console.error(error.message)
            return false
        }
}

// True se esiste già un voto di quell'utente per quel film
export async function ratingAlreadyInsert(idUser, idFilm) {
    try {
        const [rows] = await pool.query(
            'SELECT id_user, id_film FROM watched WHERE id_user = ? AND id_film = ?',
            [idUser, idFilm]
        )
        return rows.length > 0
    } catch (error) {
        return false
    }
}

// True se il film è già nella watchlist dell'utente
export async function AlreadyInWatchlist(idUser, idFilm) {
    try {
        const [rows] = await pool.query(
            'SELECT id_user FROM watchlist WHERE id_user = ? AND id_film = ?',
            [idUser, idFilm]
        )
        return rows.length > 0
    } catch (error) {
        console.error(error.message)
        return false
    }
}

/* ----------------------------------INSERT-------------------------------*/

// Salva i dati TMDB del film nella tabella film
export async function saveFilm(tmdbId, adult, poster, original_lang, runtime, release_date, stato, title, tagline, overview){
    try {
        await pool.query(
            'INSERT INTO film (id_tmdb, adult, poster, original_lang, runtime, release_date, stato, title, tagline, overview) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [tmdbId, adult, poster, original_lang, runtime, release_date, stato, title, tagline, overview]
        )
        return 'ok'
    } catch (error) {
        console.error(error.message)
        return 'error'
    }
}

// Inserisce il primo voto (nella tabella watched)
export async function saveRating(idUser, idFilm, rating) {
    try {
        await pool.query(
            'INSERT INTO watched (id_user, id_film, vote) VALUES (?, ?, ?)',
            [idUser, idFilm, rating]
        )
        return 'ok'
    } catch (error) {
        console.error(error.message)
        return 'error'
    }
}

// Aggiunge alla watchlist (INSERT IGNORE evita duplicati)
export async function addToWatchlist ( idUser, idFilm ) 
{ 
    try { 
        await pool.query( 
            'INSERT IGNORE INTO watchlist (id_user, id_film) VALUES (?, ?)' ,
            [idUser, idFilm]
        )
        return 'ok' 
    } catch (error) { 
        console.error(error.message)
        return 'error' 
    }
}

/* ----------------------------------UPDATE-------------------------------*/

// Aggiorna la recensione esistente
export async function updateReview(idUser, idFilm, review) {
    try {
        await pool.query(
            'UPDATE watched SET review = ? WHERE id_user = ? AND id_film = ?',
            [review, idUser, idFilm]
        )
        return 'ok'
    } catch (error) {
        console.error(error.message)
        return 'error'
    }
}

// Aggiorna il voto esistente
export async function updateVote(idUser, idFilm, rating) {
    try {
        await pool.query(
            'UPDATE watched SET vote = ? WHERE id_user = ? AND id_film = ?',
            [rating, idUser, idFilm]
        )
        return 'ok'
    } catch (error) {
        console.error(error.message)
        return 'error'
    }
}

/* ----------------------------------DELETE-------------------------------*/

// Rimuove il film dalla watchlist
export async function removeFromWatchlist ( idUser, idFilm ) 
{ 
    try { 
        await pool.query( 
            'DELETE FROM watchlist WHERE id_user = ? AND id_film = ?',
            [idUser, idFilm]
        )
        return 'ok' 
    } catch (error) { 
        console.error(error.message)
        return 'error' 
    }
}