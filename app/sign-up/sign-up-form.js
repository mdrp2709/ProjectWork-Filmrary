'use client'
import { checkUsername, insertUser } from './actions'
import { showAlert } from '@/lib/alert'

export default function SignUpForm() {
    // Regole password: ogni voce ha un test e un messaggio di errore
    const passwordRules = [
    {test:(p) => p.length >= 8 , message:'Password must be at least 8 characters' },
    {test:(p) => p.length <= 20 , message:'Password must be at most 20 characters' },
    {test:(p) => /[a-z]/.test(p), message:'Password must contain at least one lowercase letter' },
    {test:(p) => /[A-Z]/.test(p), message:'Password must contain at least one uppercase letter' },
    {test:(p) => /[0-9]/.test(p), message:'Password must contain at least one number' },
    {test:(p) => /[!@#$%^&*()_+]/.test(p), message:'Password must contain at least one special character' }
    ]
    return (
        <form
            className="panel sign-up-panel"
            onSubmit={async (e) => {
                e.preventDefault()
                const usernameStatus = await checkUsername(e.target.username.value)
                if (usernameStatus === 'exists') {
                    showAlert('Username already exists','warn')
                }else if (usernameStatus === 'error') {
                    showAlert('Problem with database, please try again later','warn')
                }else{
                    if (e.target.password.value !== e.target.confirmPassword.value) {
                        const confirmPsw=document.getElementById('confirmPassword');
                        confirmPsw.style.borderColor='red'
                        showAlert('Passwords do not match','warn')
                    }else{
                        const password = e.target.password.value;
                        // Si ferma alla prima regola non superata
                        const failedRule = passwordRules.find((rule) => !rule.test(password)); 
                        if (failedRule) {
                            showAlert(failedRule.message , 'warn' )
                        }
                        else{
                            const user = {
                                username: e.target.username.value,
                                password: e.target.password.value
                            }
                            // Salva il nuovo utente nel database
                            const insertStatus = await insertUser(user)
                            if (insertStatus === 'error') {
                                showAlert('Problem with database, please try again later','warn')
                            }else{
                                showAlert('Username and password available','success')
                                // Reindirizza alla pagina di login
                                window.location.href = '/sign-in'
                            }
                        }
                    }
                }
            }}
        >
            <h2 className="sign-up-title">Sign up</h2>
            <div className="form-group">
                <div className="form-group-label">
                    <label htmlFor="username">Username</label>
                    <label htmlFor="username">Obbligatorio</label>
                </div>
                <input id="username" name="username" type="text" className="form-control" required/>
            </div>
            <div className="form-group">
                <div className="form-group-label">
                    <label htmlFor="password" required>Password</label>
                    <label htmlFor="password">Obbligatorio</label>
                </div>
                <input id="password" name="password" type="password" className="form-control" required/>
            </div>
            <div className="good-psw">
                <p>For a good password, use:</p>
                <ul>
                    <li><i>At least</i> 8 characters</li>
                    <li>Include <i>uppercase</i> and <i>lowercase</i> letters</li>
                    <li>Include <i>numbers</i></li>
                    <li>Include <i>special</i> characters</li>
                </ul>
            </div>
            <div className="form-group" id="confirm-password-group">
                <div className="form-group-label">
                    <label htmlFor="confirmPassword" required>Confirm Password</label>
                    <label htmlFor="confirmPassword">Obbligatorio</label>
                </div>
                <input id="confirmPassword" name="confirmPassword" type="password" className="form-control" required/>
            </div>
            <button className="btn-signUp">Sign Up</button>
        </form>
    )
}
