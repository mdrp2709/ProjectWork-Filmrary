import SignUpForm from './sign-up-form'

export const instant = false

export const metadata = {
    title: 'Sign Up',
}

export default function SignUpPage() {
    return (
        <div className="container-panel">
            <SignUpForm />
        </div>
    )
}
