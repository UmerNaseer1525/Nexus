import React, { useState } from 'react';
import { FaMicrophone, FaMicrophoneSlash, FaVideo, FaVideoSlash, FaPhoneSlash } from 'react-icons/fa';

const VideoRoom: React.FC = () => {
  const [micOn, setMicOn] = useState(true);
  const [videoOn, setVideoOn] = useState(true);
  const [isCallActive, setIsCallActive] = useState(false);

  if (!isCallActive) {
    return (
      <div className="h-[calc(100vh-64px)] flex items-center justify-center bg-gray-900 rounded-lg m-4">
        <div className="text-center">
          <h2 className="text-white text-3xl mb-6">Ready to join the meeting?</h2>
          <button 
            onClick={() => setIsCallActive(true)}
            className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-full text-xl font-semibold transition shadow-lg hover:shadow-green-500/50"
          >
            Start Call
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-64px)] bg-black relative flex flex-col items-center justify-center rounded-lg m-4 overflow-hidden">
      {/* Mock Video Feed */}
      <div className="w-full h-full max-w-4xl bg-gray-800 rounded-xl overflow-hidden relative border border-gray-700">
        <div className="absolute inset-0 flex items-center justify-center text-gray-500 text-lg">
          {videoOn ? "Camera Feed Active (Mock)" : "Camera Off"}
        </div>
        
        <div className="absolute bottom-4 left-4 bg-black/50 text-white px-3 py-1 rounded backdrop-blur-sm">
          You {micOn ? "" : "(Muted)"}
        </div>
      </div>

      {/* Controls Bar */}
      <div className="absolute bottom-8 flex gap-4 bg-gray-800/90 p-4 rounded-full backdrop-blur-md border border-gray-700">
        <button 
          onClick={() => setMicOn(!micOn)} 
          className={`p-4 rounded-full transition ${micOn ? 'bg-gray-600 hover:bg-gray-500' : 'bg-red-500 text-white'}`}
        >
          {micOn ? <FaMicrophone className="text-white" /> : <FaMicrophoneSlash className="text-white" />}
        </button>

        <button 
          onClick={() => setVideoOn(!videoOn)} 
          className={`p-4 rounded-full transition ${videoOn ? 'bg-gray-600 hover:bg-gray-500' : 'bg-red-500 text-white'}`}
        >
          {videoOn ? <FaVideo className="text-white" /> : <FaVideoSlash className="text-white" />}
        </button>

        <button 
          onClick={() => setIsCallActive(false)} 
          className="p-4 rounded-full bg-red-600 hover:bg-red-700 text-white transition shadow-lg hover:shadow-red-600/50"
        >
          <FaPhoneSlash />
        </button>
      </div>
    </div>
  );
};

export default VideoRoom;