import { Menu, Video, RotateCcw, Download } from "lucide-react";
import { Button } from "../ui/button";
import logo from "figma:asset/28f8873a55a4985f8ee43b7c18a4631cd8ec01e2.png";

interface VideoTranslationScreenProps {
  onViewHistory: () => void;
}

export function VideoTranslationScreen({ onViewHistory }: VideoTranslationScreenProps) {
  return (
    <div className="h-full flex flex-col" style={{ backgroundColor: 'rgba(227, 241, 254, 1)' }}>
      {/* Header */}
      <div className="p-4 flex items-center justify-between border-b border-gray-100">
        <div className="flex items-center gap-1">
          <img src={logo} alt="SignNow" className="h-8 w-auto" />
        </div>
        <button className="p-2">
          <Menu className="h-6 w-6 text-gray-700" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 flex flex-col">
        <div className="mb-4">
          <p className="text-sm text-gray-600 mb-2">Do you have any allergies?</p>
        </div>

        {/* Video Area */}
        <div className="flex-1 bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl flex items-center justify-center mb-6 relative overflow-hidden">
          {/* Placeholder person doing sign language */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-6xl">🧑‍⚕️</div>
          </div>
          <div className="absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-xs flex items-center gap-1">
            <Video className="h-3 w-3" />
            <span>ASL</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4 mb-4">
          <Button variant="outline" size="icon" className="rounded-full w-12 h-12">
            <RotateCcw className="h-5 w-5" />
          </Button>
          <Button variant="outline" size="icon" className="rounded-full w-12 h-12">
            <Video className="h-5 w-5" />
          </Button>
          <Button variant="outline" size="icon" className="rounded-full w-12 h-12">
            <Download className="h-5 w-5" />
          </Button>
        </div>

        {/* Save to History */}
        <Button 
          onClick={onViewHistory}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white rounded-full"
        >
          Save to History
        </Button>
      </div>
    </div>
  );
}