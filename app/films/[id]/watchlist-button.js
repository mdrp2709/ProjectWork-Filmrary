'use client'

import { useEffect, useState } from 'react'
import { useAuth } from '@/components/AuthProvider'
import { showAlert } from '@/lib/alert'
import { getIdUser, getIdFilm, saveFilm, AlreadyInWatchlist, addToWatchlist, removeFromWatchlist } from './actions'

export default function WatchlistButton({ tmdbId, adult, poster, original_lang, runtime, release_date, stato, title, tagline, overview }) {
    const { user } = useAuth()
    const [inList, setInList] = useState(false)

    // Al mount: se il film è già in watchlist, il bottone nasce giallo
    useEffect(() => {
        if (!user) return

        let active = true;
        (async () => {
            const idUser = await getIdUser(user.name)
            const idFilm = await getIdFilm(tmdbId)
            if (!idFilm) return
            const already = await AlreadyInWatchlist(idUser, idFilm)
            if (active) setInList(already)
        })()

        return () => {
            active = false
        }
    }, [user, tmdbId])

    // Toggle: rimuove se è già in lista, altrimenti aggiunge
    async function handleClick() {
        const idUser = await getIdUser(user.name)
        let idFilm = await getIdFilm(tmdbId)

        // Il film potrebbe non esistere ancora (mai votato): lo inserisco prima
        if (!idFilm) {
            const insFilm = await saveFilm(tmdbId, adult, poster, original_lang, runtime, release_date, stato, title, tagline, overview)
            if (insFilm === 'error') {
                showAlert('Problem with database, please try again later', 'warn')
                return
            }
            idFilm = await getIdFilm(tmdbId)
            if (!idFilm) {
                showAlert('Problem with database, please try again later', 'warn')
                return
            }
        }

        // Toggle: se è già in lista rimuovo, altrimenti aggiungo
        if (inList) {
            const result = await removeFromWatchlist(idUser, idFilm)
            if (result === 'error') {
                showAlert('Problem with database, please try again later', 'warn')
                return
            }
            setInList(false)
        } else {
            const result = await addToWatchlist(idUser, idFilm)
            if (result === 'error') {
                showAlert('Problem with database, please try again later', 'warn')
                return
            }
            setInList(true)
        }
    }

    return (
        <button
            type="button"
            className={"addWatchlist-btn" + (inList ? " active" : "")}
            onClick={handleClick}
            disabled={!user}
            aria-pressed={inList}
            aria-label="Add to watchlist"
        ></button>
    )
}