import { ReactNode } from "react";
import { Languages, Mic, User } from "lucide-react";

interface PhoneMockupProps {
  children: ReactNode;
  currentScreen: string;
  onNavigate: (screen: "language-select" | "recording" | "history") => void;
}

export function PhoneMockup({ children, currentScreen, onNavigate }: PhoneMockupProps) {
  return (
    <div className="relative flex-shrink-0">
      {/* Phone Device */}
      <div className="bg-black rounded-[3rem] p-3 shadow-2xl">
        {/* Screen */}
        <div className="rounded-[2.5rem] overflow-hidden w-[280px] h-[580px] flex flex-col relative" style={{ backgroundColor: 'rgba(227, 241, 254, 1)' }}>
          {/* Dynamic Island */}
          <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-24 h-6 bg-black rounded-full z-10"></div>
          
          {/* Status Bar */}
          <div className="px-6 pt-3 pb-2 flex items-center justify-between" style={{ backgroundColor: 'rgba(227, 241, 254, 1)' }}>
            <span className="text-xs">9:41</span>
            <div className="flex items-center gap-1">
              <svg width="17" height="12" viewBox="0 0 17 12" fill="none" className="text-black">
                <path fillRule="evenodd" clipRule="evenodd" d="M15.5 4C16.3284 4 17 4.67157 17 5.5C17 6.32843 16.3284 7 15.5 7C14.6716 7 14 6.32843 14 5.5C14 4.67157 14.6716 4 15.5 4Z" fill="currentColor" opacity="0.4"/>
                <path fillRule="evenodd" clipRule="evenodd" d="M1 1C0.447715 1 0 1.44772 0 2V9C0 9.55228 0.447715 10 1 10H11C11.5523 10 12 9.55228 12 9V2C12 1.44772 11.5523 1 11 1H1ZM1 2H11V9H1V2Z" fill="currentColor" opacity="0.35"/>
                <rect x="1" y="2" width="10" height="7" fill="currentColor"/>
              </svg>
            </div>
          </div>
          
          {/* App Content */}
          <div className="flex-1 overflow-y-auto">
            {children}
          </div>
          
          {/* Bottom Navigation */}
          {currentScreen !== "landing" && (
            <div className="border-t border-gray-200 px-8 py-3 flex items-center justify-around" style={{ backgroundColor: 'rgba(227, 241, 254, 1)' }}>
              <button 
                className="p-2 transition-colors"
                onClick={() => onNavigate("language-select")}
              >
                <Languages className={`h-5 w-5 ${currentScreen === "language-select" ? "text-blue-600" : "text-gray-700"}`} />
              </button>
              <button 
                className="p-2 transition-colors"
                onClick={() => onNavigate("recording")}
              >
                <Mic className={`h-5 w-5 ${currentScreen === "recording" || currentScreen === "recording-active" ? "text-blue-600" : "text-gray-700"}`} />
              </button>
              <button 
                className="p-2 transition-colors"
                onClick={() => onNavigate("history")}
              >
                <User className={`h-5 w-5 ${currentScreen === "history" ? "text-blue-600" : "text-gray-700"}`} />
              </button>
            </div>
          )}
          
          {/* Home Indicator */}
          <div className="pb-2 pt-1 flex items-center justify-center">
            <div className="w-32 h-1 bg-black rounded-full opacity-30"></div>
          </div>
        </div>
      </div>
    </div>
  );
}