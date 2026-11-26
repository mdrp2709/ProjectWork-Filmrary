// Mostra un alert personalizzato costruito a mano nel DOM
export function showAlert(message,type) {
    const overlay = document.createElement('div')
    overlay.className = 'alert-overlay'

    const box = document.createElement('div')
    box.className = 'alert-box'
    box.classList.add(type)

    const text = document.createElement('p')
    text.className = 'alert-message'
    text.textContent = message

    const button = document.createElement('button')
    button.className = 'alert-close'
    button.textContent = 'OK'

    // Chiude l'alert rimuovendolo dal DOM
    const close = () => overlay.remove()

    button.addEventListener('click', close)
    overlay.addEventListener('click', (e) => {
        // Chiude solo se si clicca fuori dal box
        if (e.target === overlay) {
            close()
        }
    })

    box.append(text, button)
    overlay.appendChild(box)
    document.body.appendChild(overlay)
}
