import React, { useState, useEffect, useRef } from "react";

const TextToSpeech = () => {
  const [text, setText] = useState<string>("");
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [activeOption, setActiveOption] = useState<string>("story");
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newText = e.target.value;
    setText(newText);
  };

  useEffect(() => {
    // Set default prompt for "Tell a Story" when component mounts
    setPromptForOption("story");
  }, []);

  const setPromptForOption = (option: string) => {
    setActiveOption(option);
    
    switch(option) {
      case "story":
        setText("Once upon a time in a land far away...");
        break;
      case "podcast":
        setText("Welcome to this episode of our podcast where we'll be discussing...");
        break;
      case "voiceover":
        setText("In this video, we'll be exploring the fascinating world of...");
        break;
      default:
        setText("");
    }
  };

  const handleSpeak = () => {
    if (!text) return;

    setIsSpeaking(true);

    // Cancel any previous speech
    window.speechSynthesis.cancel();
    
    // Create and store the utterance in the ref
    const utterance = new SpeechSynthesisUtterance(text);
    utteranceRef.current = utterance;
    
    utterance.onend = () => {
      setIsSpeaking(false);
      utteranceRef.current = null;
    };
    
    utterance.onerror = () => {
      setIsSpeaking(false);
      utteranceRef.current = null;
    };

    window.speechSynthesis.speak(utterance);
  };

  const handleStop = () => {
    window.speechSynthesis.cancel();
    utteranceRef.current = null;
    setIsSpeaking(false);
  };
  
  // Add event listener to stop speech when tab changes
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && isSpeaking) {
        handleStop();
      }
    };
    
    // Add event listener for tab change
    document.addEventListener("visibilitychange", handleVisibilityChange);
    
    // Add event listener for page unload
    window.addEventListener("beforeunload", handleStop);
    
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("beforeunload", handleStop);
      
      // Make sure to cancel any speech when component unmounts
      if (isSpeaking) {
        window.speechSynthesis.cancel();
      }
    };
  }, [isSpeaking]);

  return (
    <div className="space-y-4 max-w-2xl mx-auto">
      <div className="flex flex-col space-y-1">
        <textarea
          className="w-full h-36 p-3 border rounded-md focus:outline-none focus:ring-1 focus:ring-black resize-none"
          placeholder="Enter text to convert to speech..."
          value={text}
          onChange={handleTextChange}
        />
      </div>

      <div className="flex flex-col space-y-4 sm:space-y-0 sm:flex-row sm:justify-between sm:items-center">
        <div className="flex flex-wrap gap-2">
          <button 
            className={`flex items-center px-4 py-2 ${activeOption === "story" ? "bg-gray-100 border-gray-300" : "bg-white"} border rounded-full cursor-pointer hover:bg-gray-50 transition-colors`}
            onClick={() => setPromptForOption("story")}
          >
            <svg
              className="w-4 h-4 text-gray-600 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 6v6m0 0v6m0-6h6m-6 0H6"
              ></path>
            </svg>
            <span className="text-sm font-medium">Tell A Story</span>
            {activeOption === "story" && (
              <svg
                className="w-4 h-4 text-green-500 ml-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 13l4 4L19 7"
                ></path>
              </svg>
            )}
          </button>

          <button 
            className={`flex items-center px-4 py-2 ${activeOption === "podcast" ? "bg-gray-100 border-gray-300" : "bg-white"} border rounded-full cursor-pointer hover:bg-gray-50 transition-colors`}
            onClick={() => setPromptForOption("podcast")}
          >
            <svg
              className="w-4 h-4 text-gray-600 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
              ></path>
            </svg>
            <span className="text-sm font-medium">Introduce A Podcast</span>
            {activeOption === "podcast" && (
              <svg
                className="w-4 h-4 text-green-500 ml-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 13l4 4L19 7"
                ></path>
              </svg>
            )}
          </button>

          <button 
            className={`flex items-center px-4 py-2 ${activeOption === "voiceover" ? "bg-gray-100 border-gray-300" : "bg-white"} border rounded-full cursor-pointer hover:bg-gray-50 transition-colors`}
            onClick={() => setPromptForOption("voiceover")}
          >
            <svg
              className="w-4 h-4 text-gray-600 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
              ></path>
            </svg>
            <span className="text-sm font-medium">Create A Video Voiceover</span>
            {activeOption === "voiceover" && (
              <svg
                className="w-4 h-4 text-green-500 ml-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 13l4 4L19 7"
                ></path>
              </svg>
            )}
          </button>
        </div>

        <div className="flex space-x-2 mt-3 sm:mt-0">
          <button
            onClick={handleSpeak}
            disabled={!text || isSpeaking}
            className={`p-3 rounded-md flex items-center justify-center ${
              !text || isSpeaking
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-black hover:bg-gray-800"
            } text-white text-sm font-medium transition-colors`}
            title={isSpeaking ? "Speaking" : "Speak"}
          >
            {isSpeaking ? (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8.688c0-.864.933-1.405 1.683-.977l7.108 4.062a1.125 1.125 0 010 1.953l-7.108 4.062A1.125 1.125 0 013 16.81V8.688zM12.75 8.688c0-.864.933-1.405 1.683-.977l7.108 4.062a1.125 1.125 0 010 1.953l-7.108 4.062a1.125 1.125 0 01-1.683-.977V8.688z"></path>
                </svg>
                <span className="flex space-x-1 ml-2">
                  <span className="h-1.5 w-1.5 bg-white rounded-full animate-pulse" style={{ animationDelay: "0ms" }}></span>
                  <span className="h-1.5 w-1.5 bg-white rounded-full animate-pulse" style={{ animationDelay: "300ms" }}></span>
                  <span className="h-1.5 w-1.5 bg-white rounded-full animate-pulse" style={{ animationDelay: "600ms" }}></span>
                </span>
              </>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8.688c0-.864.933-1.405 1.683-.977l7.108 4.062a1.125 1.125 0 010 1.953l-7.108 4.062A1.125 1.125 0 013 16.81V8.688zM12.75 8.688c0-.864.933-1.405 1.683-.977l7.108 4.062a1.125 1.125 0 010 1.953l-7.108 4.062a1.125 1.125 0 01-1.683-.977V8.688z"></path>
              </svg>
            )}
          </button>

          {isSpeaking && (
            <button
              onClick={handleStop}
              className="p-3 rounded-md bg-gray-700 hover:bg-gray-600 text-white flex items-center justify-center transition-colors"
              title="Stop"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z"></path>
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TextToSpeech;
