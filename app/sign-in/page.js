import SignInForm from './sign-in-form'

export const instant = false

export const metadata = {
    title: 'Sign In',
}

export default function SignInPage() {
    return (
        <div className="container-panel">
            <SignInForm />
        </div>
    )
}