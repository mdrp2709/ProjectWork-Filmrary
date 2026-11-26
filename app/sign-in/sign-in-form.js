'use client'
import { checkUsername, checkPassword } from './actions'
import { showAlert } from '@/lib/alert'
import { useRouter } from 'next/navigation';
import { useAuth } from "@/components/AuthProvider";



export default function SignInForm() {
    const { setLoggedUser} = useAuth()
    const router = useRouter();
    return (
        <form 
        className="panel sign-in-panel" 
        onSubmit={async (e) => {
            // All'invio: controlla prima lo username, poi la password
            e.preventDefault()
            const { username, password } = e.target
            const usernameStatus = await checkUsername(username.value)
            if (usernameStatus === 'not_found') {
                showAlert('Username does not exist', 'warn')
            }else if (usernameStatus === 'error') {
                showAlert('Problem with database, please try again later','warn')
            }else{
                const passwordStatus = await checkPassword(username.value, password.value)
                if (passwordStatus === 'wrong') {
                    showAlert('Password is incorrect', 'warn')
                }else if (passwordStatus === 'error') {
                    showAlert('Problem with database, please try again later','warn')
                }else{
                    showAlert('Sign in success', 'success')
                    // Salva l'utente loggato (localStorage + stato)
                    setLoggedUser({ name: username.value})
                    
                    // Vai alla home dopo il login
                    router.push("/");
                }
            }
        }}>
            <h2 className="sign-in-title">Sign in</h2>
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
            <button className="btn-signIn">Sign In</button>
        </form>
    )
}
