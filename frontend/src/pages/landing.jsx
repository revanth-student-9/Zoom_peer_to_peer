import React, { useState } from 'react';
import Tilt from 'react-parallax-tilt';
import { Link, useNavigate } from 'react-router-dom';
import './landingAuth.css';

export default function LandingPage() {
    const router = useNavigate();
    const [isJoining, setIsJoining] = useState(false);

    const handleJoinGuest = () => {
        setIsJoining(true);
        // Add a 2-second transition animation before routing
        setTimeout(() => {
            router("/aljk23");
        }, 2000);
    };

    return (
        <div className='ultraDarkTheme'>
            {/* Transition Overlay */}
            <div className={`transitionOverlay ${isJoining ? 'active' : ''}`}>
                <div className='transitionContent'>
                    <div className='spinner'></div>
                    <div className='transitionText'>Preparing <span>Secure Room</span>...</div>
                </div>
            </div>

            <div className='meshBackground'></div>
            
            <nav className='navContainer'>
                <div className='logo'>
                    Peer<span>Stream</span>
                </div>
                <div className='navLinks'>
                    <span className='navLink' onClick={handleJoinGuest}>Join as Guest</span>
                    <span className='navLink' onClick={() => router("/auth")}>Register</span>
                    <button className='neonButton' onClick={() => router("/auth")}>
                        Login
                    </button>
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
                            <Link to="/auth" className='ctaButton synthCta'>Get Started</Link>
                            <button className='secondaryButton synthSecondary' onClick={handleJoinGuest}>Explore as Guest</button>
                        </div>
                    </div>
                </Tilt>
            </div>
        </div>
    );
}
