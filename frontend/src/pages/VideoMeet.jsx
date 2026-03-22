import React, { useEffect, useRef, useState, useContext } from 'react'
import io from "socket.io-client";
import { Badge, IconButton, TextField } from '@mui/material';
import { Button } from '@mui/material';
import VideocamIcon from '@mui/icons-material/Videocam';
import VideocamOffIcon from '@mui/icons-material/VideocamOff'
import styles from "../styles/videoComponent.module.css";
import CallEndIcon from '@mui/icons-material/CallEnd'
import MicIcon from '@mui/icons-material/Mic'
import MicOffIcon from '@mui/icons-material/MicOff'
import ScreenShareIcon from '@mui/icons-material/ScreenShare';
import StopScreenShareIcon from '@mui/icons-material/StopScreenShare'
import ChatIcon from '@mui/icons-material/Chat'
import server from '../environment';
import { AuthContext } from '../contexts/AuthContext';

const server_url = server;

var connections = {};

const peerConfigConnections = {
    "iceServers": [
        { "urls": "stun:stun.l.google.com:19302" }
    ]
}

export default function VideoMeetComponent() {

    var socketRef = useRef();
    let socketIdRef = useRef();

    let localVideoref = useRef();

    let [videoAvailable, setVideoAvailable] = useState(true);

    let [audioAvailable, setAudioAvailable] = useState(true);

    let [video, setVideo] = useState([]);

    let [audio, setAudio] = useState();

    let [screen, setScreen] = useState();

    let [showModal, setModal] = useState(true);

    let [screenAvailable, setScreenAvailable] = useState();

    let [messages, setMessages] = useState([])

    let [message, setMessage] = useState("");

    let [newMessages, setNewMessages] = useState(3);

    let [askForUsername, setAskForUsername] = useState(true);

    let [username, setUsername] = useState("");

    let [error, setError] = useState("");

    const videoRef = useRef([])

    let [videos, setVideos] = useState([])

    let [isConnected, setIsConnected] = useState(false);
    const dataChannelRef = useRef(null);

    const { userData } = useContext(AuthContext);

    useEffect(() => {
        if (userData && askForUsername) {
            setUsername(userData.name || "");
        }
    }, [userData, askForUsername]);

    useEffect(() => {
        getPermissions();
    }, []);

    let getDislayMedia = () => {
        if (screen) {
            if (navigator.mediaDevices.getDisplayMedia) {
                navigator.mediaDevices.getDisplayMedia({ video: true, audio: true })
                    .then(getDislayMediaSuccess)
                    .then((stream) => { })
                    .catch((e) => console.log(e))
            }
        }
    }

    const getPermissions = async () => {
        try {
            const userMediaStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
            if (userMediaStream) {
                setVideoAvailable(true);
                setAudioAvailable(true);
                window.localStream = userMediaStream;
                if (localVideoref.current) {
                    localVideoref.current.srcObject = userMediaStream;
                }
            }
        } catch (error) {
            console.log(error);
            setVideoAvailable(false);
            setAudioAvailable(false);
        }
        
        if (navigator.mediaDevices.getDisplayMedia) {
            setScreenAvailable(true);
        } else {
            setScreenAvailable(false);
        }
    };

    useEffect(() => {
        if (video !== undefined && audio !== undefined) {
            getUserMedia();
            console.log("SET STATE HAS ", video, audio);

        }


    }, [video, audio])
    let getMedia = () => {
        setVideo(videoAvailable);
        setAudio(audioAvailable);
        connectToSocketServer();
        if (window.localStream && localVideoref.current) {
            localVideoref.current.srcObject = window.localStream;
        }
    }




    let getUserMediaSuccess = (stream) => {
        try {
            if (window.localStream && window.localStream !== stream) {
                window.localStream.getTracks().forEach(track => track.stop())
            }
        } catch (e) { console.log(e) }

        window.localStream = stream
        
        if (localVideoref.current) {
            localVideoref.current.srcObject = stream
            console.log("STREAM:", window.localStream)
        }

        for (let id in connections) {
            if (id === socketIdRef.current) continue

            // Check if tracks already added? RTCPeerConnection.addTrack throws if track already added? 
            // Actually it doesn't throw, but we should be careful.
            // For now, let's assume connections are fresh or we need to add.
            
            // Log senders before adding
            console.log(`SENDERS before adding to ${id}:`, connections[id].getSenders())

            window.localStream.getTracks().forEach(track => {
                // Check if track already exists in senders
                const senders = connections[id].getSenders();
                const trackExists = senders.some(sender => sender.track === track);
                if (!trackExists) {
                    connections[id].addTrack(track, window.localStream);
                }
            });

            connections[id].createOffer().then((description) => {
                console.log(description)
                connections[id].setLocalDescription(description)
                    .then(() => {
                        socketRef.current.emit('signal', id, JSON.stringify({ 'sdp': connections[id].localDescription }))
                    })
                    .catch(e => console.log(e))
            })
        }

        stream.getTracks().forEach(track => track.onended = () => {
            setVideo(false);
            setAudio(false);

            try {
                let tracks = localVideoref.current.srcObject.getTracks()
                tracks.forEach(track => track.stop())
            } catch (e) { console.log(e) }

            let blackSilence = (...args) => new MediaStream([black(...args), silence()])
            window.localStream = blackSilence()
            localVideoref.current.srcObject = window.localStream

            for (let id in connections) {
                window.localStream.getTracks().forEach(track => {
                    connections[id].addTrack(track, window.localStream);
                });

                connections[id].createOffer().then((description) => {
                    connections[id].setLocalDescription(description)
                        .then(() => {
                            socketRef.current.emit('signal', id, JSON.stringify({ 'sdp': connections[id].localDescription }))
                        })
                        .catch(e => console.log(e))
                })
            }
        })
    }

    let getUserMedia = () => {
        if ((video && videoAvailable) || (audio && audioAvailable)) {
            
            // Reuse existing stream if available (Fix for black screen)
            if (window.localStream && window.localStream.active) {
                console.log("Using existing localStream");
                getUserMediaSuccess(window.localStream);
            } else {
                navigator.mediaDevices.getUserMedia({ video: video, audio: audio })
                    .then((stream) => {
                        getUserMediaSuccess(stream);
                    })
                    .catch((e) => console.log(e))
            }
        } else {
            try {
                let tracks = localVideoref.current.srcObject.getTracks()
                tracks.forEach(track => track.stop())
            } catch (e) { }
        }
    }





    let getDislayMediaSuccess = (stream) => {
        console.log("HERE")
        try {
            window.localStream.getTracks().forEach(track => track.stop())
        } catch (e) { console.log(e) }

        window.localStream = stream
        localVideoref.current.srcObject = stream

        for (let id in connections) {
            if (id === socketIdRef.current) continue

            window.localStream.getTracks().forEach(track => {
                connections[id].addTrack(track, window.localStream);
            });

            connections[id].createOffer().then((description) => {
                connections[id].setLocalDescription(description)
                    .then(() => {
                        socketRef.current.emit('signal', id, JSON.stringify({ 'sdp': connections[id].localDescription }))
                    })
                    .catch(e => console.log(e))
            })
        }

        stream.getTracks().forEach(track => track.onended = () => {
            setScreen(false)

            try {
                let tracks = localVideoref.current.srcObject.getTracks()
                tracks.forEach(track => track.stop())
            } catch (e) { console.log(e) }

            let blackSilence = (...args) => new MediaStream([black(...args), silence()])
            window.localStream = blackSilence()
            localVideoref.current.srcObject = window.localStream

            getUserMedia()

        })
    }

    let gotMessageFromServer = (fromId, message) => {
        var signal = JSON.parse(message)

        if (fromId !== socketIdRef.current) {
            if (signal.sdp) {
                connections[fromId].setRemoteDescription(new RTCSessionDescription(signal.sdp)).then(() => {
                    if (signal.sdp.type === 'offer') {
                        connections[fromId].createAnswer().then((description) => {
                            connections[fromId].setLocalDescription(description).then(() => {
                                socketRef.current.emit('signal', fromId, JSON.stringify({ 'sdp': connections[fromId].localDescription }))
                            }).catch(e => console.log(e))
                        }).catch(e => console.log(e))
                    }
                }).catch(e => console.log(e))
            }

            if (signal.ice) {
                connections[fromId].addIceCandidate(new RTCIceCandidate(signal.ice)).catch(e => console.log(e))
            }
        }
    }




    let connectToSocketServer = () => {
        socketRef.current = io.connect(server_url, { secure: false })

        socketRef.current.on('signal', gotMessageFromServer)

        socketRef.current.on('connect', () => {
            socketRef.current.emit('join-call', window.location.href)
            socketIdRef.current = socketRef.current.id

            socketRef.current.on('user-left', (id) => {
                setVideos((videos) => {
                    const updatedVideos = videos.filter((video) => video.socketId !== id);
                    videoRef.current = updatedVideos;
                    return updatedVideos;
                })
                setIsConnected(false);
            })

            socketRef.current.on('user-joined', (id, clients) => {
                console.log("A user joined. Current clients in room:", clients);
                
                // If there are exactly 2 users, the handshaking/signaling starts.
                // The Owner (the first user) will now create the OFFER.
                clients.forEach((socketListId) => {

                    connections[socketListId] = new RTCPeerConnection(peerConfigConnections)
                    // Wait for their ice candidate       
                    connections[socketListId].onicecandidate = function (event) {
                        if (event.candidate != null) {
                            socketRef.current.emit('signal', socketListId, JSON.stringify({ 'ice': event.candidate }))
                        }
                    }

                    connections[socketListId].ondatachannel = (event) => {
                        const channel = event.channel;
                        dataChannelRef.current = channel;

                        channel.onopen = () => {
                            console.log("DataChannel opened (Receiver)");
                            setIsConnected(true);
                        };

                        channel.onmessage = (e) => {
                            const data = JSON.parse(e.data);
                            addMessage(data.message, data.sender);
                        };

                        channel.onclose = () => {
                            setIsConnected(false);
                            dataChannelRef.current = null;
                        };
                    };

                    // Wait for their video stream
                    connections[socketListId].ontrack = (event) => {
                        console.log("ONTRACK TRIGGERED", event.streams[0]);

                        let videoExists = videoRef.current.find(video => video.socketId === socketListId);

                        if (videoExists) {
                            setVideos(videos => {
                                const updatedVideos = videos.map(video =>
                                    video.socketId === socketListId ? { ...video, stream: event.streams[0] } : video
                                );
                                videoRef.current = updatedVideos;
                                return updatedVideos;
                            });
                        } else {
                            let newVideo = {
                                socketId: socketListId,
                                stream: event.streams[0],
                                autoplay: true,
                                playsinline: true
                            };
                            setVideos(videos => {
                                const updatedVideos = [...videos, newVideo];
                                videoRef.current = updatedVideos;
                                return updatedVideos;
                            });
                        }
                    };


                    // Add the local video stream
                    if (window.localStream !== undefined && window.localStream !== null) {
                        window.localStream.getTracks().forEach(track => {
                            connections[socketListId].addTrack(track, window.localStream);
                        });
                    }
                })

                if (id === socketIdRef.current) {
                    for (let id2 in connections) {
                        if (id2 === socketIdRef.current) continue

                        try {
                            const chatChannel = connections[id2].createDataChannel("chat");
                            dataChannelRef.current = chatChannel;

                            chatChannel.onopen = () => {
                                console.log("DataChannel opened (Creator)");
                                setIsConnected(true);
                            };

                            chatChannel.onmessage = (e) => {
                                const data = JSON.parse(e.data);
                                addMessage(data.message, data.sender);
                            };

                            chatChannel.onclose = () => {
                                setIsConnected(false);
                                dataChannelRef.current = null;
                            };

                            window.localStream.getTracks().forEach(track => {
                                connections[id2].addTrack(track, window.localStream);
                            });
                        } catch (e) {
                            console.error("Error setting up data channel or adding tracks:", e);
                        }

                        connections[id2].createOffer().then((description) => {
                            connections[id2].setLocalDescription(description)
                                .then(() => {
                                    socketRef.current.emit('signal', id2, JSON.stringify({ 'sdp': connections[id2].localDescription }))
                                })
                                .catch(e => console.log(e))
                        })
                    }
                }
            })
        })
    }

    let silence = () => {
        let ctx = new AudioContext()
        let oscillator = ctx.createOscillator()
        let dst = oscillator.connect(ctx.createMediaStreamDestination())
        oscillator.start()
        ctx.resume()
        return Object.assign(dst.stream.getAudioTracks()[0], { enabled: false })
    }
    let black = ({ width = 640, height = 480 } = {}) => {
        let canvas = Object.assign(document.createElement("canvas"), { width, height })
        canvas.getContext('2d').fillRect(0, 0, width, height)
        let stream = canvas.captureStream()
        return Object.assign(stream.getVideoTracks()[0], { enabled: false })
    }

    let handleVideo = () => {
        const newVideoState = !video; // Calculate the state first
        setVideo(newVideoState);
        if (window.localStream) {
            const videoTrack = window.localStream.getVideoTracks()[0];
            if (videoTrack) videoTrack.enabled = newVideoState;
        }
    };
    let handleAudio = () => {
        const newAudioState = !audio; // Calculate the state first
        setAudio(newAudioState);
        if (window.localStream) {
            const audioTrack = window.localStream.getAudioTracks()[0];
            if (audioTrack) audioTrack.enabled = newAudioState;
        }
    };

    useEffect(() => {
        if (screen !== undefined) {
            getDislayMedia();
        }
    }, [screen])
    let handleScreen = () => {
        setScreen(!screen);
    }

    let handleEndCall = () => {
        try {
            let tracks = localVideoref.current.srcObject.getTracks()
            tracks.forEach(track => track.stop())
        } catch (e) { }
        window.location.href = "/"
    }

    let openChat = () => {
        setModal(true);
        setNewMessages(0);
    }
    let closeChat = () => {
        setModal(false);
    }
    let handleMessage = (e) => {
        setMessage(e.target.value);
    }

    const addMessage = (data, sender) => {
        setMessages((prevMessages) => [
            ...prevMessages,
            { sender: sender, data: data }
        ]);
        if (sender !== username) {
            setNewMessages((prevNewMessages) => prevNewMessages + 1);
        }
    };



    let sendMessage = () => {
        if (dataChannelRef.current && dataChannelRef.current.readyState === "open") {
            const messageData = JSON.stringify({ message, sender: username });
            dataChannelRef.current.send(messageData);
            addMessage(message, username);
            setMessage("");
        }
    }

    
    let connect = () => {
        if (!username || username.trim() === "") {
            setError("Please enter an username to join.");
            return;
        }
        setAskForUsername(false);
        getMedia();
    }


    return (
        <div>

            {askForUsername === true ?

                <div className={styles.lobbyContainer}>
                    <div className={styles.lobbyMesh}></div>
                    <div className={styles.lobbyCard}>
                        <h2>Enter <span>Lobby</span></h2>
                        <div className={styles.lobbyVideoContainer}>
                            <video ref={localVideoref} autoPlay muted></video>
                        </div>
                        <div className={styles.lobbyInputContainer}>
                            <TextField 
                                id="outlined-basic" 
                                label="Username" 
                                value={username} 
                                onChange={e => {setUsername(e.target.value); setError("")}} 
                                variant="outlined" 
                                className={styles.lobbyInput}
                                error={error !== ""}
                                helperText={error}
                            />
                            <Button className={styles.lobbyButton} onClick={connect}>Connect</Button>
                        </div>
                    </div>
                </div> :


                <div className={styles.meetVideoContainer}>

                    {showModal ? <div className={styles.chatRoom}>

                        <div className={styles.chatContainer}>
                            <h1>Chat</h1>

                            <div className={styles.chattingDisplay}>

                                {messages.length !== 0 ? messages.map((item, index) => {

                                    console.log(messages)
                                    return (
                                        <div className={styles.chatMessage} key={index}>
                                            <p className={styles.sender}>{item.sender}</p>
                                            <p className={styles.data}>{item.data}</p>
                                        </div>
                                    )
                                }) : <p style={{color: "rgba(255,255,255,0.5)"}}>No Messages Yet</p>}


                            </div>

                            <div className={styles.chattingArea}>
                                <TextField 
                                    className={styles.chatInput}
                                    value={message} 
                                    onChange={(e) => setMessage(e.target.value)} 
                                    id="outlined-basic" 
                                    label={isConnected ? "Enter Your chat" : "Connecting..."}
                                    variant="outlined" 
                                    disabled={!isConnected}
                                />
                                <Button 
                                    className={styles.chatSendButton} 
                                    variant='contained' 
                                    onClick={sendMessage}
                                    disabled={!isConnected || !message.trim()}
                                >
                                    Send
                                </Button>
                            </div>


                        </div>
                    </div> : <></>}


                    <div className={styles.buttonContainers}>
                        <IconButton onClick={handleVideo} className={styles.coolButton}>
                            {(video === true) ? <VideocamIcon /> : <VideocamOffIcon />}
                        </IconButton>
                        <IconButton onClick={handleEndCall} className={styles.coolButton} style={{ color: "#ff4d4d" }}>
                            <CallEndIcon />
                        </IconButton>
                        <IconButton onClick={handleAudio} className={styles.coolButton}>
                            {audio === true ? <MicIcon /> : <MicOffIcon />}
                        </IconButton>

                        {screenAvailable === true ?
                            <IconButton onClick={handleScreen} className={styles.coolButton}>
                                {screen === true ? <ScreenShareIcon /> : <StopScreenShareIcon />}
                            </IconButton> : <></>}

                        <Badge badgeContent={newMessages} max={999} color='secondary'>
                            <IconButton onClick={() => setModal(!showModal)} className={styles.coolButton}>
                                <ChatIcon />
                            </IconButton>
                        </Badge>

                    </div>


                    <div className={styles.conferenceView} style={videos.length > 0 ? { minWidth: '100%', minHeight: '100vh', width: '100%', height: '100vh', padding: 0, position: 'absolute', top: 0, left: 0, zIndex: 0, display: 'flex', background: 'black', alignItems: 'center', justifyContent: 'center' } : { display: 'none' }}>
                        {videos.map((video) => (
                            <div key={video.socketId} style={{ flex: 1, height: '100%', width: '100%', position: 'relative' }}>
                                <video
                                    data-socket={video.socketId}
                                    ref={ref => {
                                        if (ref && video.stream) {
                                            if (ref.srcObject !== video.stream) {
                                                ref.srcObject = video.stream;
                                                ref.onloadedmetadata = async () => {
                                                    try {
                                                        await ref.play();
                                                    } catch (e) {
                                                        console.error("AutoPlay Error:", e);
                                                    }
                                                };
                                            }
                                        }
                                    }}
                                    autoPlay
                                    playsInline
                                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                >
                                </video>
                            </div>
                        ))}
                    </div>

                    <video 
                        className={styles.meetUserVideo} 
                        ref={(ref) => {
                            localVideoref.current = ref;
                            if (ref && window.localStream) {
                                if (ref.srcObject !== window.localStream) {
                                    ref.srcObject = window.localStream;
                                    ref.onloadedmetadata = async () => {
                                        try {
                                            await ref.play();
                                        } catch (e) {
                                            console.error("Local Video AutoPlay Error:", e);
                                        }
                                    };
                                }
                            }
                        }} 
                        autoPlay 
                        muted
                        style={ videos.length > 0 
                            ? { /* Small preview styles */ 
                                width: "150px", height: "100px", zIndex: 25, objectFit: "cover", borderRadius: "12px", border: "2px solid rgba(255,255,255,0.2)"
                              } 
                            : { /* Full screen local video when alone */
                                position: "fixed", top: 0, left: 0, bottom: 0, right: 0, width: "100%", height: "100%", zIndex: 0, objectFit: "cover", borderRadius: 0
                              }
                        }
                    >
                    </video>

                </div>

            }

        </div>
    )
}
