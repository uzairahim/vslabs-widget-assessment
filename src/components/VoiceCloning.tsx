import React, { useState, useRef, useEffect } from 'react';

const VoiceCloning: React.FC = () => {  
  const [playing, setPlaying] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [progress, setProgress] = useState<{ [key: string]: number }>({});
  const audioRefs = useRef<{ [key: string]: HTMLAudioElement | null }>({});
  const progressInterval = useRef<NodeJS.Timeout | null>(null);
  
  // Check if audio files are loaded
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    
    return () => clearTimeout(timer);
  }, []);
  
  // Set up audio progress tracking
  useEffect(() => {
    // Clear any existing interval
    if (progressInterval.current) {
      clearInterval(progressInterval.current);
      progressInterval.current = null;
    }
    
    // If there's a playing audio, set up progress tracking
    if (playing && audioRefs.current[playing]) {
      const audio = audioRefs.current[playing];
      
      // Initialize progress for this audio
      if (audio) {
        progressInterval.current = setInterval(() => {
          const currentProgress = audio.currentTime / audio.duration * 100;
          setProgress(prev => ({
            ...prev,
            [playing]: currentProgress
          }));
        }, 100);
      }
    }
    
    // Cleanup function to clear interval
    return () => {
      if (progressInterval.current) {
        clearInterval(progressInterval.current);
      }
    };
  }, [playing]);
  
  const handlePlay = (voiceId: string) => {
    // If the same button is clicked again, pause the audio
    if (playing === voiceId) {
      audioRefs.current[voiceId]?.pause();
      setPlaying(null);
      // Reset progress when paused
      setProgress(prev => ({ ...prev, [voiceId]: 0 }));
      return;
    }
    
    // Stop any currently playing audio
    if (playing && audioRefs.current[playing]) {
      audioRefs.current[playing]?.pause();
      // Reset progress of previously playing audio
      setProgress(prev => ({ ...prev, [playing]: 0 }));
    }
    
    // Play the selected audio
    if (audioRefs.current[voiceId]) {
      // Reset progress
      setProgress(prev => ({
        ...prev,
        [voiceId]: 0
      }));
      
      // Reset to beginning and play
      const audio = audioRefs.current[voiceId];
      if (audio) {
        audio.currentTime = 0;
        audio.play();
        setPlaying(voiceId);
      }
    }
  };

  // Handle audio ended event
  const handleAudioEnded = () => {
    setPlaying(null);
    // Reset progress when audio ends
    if (playing) {
      setProgress(prev => ({ ...prev, [playing]: 0 }));
    }
  };
  
  // Get progress for a specific voice
  const getProgress = (voiceId: string): number => {
    return progress[voiceId] || 0;
  };

  return (
    <>
      {loading && (
        <div className="flex items-center justify-center py-8 mb-4">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-gray-900"></div>
          <span className="ml-3 text-gray-700 font-medium">Loading voice samples...</span>
        </div>
      )}
      {!loading && (<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* First Voice Profile Card */}
        <div className="bg-gradient-to-br from-fuchsia-50 to-purple-50 rounded-xl p-5 shadow-sm border border-purple-100 transition-all duration-300 hover:shadow-md hover:bg-gradient-to-br hover:from-fuchsia-100 hover:to-purple-100 transform hover:-translate-y-1">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Dhona</h3>
            <span className="bg-purple-100 text-purple-800 text-xs px-3 py-1 rounded-full font-medium">Voice Profile</span>
          </div>
          
          <div className="space-y-4">
            {/* Original Voice */}
            <div className="flex flex-col bg-white/70 p-3 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-fuchsia-300 to-purple-300 flex items-center justify-center shadow-sm">
                    {playing === 'dhona-original' && (
                      <div className="w-6 h-6 flex items-center justify-center">
                        <span className="block w-1.5 h-1.5 bg-white rounded-full animate-ping"></span>
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="text-gray-900 font-medium">Original</p>
                    <p className="text-xs text-gray-500">Natural voice sample</p>
                  </div>
                </div>
                
                <button 
                  className={`${playing === 'dhona-original' ? 'bg-purple-500 shadow-lg shadow-purple-200' : 'bg-gray-800'} 
                    text-white rounded-full p-3 hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-purple-300`}
                  onClick={() => handlePlay('dhona-original')}
                  aria-label={playing === 'dhona-original' ? "Pause original voice" : "Play original voice"}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {playing === 'dhona-original' ? (
                      <>
                        <rect x="6" y="4" width="4" height="16" />
                        <rect x="14" y="4" width="4" height="16" />
                      </>
                    ) : (
                      <polygon points="5 3 19 12 5 21 5 3" />
                    )}
                  </svg>
                </button>
                <audio 
                  ref={(el: HTMLAudioElement | null): void => {
                    audioRefs.current['dhona-original'] = el;
                  }}
                  src="/audio/sample-3.mp3" 
                  onEnded={handleAudioEnded}
                  loop={false}
                />
              </div>
              
              {/* Progress bar */}
              <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
                <div 
                  className="bg-purple-500 h-1.5 rounded-full transition-all duration-100 ease-linear"
                  style={{ width: `${getProgress('dhona-original')}%` }}
                ></div>
              </div>
              {playing === 'dhona-original' && (
                <div className="text-xs text-gray-500 mt-1 text-right">
                  Playing...
                </div>
              )}
            </div>

            {/* Clone Voice */}
            <div className="flex flex-col bg-white/70 p-3 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-fuchsia-300 to-purple-300 flex items-center justify-center shadow-sm relative">
                    {playing === 'dhona-clone' && (
                      <div className="w-6 h-6 flex items-center justify-center">
                        <span className="block w-1.5 h-1.5 bg-white rounded-full animate-ping"></span>
                      </div>
                    )}
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-emerald-400 rounded-full flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-white" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center">
                      <p className="text-gray-900 font-medium">Cloned</p>
                      <span className="ml-2 bg-emerald-400 text-white rounded-full px-2 py-0.5 text-xs font-medium">
                        CLONE
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">AI-generated voice</p>
                  </div>
                </div>
                
                <button 
                  className={`${playing === 'dhona-clone' ? 'bg-emerald-500 shadow-lg shadow-emerald-200' : 'bg-gray-800'} 
                    text-white rounded-full p-3 hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-300`}
                  onClick={() => handlePlay('dhona-clone')}
                  aria-label={playing === 'dhona-clone' ? "Pause cloned voice" : "Play cloned voice"}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {playing === 'dhona-clone' ? (
                      <>
                        <rect x="6" y="4" width="4" height="16" />
                        <rect x="14" y="4" width="4" height="16" />
                      </>
                    ) : (
                      <polygon points="5 3 19 12 5 21 5 3" />
                    )}
                  </svg>
                </button>
                <audio 
                  ref={(el: HTMLAudioElement | null): void => {
                    audioRefs.current['dhona-clone'] = el;
                  }}
                  src="/audio/sample-5.mp3" 
                  onEnded={handleAudioEnded}
                  loop={false}
                />
              </div>
              
              {/* Progress bar */}
              <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
                <div 
                  className="bg-purple-500 h-1.5 rounded-full transition-all duration-100 ease-linear"
                  style={{ width: `${getProgress('dhona-clone')}%` }}
                ></div>
              </div>
              {playing === 'dhona-clone' && (
                <div className="text-xs text-gray-500 mt-1 text-right">
                  Playing...
                </div>
              )}
            </div>
          </div>
        </div>
      
      {/* Second Voice Profile Card */}
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-5 shadow-sm border border-blue-100 transition-all duration-300 hover:shadow-md hover:bg-gradient-to-br hover:from-blue-100 hover:to-cyan-100 transform hover:-translate-y-1">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">James</h3>
            <span className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full font-medium">Voice Profile</span>
          </div>
          
          <div className="space-y-4">
            {/* Original Voice */}
            <div className="flex flex-col bg-white/70 p-3 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-300 to-blue-500 flex items-center justify-center shadow-sm">
                    {playing === 'james-original' && (
                      <div className="w-6 h-6 flex items-center justify-center">
                        <span className="block w-1.5 h-1.5 bg-white rounded-full animate-ping"></span>
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="text-gray-900 font-medium">Original</p>
                    <p className="text-xs text-gray-500">Natural voice sample</p>
                  </div>
                </div>
                
                <button 
                  className={`${playing === 'james-original' ? 'bg-blue-500 shadow-lg shadow-blue-200' : 'bg-gray-800'} 
                    text-white rounded-full p-3 hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-300`}
                  onClick={() => handlePlay('james-original')}
                  aria-label={playing === 'james-original' ? "Pause original voice" : "Play original voice"}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {playing === 'james-original' ? (
                      <>
                        <rect x="6" y="4" width="4" height="16" />
                        <rect x="14" y="4" width="4" height="16" />
                      </>
                    ) : (
                      <polygon points="5 3 19 12 5 21 5 3" />
                    )}
                  </svg>
                </button>
                <audio 
                  ref={(el: HTMLAudioElement | null): void => {
                    audioRefs.current['james-original'] = el;
                  }}
                  src="/audio/sample-3.mp3" 
                  onEnded={handleAudioEnded}
                  loop={false}
                />
              </div>
              
              {/* Progress bar */}
              <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
                <div 
                  className="bg-blue-500 h-1.5 rounded-full transition-all duration-100 ease-linear"
                  style={{ width: `${getProgress('james-original')}%` }}
                ></div>
              </div>
              {playing === 'james-original' && (
                <div className="text-xs text-gray-500 mt-1 text-right">
                  Playing...
                </div>
              )}
            </div>

            {/* Clone Voice */}
            <div className="flex flex-col bg-white/70 p-3 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-300 to-blue-500 flex items-center justify-center shadow-sm relative">
                    {playing === 'james-clone' && (
                      <div className="w-6 h-6 flex items-center justify-center">
                        <span className="block w-1.5 h-1.5 bg-white rounded-full animate-ping"></span>
                      </div>
                    )}
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-emerald-400 rounded-full flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-white" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center">
                      <p className="text-gray-900 font-medium">Cloned</p>
                      <span className="ml-2 bg-emerald-400 text-white rounded-full px-2 py-0.5 text-xs font-medium">
                        CLONE
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">AI-generated voice</p>
                  </div>
                </div>
                
                <button 
                  className={`${playing === 'james-clone' ? 'bg-emerald-500 shadow-lg shadow-emerald-200' : 'bg-gray-800'} 
                    text-white rounded-full p-3 hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-300`}
                  onClick={() => handlePlay('james-clone')}
                  aria-label={playing === 'james-clone' ? "Pause cloned voice" : "Play cloned voice"}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {playing === 'james-clone' ? (
                      <>
                        <rect x="6" y="4" width="4" height="16" />
                        <rect x="14" y="4" width="4" height="16" />
                      </>
                    ) : (
                      <polygon points="5 3 19 12 5 21 5 3" />
                    )}
                  </svg>
                </button>
                <audio 
                  ref={(el: HTMLAudioElement | null): void => {
                    audioRefs.current['james-clone'] = el;
                  }}
                  src="/audio/sample-5.mp3" 
                  onEnded={handleAudioEnded}
                  loop={false}
                />
              </div>
              
              {/* Progress bar */}
              <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
                <div 
                  className="bg-blue-500 h-1.5 rounded-full transition-all duration-100 ease-linear"
                  style={{ width: `${getProgress('james-clone')}%` }}
                ></div>
              </div>
              {playing === 'james-clone' && (
                <div className="text-xs text-gray-500 mt-1 text-right">
                  Playing...
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      )}
      
      {/* Loading State */}
      {loading && (
        <div className="flex items-center justify-center py-8 mt-4">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-gray-900"></div>
          <span className="ml-3 text-gray-700 font-medium">Loading voice samples...</span>
        </div>
      )}
    </>
  );
};

export default VoiceCloning;
