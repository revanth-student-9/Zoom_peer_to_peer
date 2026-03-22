import React, { useState, useContext } from 'react';
import Tilt from 'react-parallax-tilt';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import './landingAuth.css';

export default function LandingPage() {
    const router = useNavigate();
    const { userData, handleLogout } = useContext(AuthContext);

    const handleGetStarted = () => {
        if (userData) {
            router("/webrtc");
        } else {
            router("/auth");
        }
    };

    return (
        <div className='ultraDarkTheme'>
            <div className='meshBackground'></div>
            
            <nav className='navContainer'>
                <div className='logo'>
                    Peer<span>Stream</span>
                </div>
                <div className='navLinks'>
                    {!userData ? (
                        <>
                            <span className='navLink' onClick={() => router("/auth")}>Register</span>
                            <button className='neonButton' onClick={() => router("/auth")}>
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

            <div className="heroSection tiltCard">
                <Tilt 
                    perspective={1000} 
                    scale={1.05} 
                    gyroscope={true} 
                    tiltMaxAngleX={15} 
                    tiltMaxAngleY={15}
                    className="hero-tilt-wrapper"
                >
                    <div className="hero-card">
                        <h1 className='heroTitle floatingText'>
                            Next-Gen Video Calling,<br />
                            <span className="pinkNeon">Reimagined.</span>
                        </h1>
                        
                        <p className='heroSubtitle floatingSubtitle'>
                            Experience ultra-low latency, crystal clear video conferencing with PeerStream. Built for modern teams and seamless connections.
                        </p>
                        
                        <div className='buttonContainer floatingButtons'>
                            <button onClick={handleGetStarted} className='ctaButton synthCta'>Get Started</button>
                            <button onClick={() => router(userData ? "/join-meeting" : "/auth")} className='secondaryButton synthSecondary'>Join Meeting</button>
                        </div>
                    </div>
                </Tilt>
            </div>
        </div>
    );
}
