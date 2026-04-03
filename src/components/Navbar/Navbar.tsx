'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

import Image from "next/image";

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <nav className="navbar">
            <div className="container nav-content">
                <Link href="/" className="logo">
                    <Image
                        src="/crm-logo.png"
                        alt="Gashwa CRM Logo"
                        width={180}
                        height={40}
                        priority
                    />
                </Link>
                <button className="mobile-menu-toggle" onClick={toggleMenu} aria-label="Toggle Menu">
                    {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
                <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
                    <ul className="nav-links">
                        <li><Link href="/" onClick={() => setIsMenuOpen(false)}>Home</Link></li>
                        <li><Link href="/about" onClick={() => setIsMenuOpen(false)}>About</Link></li>
                        <li><Link href="/features" onClick={() => setIsMenuOpen(false)}>Features</Link></li>
                        <li><Link href="/how-it-works" onClick={() => setIsMenuOpen(false)}>How it works</Link></li>
                        <li><Link href="/pricing" onClick={() => setIsMenuOpen(false)}>Pricing</Link></li>
                        <li><Link href="/blogs" onClick={() => setIsMenuOpen(false)}>Blogs</Link></li>
                        <li><Link href="/contact" onClick={() => setIsMenuOpen(false)}>Contact</Link></li>
                    </ul>
                    <div className="nav-actions">
                        <Link href="/contact" className="btn btn-outline" onClick={() => setIsMenuOpen(false)}>Login</Link>
                        <Link href="/contact" className="btn btn-primary" onClick={() => setIsMenuOpen(false)}>Book a Demo</Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
