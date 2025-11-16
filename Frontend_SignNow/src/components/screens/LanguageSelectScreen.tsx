import { Menu } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import logo from "figma:asset/28f8873a55a4985f8ee43b7c18a4631cd8ec01e2.png";

interface LanguageSelectScreenProps {
  onSelectLanguage: () => void;
}

export function LanguageSelectScreen({ onSelectLanguage }: LanguageSelectScreenProps) {
  return (
    <div className="h-full" style={{ backgroundColor: 'rgba(227, 241, 254, 1)' }}>
      {/* Header */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-1">
          <img src={logo} alt="SignNow" className="h-8 w-auto" />
        </div>
        <button className="p-2">
          <Menu className="h-6 w-6 text-gray-700" />
        </button>
      </div>

      {/* Content */}
      <div className="px-6 pt-8">
        <h2 className="text-center mb-8">
          Please Select<br />Sign Language
        </h2>

        <div className="space-y-3">
          {/* ASL Card */}
          <button 
            onClick={onSelectLanguage}
            className="w-full rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all border-2 border-transparent hover:border-blue-400"
          >
            <div className="relative h-24">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1705065647778-6dcb444ecf44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGF0dWUlMjBvZiUyMGxpYmVydHklMjBuZXclMjB5b3JrfGVufDF8fHx8MTc2MzMyNzEyOXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="ASL"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-gray-900/40 to-gray-700/40"></div>
              <div className="absolute top-2 left-3 bg-white/90 px-3 py-1 rounded-full">
                <span className="text-xs">ASL</span>
              </div>
            </div>
          </button>

          {/* BSL Card */}
          <button 
            disabled
            className="w-full rounded-2xl overflow-hidden shadow-md opacity-60 cursor-not-allowed"
          >
            <div className="relative h-24">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1634825428799-bfa6a27e3ae5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaWclMjBiZW4lMjBsb25kb24lMjBwYXJsaWFtZW50fGVufDF8fHx8MTc2MzMyNzEyOXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="BSL"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-900/40 to-blue-700/40"></div>
              <div className="absolute top-2 left-3 bg-white/90 px-3 py-1 rounded-full">
                <span className="text-xs">BSL</span>
              </div>
            </div>
          </button>

          {/* PSL Card */}
          <button 
            disabled
            className="w-full rounded-2xl overflow-hidden shadow-md opacity-60 cursor-not-allowed"
          >
            <div className="relative h-24">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1704667457830-38047450dfe5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYWtpc3RhbiUyMGZsYWclMjBsYW5kbWFya3xlbnwxfHx8fDE3NjMzMjcxMjl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="PSL"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-green-900/40 to-green-700/40"></div>
              <div className="absolute top-2 left-3 bg-white/90 px-3 py-1 rounded-full">
                <span className="text-xs">PSL</span>
              </div>
            </div>
          </button>
        </div>

        <p className="text-xs text-center text-gray-500 mt-6">
          Other Languages Coming Soon...
        </p>
      </div>
    </div>
  );
}