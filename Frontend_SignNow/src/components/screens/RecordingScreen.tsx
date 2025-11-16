import { Menu, Mic } from "lucide-react";
import logo from "figma:asset/28f8873a55a4985f8ee43b7c18a4631cd8ec01e2.png";

interface RecordingScreenProps {
  onStartRecording: () => void;
}

export function RecordingScreen({ onStartRecording }: RecordingScreenProps) {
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
      <div className="px-6 pt-12 h-full flex flex-col items-center">
        <h2 className="text-center mb-16">
          Real Time<br />Audio to ASL
        </h2>

        {/* Recording Card */}
        <div className="bg-white rounded-3xl shadow-lg p-8 mb-8 w-full max-w-xs">
          <div className="flex flex-col items-center">
            {/* Microphone Icon */}
            <button
              onClick={onStartRecording}
              className="w-16 h-16 bg-blue-500 hover:bg-blue-600 rounded-full flex items-center justify-center mb-4 transition-colors"
            >
              <Mic className="h-8 w-8 text-white" />
            </button>
            
            <p className="mb-1">Ready to Listen</p>
            <p className="text-sm text-blue-600">Tap to Record</p>
          </div>
        </div>
      </div>
    </div>
  );
}