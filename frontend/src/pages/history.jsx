import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom';
import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import HomeIcon from '@mui/icons-material/Home';

import { IconButton } from '@mui/material';
export default function History() {


    const { getHistoryOfUser } = useContext(AuthContext);

    const [meetings, setMeetings] = useState([])


    const routeTo = useNavigate();

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const history = await getHistoryOfUser();
                setMeetings(history);
            } catch {
                // IMPLEMENT SNACKBAR
            }
        }

        fetchHistory();
    }, [])

    let formatDate = (dateString) => {

        const date = new Date(dateString);
        const day = date.getDate().toString().padStart(2, "0");
        const month = (date.getMonth() + 1).toString().padStart(2, "0")
        const year = date.getFullYear();

        return `${day}/${month}/${year}`

    }

    return (
        <div className="historyContainer">
            <div className="historyMesh"></div>
            
            <div className="historyHeader">
                <IconButton 
                    onClick={() => routeTo("/webrtc")}
                    sx={{ 
                        backgroundColor: 'rgba(255,255,255,0.05)', 
                        color: 'white',
                        '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
                    }}
                >
                    <HomeIcon />
                </IconButton>
                <Typography variant="h4" sx={{ fontWeight: 800, letterSpacing: '-1px' }}>
                    Meeting <span style={{ color: '#ff007f' }}>History</span>
                </Typography>
            </div>

            {meetings.length !== 0 ? (
                <div className="historyGrid">
                    {meetings.map((e, i) => (
                        <Card key={i} className="historyCard">
                            <CardContent sx={{ pt: 3 }}>
                                <Typography sx={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '2px', mb: 1 }} color="rgba(255,255,255,0.5)">
                                    Room ID
                                </Typography>
                                <Typography variant="h5" sx={{ fontWeight: 700, mb: 2, color: '#00ff88', fontFamily: 'monospace' }}>
                                    {e.meetingCode}
                                </Typography>
                                
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 4 }}>
                                    <Typography sx={{ fontSize: 13 }} color="rgba(255,255,255,0.6)">
                                        {formatDate(e.date)}
                                    </Typography>
                                    <Button 
                                        variant="text" 
                                        size="small"
                                        onClick={() => routeTo(`/${e.meetingCode}`)}
                                        sx={{ color: '#ff007f', fontWeight: 600 }}
                                    >
                                        Rejoin
                                    </Button>
                                </Box>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            ) : (
                <div className="emptyState">
                    <Typography>No meeting history found.</Typography>
                    <Button 
                        variant="outlined" 
                        onClick={() => routeTo("/webrtc")}
                        sx={{ mt: 2, borderColor: '#00ff88', color: '#00ff88' }}
                    >
                        Start First Meeting
                    </Button>
                </div>
            )}
        </div>
    )
}
