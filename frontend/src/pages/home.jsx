import React, { useContext, useState } from 'react'
import withAuth from '../utils/withAuth'
import { useNavigate } from 'react-router-dom'
import "../App.css";
import { Button, IconButton, TextField } from '@mui/material';
import RestoreIcon from '@mui/icons-material/Restore';
import { AuthContext } from '../contexts/AuthContext';

function HomeComponent() {


    let navigate = useNavigate();
    const [meetingCode, setMeetingCode] = useState("");


    const { addToUserHistory, userData, handleLogout } = useContext(AuthContext);
    let handleJoinVideoCall = async () => {
        await addToUserHistory(meetingCode)
        navigate(`/${meetingCode}`)
    }

    return (
        <div className='ultraDarkTheme'>
            <div className='meshBackground'></div>

            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '20px' }}>
                <div style={{ display: "flex", alignItems: "center" }}>
                    <div className='logo' onClick={() => navigate('/')} style={{ cursor: 'pointer', fontFamily: "'Rajdhani', sans-serif", fontSize: "28px", fontWeight: 700, textTransform: "uppercase" }}>
                        Peer<span style={{ color: "#ff007f", textShadow: "0 0 12px #ff007f, 0 0 25px rgba(255, 0, 127, 0.5)" }}>Stream</span>
                    </div>
                </div>

                <div style={{ display: "flex", alignItems: "center" }}>
                    <IconButton onClick={
                        () => {
                            navigate("/history")
                        }
                    } style={{ color: "rgba(255,255,255,0.7)" }}>
                        <RestoreIcon />
                    </IconButton>
                    <p>History</p>

                    {userData && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginRight: '15px' }}>
                            <img 
                                src={userData.photoURL || "/default-avatar.png"} 
                                alt="Profile" 
                                style={{ width: '40px', height: '40px', borderRadius: '50%', border: '2px solid #ff007f' }} 
                            />
                            <p style={{ fontWeight: 600 }}>{userData.name}</p>
                        </div>
                    )}

                    <Button onClick={() => navigate('/webrtc')} style={{ marginRight: '10px' }}>
                        Dashboard
                    </Button>

                    <Button onClick={handleLogout}>
                        Logout
                    </Button>
                </div>


            </div>


            <div className="meetContainer">
                <div className="leftPanel">
                    <div>
                        <h2>Providing Quality Video Call Just Like Quality Education</h2>

                        <div style={{ display: 'flex', gap: "10px" }}>

                            <TextField onChange={e => setMeetingCode(e.target.value)} id="outlined-basic" label="Meeting Code" variant="outlined" />
                            <Button onClick={handleJoinVideoCall} variant='contained'>Join</Button>

                        </div>
                    </div>
                </div>
                <div className='rightPanel'>
                    <img srcSet='/logo3.png' alt="" />
                </div>
            </div>
        </div>
    )
}


export default withAuth(HomeComponent)