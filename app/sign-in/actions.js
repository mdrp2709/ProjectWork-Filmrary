'use server'

import pool from '@/lib/db'

// Controlla se lo username esiste già
export async function checkUsername(username) {
    try {
        const [rows] = await pool.query('SELECT username FROM users WHERE username = ?', [username])
        return rows.length > 0 ? 'exists' : 'not_found'
    } catch (error) {
        return 'error'
    }
}

// Verifica che username e password corrispondano
export async function checkPassword(username, password) {
    try {
        const [rows] = await pool.query('SELECT password FROM users WHERE username = ?', [username])
        return rows.length > 0 && rows[0].password === password ? 'correct' : 'wrong'
    } catch (error) {
        return 'error'
    }
}
