import { useState, useRef, useEffect } from "react";

const DubbingAndLipsync = () => {
  const [selectedLanguage, setSelectedLanguage] = useState<string>("german");
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  // Video sources for different languages
  const videoSources = {
    german: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    french: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    spanish: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"
  };
  
  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(error => {
          console.error("Error playing video:", error);
        });
      }
      setIsPlaying(!isPlaying);
    }
  };
  
  const formatTime = (timeInSeconds: number): string => {
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  useEffect(() => {
    // Reset playing state when changing language
    setIsPlaying(false);
    
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
      videoRef.current.load();
    }
  }, [selectedLanguage]);
  
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    
    const updateProgress = () => {
      setCurrentTime(video.currentTime);
      setDuration(video.duration);
    };
    
    const handleVideoEnd = () => {
      setIsPlaying(false);
    };
    
    video.addEventListener('timeupdate', updateProgress);
    video.addEventListener('loadedmetadata', updateProgress);
    video.addEventListener('ended', handleVideoEnd);
    
    return () => {
      video.removeEventListener('timeupdate', updateProgress);
      video.removeEventListener('loadedmetadata', updateProgress);
      video.removeEventListener('ended', handleVideoEnd);
    };
  }, []);

  return (
    <div className="space-y-4 max-w-2xl mx-auto">
      <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden shadow-lg">
        <video
          ref={videoRef}
          className="w-full h-full object-contain"
          poster={`https://placehold.co/1280x720/333/white?text=${selectedLanguage.charAt(0).toUpperCase() + selectedLanguage.slice(1)}+Video`}
          onClick={handlePlayPause}
          preload="metadata"
        >
          <source src={videoSources[selectedLanguage as keyof typeof videoSources]} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        
        {/* Video overlay with play/pause button */}
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40">
            <button 
              onClick={handlePlayPause}
              className="bg-white bg-opacity-80 hover:bg-opacity-100 text-black rounded-full p-4 transition-all transform hover:scale-105"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            </button>
          </div>
        )}
        

        
        {/* Controls bar with progress and language selection */}
        <div className="absolute bottom-4 left-0 right-0 mx-4 flex items-center justify-between">
          {/* Progress bar */}
          <div className="flex items-center space-x-2 bg-black bg-opacity-60 backdrop-blur-sm px-4 py-2 rounded-full max-w-xs">
            <span className="text-xs text-white min-w-[40px] text-center">
              {formatTime(currentTime)}
            </span>
            <div className="h-1.5 bg-gray-500 bg-opacity-50 rounded-full w-24 sm:w-32 md:w-40">
              <div 
                className="h-full bg-white rounded-full transition-all duration-300" 
                style={{ width: duration ? `${(currentTime / duration) * 100}%` : '0%' }}
              ></div>
            </div>
          </div>
          
          {/* Language selection flags */}
          <div className="flex items-center space-x-3 bg-black bg-opacity-60 backdrop-blur-sm px-4 py-2 rounded-full">
          <button
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all transform ${selectedLanguage === "german" ? "ring-2 ring-white scale-110" : "opacity-70 hover:opacity-100"}`}
            onClick={() => setSelectedLanguage("german")}
            title="German"
          >
            <img
              src="https://flagcdn.com/w40/de.png"
              alt="German"
              className="rounded-full w-8 h-8 object-cover"
            />
          </button>
          <button
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all transform ${selectedLanguage === "french" ? "ring-2 ring-white scale-110" : "opacity-70 hover:opacity-100"}`}
            onClick={() => setSelectedLanguage("french")}
            title="French"
          >
            <img
              src="https://flagcdn.com/w40/fr.png"
              alt="French"
              className="rounded-full w-8 h-8 object-cover"
            />
          </button>
          <button
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all transform ${selectedLanguage === "spanish" ? "ring-2 ring-white scale-110" : "opacity-70 hover:opacity-100"}`}
            onClick={() => setSelectedLanguage("spanish")}
            title="Spanish"
          >
            <img
              src="https://flagcdn.com/w40/es.png"
              alt="Spanish"
              className="rounded-full w-8 h-8 object-cover"
            />
          </button>
          <div className="h-6 border-l border-gray-400 mx-1"></div>
          <button 
            className={`${isPlaying ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600'} text-white rounded-full p-2 transition-all`}
            onClick={handlePlayPause}
            title={isPlaying ? "Pause" : "Play"}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {isPlaying ? (
                <>
                  <rect x="6" y="4" width="4" height="16" />
                  <rect x="14" y="4" width="4" height="16" />
                </>
              ) : (
                <polygon points="5 3 19 12 5 21 5 3" />
              )}
            </svg>
          </button>
          </div>
        </div>
      </div>
      
      {/*<div className="bg-white p-4 rounded-lg shadow border border-gray-100">
        <h3 className="font-medium text-lg mb-2">Video Dubbing</h3>
        <p className="text-gray-600">Currently playing in: <span className="font-medium text-black">{selectedLanguage.charAt(0).toUpperCase() + selectedLanguage.slice(1)}</span></p>
      </div>*/}
    </div>
  );
};

export default DubbingAndLipsync;
