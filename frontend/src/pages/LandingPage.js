import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import './landingAuth.css';

export default function LandingPage() {
    const router = useNavigate();
    const { userData, handleLogout } = useContext(AuthContext);

    const handleGetStarted = () => {
        if (userData) {
            router("/webrtc"); // Direct to meeting dashboard if logged in
        } else {
            router("/auth"); // Go to login if not logged in
        }
    };

    return (
        <div className='ultraDarkTheme'>
            {/* CRT & Scanline Overlay */}
            <div className='crtOverlay'></div>

            {/* 3D Immersive Synthwave Background */}
            <div className='synthwaveBackground'>
                <div className='floorGrid'></div>
                <div className='wireframe cube1'></div>
                <div className='wireframe cube2'></div>
                <div className='wireframe cube3'></div>
            </div>
            
            <nav className='navContainer'>
                <div className='logo synthFont'>
                    Peer<span className='pinkNeon'>Stream</span>
                </div>
                <div className='navLinks'>
                    {!userData ? (
                        <>
                            <span className='navLink' onClick={() => router("/auth")}>Register</span>
                            <button className='neonButton synthButton' onClick={() => router("/auth")}>
                                Login
                            </button>
                        </>
                    ) : (
                        <div className='userProfileNav'>
                            <img src={userData.photoURL || "/default-avatar.png"} alt="Profile" className='navProfilePic' />
                            <span className='userNameNav'>{userData.name}</span>
                            <button className='neonButton synthButton meetingBtn' onClick={() => router("/webrtc")}>
                                Meeting
                            </button>
                            <button className='neonButton synthButton logoutBtn' onClick={handleLogout}>
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </nav>

            <div className="heroSection">
                <div className='heroPanel'>
                    <h1 className='heroTitle synthFont'>
                        Next-Gen Video Calling,<br />
                        <span className='pinkNeon'>Reimagined.</span>
                    </h1>
                    
                    <p className='heroSubtitle synthFont'>
                        Experience ultra-low latency, crystal clear video conferencing with PeerStream. Built for modern teams and seamless connections.
                    </p>
                    
                    <div className='buttonContainer'>
                        <button onClick={handleGetStarted} className='ctaButton synthCta'>Get Started</button>
                        <button onClick={() => router(userData ? "/join-meeting" : "/auth")} className='secondaryButton synthSecondary'>Join Meeting</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
