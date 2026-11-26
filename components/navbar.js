'use client'

import Link from 'next/link'
import { useAuth } from "@/components/AuthProvider";

export default function Navbar() {
    const { user, loading,logout } = useAuth();
    if (loading) return null;

    return(
        <nav>
            <Link href="/" className="container-logo"><img src="/logo.png"/>Filmrary</Link>
            <div className="container-menu">
                <a href="/">HOME</a>
                <a href="/films">FILMS</a>
                {!user && (
                    <>
                        <a href="/sign-in">SIGN IN</a>
                        <a href="/sign-up">CREATE ACCOUNT</a>
                    </>
                )}
                {user && (
                    <>
                        <a href="/" onClick={logout}>SIGN OUT</a>
                    </>
                )}
            </div>
            <div className="search-container">
                <input type="text" className="form-search search-input"/>
                <i className="fas fa-search search-icon"></i>
            </div>
            
        </nav>
    )
}