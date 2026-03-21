import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import server from '../environment';

export default function CreateMeeting() {
  const navigate = useNavigate();
  const [meetingId, setMeetingId] = useState('');
  const [copied, setCopied] = useState(false);

  const generateMeetingId = async () => {
    try {
      const response = await axios.get(`${server}/api/v1/users/create_meeting`);
      setMeetingId(response.data.meetingId);
      setCopied(false);
    } catch (error) {
      console.error("Error generating meeting ID:", error);
      // Fallback to frontend generation if backend fails
      const id = Math.random().toString(36).substring(2, 10).toUpperCase();
      setMeetingId(id);
    }
  };

  const copyToClipboard = () => {
    if (meetingId) {
      navigator.clipboard.writeText(meetingId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const startMeeting = () => {
    if (meetingId) {
      navigate(`/${meetingId}`);
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center p-4">
      {/* Mesh gradient background effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-500/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/20 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl transition-all duration-300">
          <div className="flex items-center gap-4 mb-8">
            <button
              onClick={() => navigate('/webrtc')}
              className="p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Create Meeting
            </h1>
          </div>

          {!meetingId ? (
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-indigo-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-primary-main" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <p className="text-gray-400 mb-8 max-w-[250px] mx-auto text-sm leading-relaxed">
                Generate a unique meeting ID to share with your participants.
              </p>
              <button
                onClick={generateMeetingId}
                className="w-full px-6 py-4 bg-primary-main hover:bg-primary-hover text-white rounded-xl font-semibold transition-all duration-200"
              >
                Generate ID
              </button>
            </div>
          ) : (
            <div className="space-y-6 animate-[fadeIn_0.3s_ease-out]">
              <div className="bg-dark-800 p-6 rounded-2xl border border-white/5 text-center">
                <p className="text-gray-400 text-sm mb-3">Your Meeting ID:</p>
                <div className="text-4xl font-mono text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500 font-bold tracking-widest break-all">
                  {meetingId}
                </div>
              </div>

               <div className="flex flex-col gap-3">
                <div className="flex gap-3">
                  <button
                    onClick={copyToClipboard}
                    className={`flex-1 flex justify-center items-center gap-2 px-4 py-3 border ${copied ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-400' : 'border-white/10 bg-white/5 text-white hover:bg-white/10'} rounded-xl font-medium transition-all duration-200`}
                  >
                    {copied ? (
                      <>
                        <span>Copied!</span>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </>
                    ) : (
                      <>
                        <span>Copy ID</span>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                        </svg>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => {
                        const joinUrl = `${window.location.origin}/join-meeting?room=${meetingId}`;
                        const message = encodeURIComponent(`Join my meeting: ${joinUrl}`);
                        window.open(`https://wa.me/?text=${message}`, '_blank');
                    }}
                    className="flex-1 flex justify-center items-center gap-2 px-4 py-3 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-xl font-semibold transition-all duration-200"
                  >
                    <span>WhatsApp</span>
                    <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412 0 6.556-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.309 1.656zm6.222-4.032c1.503.893 3.129 1.364 4.799 1.365 5.482 0 9.94-4.458 9.94-9.94 0-2.657-1.034-5.155-2.913-7.033-1.879-1.878-4.377-2.913-7.033-2.913-5.483 0-9.941 4.458-9.941 9.94 0 2.015.611 3.984 1.769 5.662l-1.135 4.148 4.254-1.115zm11.387-5.464c-.301-.15-1.774-.874-2.046-.972-.272-.098-.47-.147-.667.147-.197.294-.766.972-.938 1.169-.172.196-.344.221-.644.071-.3-.15-1.269-.467-2.417-1.491-.893-.797-1.496-1.782-1.671-2.081-.175-.299-.018-.461.132-.61.135-.134.301-.351.451-.526.15-.175.2-.299.3-.499.1-.2.05-.375-.025-.526-.075-.15-.667-1.611-.913-2.204-.24-.579-.482-.5-.667-.51-.172-.01-.37-.012-.567-.012-.197 0-.518.074-.789.374-.272.299-1.037 1.013-1.037 2.47 0 1.457 1.061 2.864 1.209 3.064.148.199 2.088 3.189 5.059 4.473.707.305 1.258.487 1.689.625.71.226 1.356.194 1.867.118.571-.085 1.774-.726 2.021-1.426.247-.699.247-1.297.172-1.425-.074-.129-.272-.204-.572-.354z"/>
                    </svg>
                  </button>
                </div>

                <button
                  onClick={startMeeting}
                  className="w-full flex justify-center items-center gap-2 px-4 py-4 bg-primary-main hover:bg-primary-hover text-white rounded-xl font-bold transition-all duration-200"
                >
                  <span>Start Meeting</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
