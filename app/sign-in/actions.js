'use server'

import pool from '@/lib/db'

export async function checkUsername(username) {
    try {
        const [rows] = await pool.query('SELECT username FROM users WHERE username = ?', [username])
        return rows.length > 0 ? 'exists' : 'not_found'
    } catch (error) {
        return 'error'
    }
}

export async function checkPassword(username, password) {
    try {
        const [rows] = await pool.query('SELECT password FROM users WHERE username = ?', [username])
        return rows.length > 0 && rows[0].password === password ? 'correct' : 'wrong'
    } catch (error) {
        return 'error'
    }
}
