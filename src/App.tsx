import { Tabs, TabsList, TabsTrigger, TabsContent } from "./components/ui/tabs"
import TextToSpeech from "./components/TextToSpeech"
import DubbingAndLipsync from "./components/Dubbing&Lipsync"
import VoiceCloning from "./components/VoiceCloning"  
import Header from "./components/Header"
import Footer from "./components/Footer"

function App() {  
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <div className="container mx-auto py-10 px-4 max-w-3xl flex-grow">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-2">Quality you can stand by</h1>
        <p className="text-gray-600">Here's a playground for you to let your inner child out. We know you'll love our platform, but for now have some fun on the house.</p>
      </div>
      
      <Tabs defaultValue="text-to-speech" className="w-full ">
        <div className="mb-8">
          <TabsList className="bg-[#2a3343] rounded-full p-1 flex justify-center space-x-1 w-fit mx-auto">
            <TabsTrigger 
              value="text-to-speech" 
              className="rounded-full px-6 py-2 text-white font-medium bg-transparent hover:bg-black transition-all data-[state=active]:bg-black data-[state=active]:text-white"
            >
              Text to Speech
            </TabsTrigger>
            <TabsTrigger 
              value="dubbing-and-lipsync" 
              className="rounded-full px-6 py-2 text-white font-medium bg-transparent hover:bg-black transition-all data-[state=active]:bg-black data-[state=active]:text-white"
            >
              Dubbing & Lipsync
            </TabsTrigger>
            <TabsTrigger 
              value="voice-cloning" 
              className="rounded-full px-6 py-2 text-white font-medium bg-transparent hover:bg-black transition-all data-[state=active]:bg-black data-[state=active]:text-white"
            >
              Voice Cloning
            </TabsTrigger>
          </TabsList>
        </div>
        
        <TabsContent value="text-to-speech">
          <TextToSpeech />
        </TabsContent>
        
        <TabsContent value="dubbing-and-lipsync">
          <DubbingAndLipsync />
        </TabsContent>
        
        <TabsContent value="voice-cloning">
          <VoiceCloning />
        </TabsContent>
      </Tabs>
    </div>
      <Footer />
    </div>
  )
}

export default App
