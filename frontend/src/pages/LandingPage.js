import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import './landingAuth.css';

export default function LandingPage() {
    const router = useNavigate();
    const [isJoining, setIsJoining] = useState(false);
    const { userData, handleLogout } = useContext(AuthContext);

    const handleJoinGuest = () => {
        setIsJoining(true);
        // Add a 2-second transition animation before routing
        setTimeout(() => {
            router("/aljk23");
        }, 2000);
    };

    return (
        <div className='ultraDarkTheme'>
            {/* CRT & Scanline Overlay */}
            <div className='crtOverlay'></div>

            {/* Transition Overlay */}
            <div className={`transitionOverlay ${isJoining ? 'active' : ''}`}>
                <div className='transitionContent'>
                    <div className='spinner'></div>
                    <div className='transitionText'>Preparing <span>Secure Room</span>...</div>
                </div>
            </div>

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
                    <span className='navLink' onClick={handleJoinGuest}>Join as Guest</span>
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
                            <button className='neonButton synthButton meetingBtn' onClick={() => router("/home")}>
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
                        <Link to="/auth" className='ctaButton synthCta'>Get Started</Link>
                        <button className='secondaryButton synthSecondary' onClick={handleJoinGuest}>Explore as Guest</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
