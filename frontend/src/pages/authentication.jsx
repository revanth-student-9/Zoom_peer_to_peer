import React, { useState, useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { Snackbar } from '@mui/material';
import './landingAuth.css';
import { useNavigate } from 'react-router-dom';

export default function Authentication() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [formState, setFormState] = useState(0); // 0 = login, 1 = register
    const [open, setOpen] = useState(false);
    
    const router = useNavigate();
    const { handleRegister, handleLogin, handleGoogleLogin } = useContext(AuthContext);

    const handleAuth = async (e) => {
        e.preventDefault();
        try {
            if (formState === 0) {
                await handleLogin(username, password);
            }
            if (formState === 1) {
                let result = await handleRegister(name, username, password);
                setUsername("");
                setMessage(result);
                setOpen(true);
                setError("");
                setFormState(0);
                setPassword("");
            }
        } catch (err) {
            console.log(err);
            let msg = err?.response?.data?.message || err.message || "An error occurred";
            setError(msg);
        }
    };

    return (
        <div className='ultraDarkTheme'>
            <div className='meshBackground'></div>
            
            <nav className='navContainer'>
                <div className='logo' onClick={() => router('/')} style={{ cursor: 'pointer' }}>
                    Peer<span>Stream</span>
                </div>
            </nav>

            <div className='authContainer'>
                <div className='glassCard'>
                    <div className='authTabs'>
                        <div 
                            className={`authTab ${formState === 0 ? 'active' : ''}`} 
                            onClick={() => { setFormState(0); setError(""); }}
                        >
                            Sign In
                        </div>
                        <div 
                            className={`authTab ${formState === 1 ? 'active' : ''}`} 
                            onClick={() => { setFormState(1); setError(""); }}
                        >
                            Sign Up
                        </div>
                    </div>

                    <form onSubmit={handleAuth} noValidate>
                        {formState === 1 && (
                            <div className='inputGroup'>
                                <input 
                                    type="text" 
                                    value={name}
                                    placeholder=" "
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                                <label>Full Name</label>
                            </div>
                        )}

                        <div className='inputGroup'>
                            <input 
                                type="text" 
                                value={username}
                                placeholder=" "
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                            <label>Username</label>
                        </div>

                        <div className='inputGroup'>
                            <input 
                                type="password" 
                                value={password}
                                placeholder=" "
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            <label>Password</label>
                        </div>

                        {error && <div className='errorMessage'>{error}</div>}

                        <button type="submit" className='submitBtn'>
                            {formState === 0 ? "Log In" : "Create Account"}
                        </button>
                    </form>

                    {formState === 0 && (
                        <div className="googleLoginContainer">
                            <div className="divider">
                                <span>OR</span>
                            </div>
                            <button 
                                onClick={async () => {
                                    try {
                                        await handleGoogleLogin();
                                    } catch (err) {
                                        setError(err.message);
                                    }
                                }} 
                                className="googleLoginBtn"
                            >
                                <img src="/google-icon.png" alt="Google" className="googleIcon" />
                                <span>Sign In with Google</span>
                            </button>
                        </div>
                    )}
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