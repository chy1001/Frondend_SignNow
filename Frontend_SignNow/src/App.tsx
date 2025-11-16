import { useState } from "react";
import { LandingScreen } from "./components/screens/LandingScreen";
import { LanguageSelectScreen } from "./components/screens/LanguageSelectScreen";
import { RecordingScreen } from "./components/screens/RecordingScreen";
import { RecordingActiveScreen } from "./components/screens/RecordingActiveScreen";
import { TranslationHistoryScreen } from "./components/screens/TranslationHistoryScreen";
import { VideoTranslationScreen } from "./components/screens/VideoTranslationScreen";
import { PhoneMockup } from "./components/PhoneMockup";

type Screen = "landing" | "language-select" | "recording" | "recording-active" | "video-translation" | "history";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("landing");

  const renderScreen = () => {
    switch (currentScreen) {
      case "landing":
        return <LandingScreen onStart={() => setCurrentScreen("language-select")} />;
      case "language-select":
        return <LanguageSelectScreen onSelectLanguage={() => setCurrentScreen("recording")} />;
      case "recording":
        return <RecordingScreen onStartRecording={() => setCurrentScreen("recording-active")} />;
      case "recording-active":
        return <RecordingActiveScreen onStopRecording={() => setCurrentScreen("video-translation")} />;
      case "video-translation":
        return <VideoTranslationScreen onViewHistory={() => setCurrentScreen("history")} />;
      case "history":
        return <TranslationHistoryScreen />;
      default:
        return <LandingScreen onStart={() => setCurrentScreen("language-select")} />;
    }
  };

  const handleNavigation = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-8">
      <PhoneMockup 
        currentScreen={currentScreen}
        onNavigate={handleNavigation}
      >
        {renderScreen()}
      </PhoneMockup>
    </div>
  );
}
