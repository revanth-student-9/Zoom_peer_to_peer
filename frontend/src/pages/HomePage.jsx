import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';

export default function HomePage() {
  const { userData, handleLogout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center p-4">
      {/* Mesh gradient background effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary-main/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-pink-500/20 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl transition-all duration-300 hover:shadow-primary-main/20 hover:border-white/20">
          <div className="text-center mb-10">
            {userData && (
              <div className="flex flex-col items-center mb-6 animate-fade-in">
                <div className="relative">
                  <img
                    src={userData.photoURL || "/default-avatar.png"}
                    alt="Profile"
                    className="w-20 h-20 rounded-full border-4 border-primary-main/30 p-1 mb-2 hover:scale-110 transition-transform cursor-pointer"
                  />
                  <div className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 border-2 border-dark-900 rounded-full"></div>
                </div>
                <h2 className="text-white font-bold text-lg">{userData.name}</h2>
                <p className="text-gray-400 text-xs italic">{userData.email}</p>
                <div className="flex gap-4 mt-2">
                  <button 
                    onClick={() => navigate('/home')}
                    className="text-xs text-primary-main hover:text-emerald-400 font-medium underline underline-offset-4 transition-colors"
                  >
                    Meeting
                  </button>
                  <button 
                    onClick={handleLogout}
                    className="text-xs text-primary-main hover:text-pink-500 font-medium underline underline-offset-4 transition-colors"
                  >
                    Logout
                  </button>
                </div>
              </div>
            )}
            <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-500 mb-2 tracking-tight">
              WebRTC Meet
            </h1>
            <p className="text-gray-400 text-sm font-medium">Connect anywhere, anytime.</p>
          </div>

          <div className="space-y-4">
            <button
              onClick={() => navigate('/create-meeting')}
              className="w-full group relative flex items-center justify-center gap-3 px-6 py-4 bg-primary-main hover:bg-primary-hover text-white rounded-xl font-semibold transition-all duration-200 overflow-hidden"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
              <span>Create Meeting</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>

            <button
              onClick={() => navigate('/join-meeting')}
              className="w-full group flex items-center justify-center gap-3 px-6 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl font-semibold transition-all duration-200"
            >
              <span>Join Meeting</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
