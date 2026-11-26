'use server'

import pool from '@/lib/db'

export async function checkUsername(username) {
    try {
        const [rows] = await pool.query('SELECT username FROM users WHERE username = ?', [username])
        return rows.length > 0 ? 'exists' : 'not_found'
    } catch (error) {
        console.error('Errore durante la connessione al database:', error)
        return 'error'
    }
}

// Inserisce un nuovo utente nel database
export async function insertUser(user) {
    try {
        await pool.query('INSERT INTO users (username, password) VALUES (?, ?)', [user.username, user.password])
        return 'ok'
    } catch (error) {
        console.error('Errore durante la connessione al database:', error)
        return 'error'
    }
}
