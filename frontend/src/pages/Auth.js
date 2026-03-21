import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { Snackbar } from '@mui/material';
import styles from './auth.module.css';
import { useNavigate } from 'react-router-dom';

// ── Ambient particles ──────────────────────────────────────────────────────────
const PARTICLES = [
    { size: 4, left: '8%',  top: '82%', delay: '0s',   dur: '8s',  color: 'rgba(0,255,136,0.6)' },
    { size: 6, left: '23%', top: '90%', delay: '2s',   dur: '11s', color: 'rgba(255,0,128,0.5)' },
    { size: 3, left: '44%', top: '86%', delay: '1s',   dur: '9s',  color: 'rgba(0,243,255,0.6)' },
    { size: 5, left: '63%', top: '88%', delay: '3.5s', dur: '12s', color: 'rgba(0,255,136,0.5)' },
    { size: 4, left: '79%', top: '92%', delay: '0.5s', dur: '10s', color: 'rgba(255,0,128,0.4)' },
    { size: 7, left: '91%', top: '84%', delay: '2.5s', dur: '14s', color: 'rgba(0,255,136,0.3)' },
];

export default function Authentication() {
    // ── Form values ──────────────────────────────────────────────────────────
    const [username,  setUsername]  = useState('');
    const [password,  setPassword]  = useState('');
    const [name,      setName]      = useState('');
    const [error,     setError]     = useState('');
    const [message,   setMessage]   = useState('');
    const [open,      setOpen]      = useState(false);

    // ── Tab state ────────────────────────────────────────────────────────────
    // activeTab: 0 = Sign In visible, 1 = Sign Up visible
    const [activeTab, setActiveTab] = useState(0);
    // showRegisterFields: actually renders the Sign Up form
    const [showRegisterFields, setShowRegisterFields] = useState(false);

    // ── Animation orchestration ──────────────────────────────────────────────
    // cardRevealed: false → card is scale(0); true → cardUnbox animation fires
    const [cardRevealed,    setCardRevealed]    = useState(false);
    // bagLean: character leans forward (page load unbox + tab switch)
    const [bagLean,         setBagLean]         = useState(false);
    // fullNameExiting: plays flyOut on Full Name before switching to Sign In
    const [fullNameExiting, setFullNameExiting] = useState(false);
    // fieldKey: increments to force field remount → re-triggers fly-in animation
    const [fieldKey,        setFieldKey]        = useState(0);

    const router = useNavigate();
    const { handleRegister, handleLogin, handleGoogleLogin } = useContext(AuthContext);

    // ── Page-load unboxing sequence ──────────────────────────────────────────
    // Timeline:
    //   0.10s  Character slides up (CSS characterEntrance keyframe)
    //   0.45s  Character leans forward (bagLean = true)
    //   0.50s  Card pops out of bag   (cardRevealed = true → cardUnbox keyframe)
    //   1.30s  Character straightens  (bagLean = false)
    useEffect(() => {
        const t1 = setTimeout(() => setBagLean(true),      450);
        const t2 = setTimeout(() => setCardRevealed(true), 500);
        const t3 = setTimeout(() => setBagLean(false),    1300);
        return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
    }, []);

    // ── Authentication logic (unchanged — MongoDB preserved) ─────────────────
    const handleAuth = async (e) => {
        e.preventDefault();
        try {
            if (activeTab === 0) {
                await handleLogin(username, password);
            } else {
                const result = await handleRegister(name, username, password);
                setMessage(result);
                setOpen(true);
                setError('');
                setName('');
                setUsername('');
                setPassword('');
                // Switch back to Sign In after successful register
                doSwitchToSignIn();
            }
        } catch (err) {
            console.log(err);
            setError(err?.response?.data?.message || err.message || 'An error occurred');
        }
    };

    // ── Tab switching ────────────────────────────────────────────────────────
    const doSwitchToSignIn = () => {
        setError('');
        setActiveTab(0);

        if (showRegisterFields) {
            // Animate Full Name flying back into the bag BEFORE hiding the form
            setFullNameExiting(true);
            setTimeout(() => {
                setFullNameExiting(false);
                setShowRegisterFields(false);
                setFieldKey(k => k + 1);   // re-triggers slide-in on username/password
            }, 370);  // matches fieldFlyOut duration (0.35s + tiny buffer)
        }
    };

    const doSwitchToSignUp = () => {
        setError('');
        setActiveTab(1);
        setFieldKey(k => k + 1);       // re-triggers fly-in
        setShowRegisterFields(true);
        // Character leans as fields fly out of bag
        setBagLean(true);
        setTimeout(() => setBagLean(false), 900);
    };

    // ── Field class resolution ────────────────────────────────────────────────
    const signInFieldClass  = styles.fieldSlideIn;
    const signUpFieldClass  = styles.fieldFlyIn;

    return (
        <div className={styles.authPage}>

            {/* Ambient floating particles */}
            {PARTICLES.map((p, i) => (
                <span
                    key={i}
                    className={styles.particle}
                    style={{
                        width:  p.size, height: p.size,
                        left:   p.left, top:    p.top,
                        backgroundColor:   p.color,
                        animationDelay:    p.delay,
                        animationDuration: p.dur,
                    }}
                />
            ))}

            {/* Nav */}
            <nav className={styles.nav}>
                <div className={styles.logo} onClick={() => router('/')}>
                    Peer<span>Stream</span>
                </div>
            </nav>

            <div className={styles.mainLayout}>
                <div className={styles.cardWrapper}>

                    {/* ── Character ─────────────────────────────────────────── */}
                    {/* color-dodge mix-blend-mode removes the grey bounding box */}
                    <div className={`${styles.characterContainer} ${bagLean ? styles.bagOpen : ''}`}>
                        <img
                            src="/auth_character.png"
                            alt="PeerStream mascot"
                            className={styles.characterImg}
                        />
                    </div>

                    {/* ── Glass Card (hidden until 0.5s, then pops out) ────── */}
                    <div className={`${styles.glassCard} ${cardRevealed ? styles.revealed : ''}`}>

                        {/* Tabs */}
                        <div className={styles.authTabs}>
                            <div
                                className={`${styles.authTab} ${activeTab === 0 ? styles.active : ''}`}
                                onClick={doSwitchToSignIn}
                            >
                                Sign In
                            </div>
                            <div
                                className={`${styles.authTab} ${activeTab === 1 ? styles.active : ''}`}
                                onClick={doSwitchToSignUp}
                            >
                                Sign Up
                            </div>
                        </div>

                        {/* Form — keyed so fly animations re-trigger on tab switch */}
                        <form onSubmit={handleAuth} noValidate key={fieldKey}>

                            {/*
                              Full Name — only rendered on Sign Up,
                              plays flyOut when switching back to Sign In
                            */}
                            {showRegisterFields && (
                                <div
                                    className={`${styles.inputGroup} ${
                                        fullNameExiting ? styles.fieldFlyOut : styles.fieldFlyIn
                                    }`}
                                >
                                    <input
                                        type="text"
                                        value={name}
                                        placeholder=" "
                                        onChange={e => setName(e.target.value)}
                                        required
                                    />
                                    <label>Full Name</label>
                                </div>
                            )}

                            {/* Username */}
                            <div
                                className={`${styles.inputGroup} ${
                                    activeTab === 1 ? signUpFieldClass : signInFieldClass
                                }`}
                            >
                                <input
                                    type="text"
                                    value={username}
                                    placeholder=" "
                                    onChange={e => setUsername(e.target.value)}
                                    required
                                />
                                <label>Username</label>
                            </div>

                            {/* Password */}
                            <div
                                className={`${styles.inputGroup} ${
                                    activeTab === 1 ? signUpFieldClass : signInFieldClass
                                }`}
                            >
                                <input
                                    type="password"
                                    value={password}
                                    placeholder=" "
                                    onChange={e => setPassword(e.target.value)}
                                    required
                                />
                                <label>Password</label>
                            </div>

                            {error && (
                                <div className={styles.errorMessage}>{error}</div>
                            )}

                            <button type="submit" className={styles.submitBtn}>
                                {activeTab === 0 ? 'Log In' : 'Create Account'}
                            </button>

                            <div className={styles.separator}>
                                <span>OR</span>
                            </div>

                            <button 
                                type="button" 
                                className={styles.googleBtn} 
                                onClick={handleGoogleLogin}
                            >
                                <img src="/google_icon.png" alt="Google" />
                                Sign in with Google
                            </button>
                        </form>
                    </div>

                </div>
            </div>

            <Snackbar
                open={open}
                autoHideDuration={4000}
                onClose={() => setOpen(false)}
                message={message}
            />
        </div>
    );
}
