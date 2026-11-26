'use client'

import { useEffect, useRef, useState } from 'react'
import { useAuth } from '@/components/AuthProvider'
import { showAlert } from '@/lib/alert'
import { getRating, getReview, saveRating, updateReview, getIdUser, saveFilm, getIdFilm, filmAlreadyInsert, ratingAlreadyInsert, updateVote } from './actions'

export default function RatingForm({ tmdbId, adult, poster, original_lang, runtime, release_date, stato, title, tagline, overview}) {
    const { user } = useAuth()
    const [rating, setRating] = useState(0)
    const [review, setReview] = useState('')
    const hasVoted = useRef(false) // true se l'utente ha appena votato
    const isTyping = useRef(false) // true mentre l'utente sta digitando

        // Al caricamento: recupera il voto e la recensione già salvati per questo utente/film
    useEffect(() => {
        if (!user) return
        
        let active = true;
        (async () => {
            const idUser = await getIdUser(user.name)
            const idFilm = await getIdFilm(tmdbId)
            if (!idFilm) return
            const value = await getRating(idUser, idFilm)
            if (active && !hasVoted.current) setRating(value)
            const text = await getReview(idUser, idFilm)
            if (active && !isTyping.current) setReview(text)
        })()

        return () => {
            active = false
        }
    }, [user, tmdbId])

    



    // Clic su un ticket: salva (o aggiorna) il voto nel database
    async function handleChange(vote) {
        hasVoted.current = true
        setRating(vote)
        const alreadyInsert = await filmAlreadyInsert(tmdbId)
        if (alreadyInsert) {
            const idFilm = await getIdFilm(tmdbId)
            if (!idFilm) {
                showAlert('Problem with database, please try again later', 'warn')
                return
            }
            const idUser = await getIdUser(user.name)
            const alreadyRate = await ratingAlreadyInsert(idUser, idFilm)
            if (alreadyRate) {
                const update = await updateVote(idUser, idFilm, vote)
                if (update === 'error') {
                    showAlert('Problem with database, please try again later', 'warn')
                    return
                }
                return
            }
            
            const rating = await saveRating(idUser, idFilm, vote)
            if (rating === 'error') {
                showAlert('Problem with database, please try again later', 'warn')
                return
            }   
            return
        }
        const idUser = await getIdUser(user.name)
        const insFilm = await saveFilm(tmdbId, adult, poster, original_lang, runtime, release_date, stato, title, tagline, overview)
        if (insFilm === 'error') {
            showAlert('Problem with database, please try again later', 'warn')
            return
        }
        const idFilm = await getIdFilm(tmdbId)
        if (!idFilm) {
            showAlert('Problem with database, please try again later', 'warn')
            return
        }
        const alreadyRate = await ratingAlreadyInsert(idUser, idFilm)
        if (alreadyRate) {
            const update = await updateVote(idUser, idFilm, vote)
            if (update === 'error') {
                showAlert('Problem with database, please try again later', 'warn')
                return
            }
            return
        }
        const rating = await saveRating(idUser, idFilm, vote)
        if (rating === 'error') {
            showAlert('Problem with database, please try again later', 'warn')
            return
        }
    }

    // A ogni tasto: aggiorna lo stato della recensione
    function handleReviewChange(e) {
        isTyping.current = true
        setReview(e.target.value)
    }

    // All'uscita dal campo: salva la recensione nel database
    async function handleReviewBlur() {
        const idUser = await getIdUser(user.name)
        const idFilm = await getIdFilm(tmdbId)
        if (!idFilm) {
            showAlert('Problem with database, please try again later', 'warn')
            return
        }
        const result = await updateReview(idUser, idFilm, review)
        if (result === 'error') {
            showAlert('Problem with database, please try again later', 'warn')
        }
    }

    return (
        <form className="detail-rating" id="rating-form">
            <div className="detail-tickets">
                {Array.from({ length: 5 }, (_, i) => (
                    <div className="ticket-container" key={i}>
                        <input
                            type="radio"
                            name="rating"
                            id={"rating" + i}
                            value={i + 1}
                            checked={rating === i + 1}
                            disabled={!user}
                            onChange={() => handleChange(i + 1)}
                        />
                        <label className="ticket" htmlFor={"rating" + i}></label>
                    </div>
                ))}
            </div>
            <textarea
                className="detail-review-input"
                rows={4}
                placeholder={rating === 0 ? 'Vote first to write a review...' : 'Write the review...'}
                value={review}
                onChange={handleReviewChange}
                onBlur={handleReviewBlur}
                disabled={!user || rating === 0}
            ></textarea>
        </form>
    )
}