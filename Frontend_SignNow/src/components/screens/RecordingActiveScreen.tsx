import { Menu, Square } from "lucide-react";
import { ArrowRight } from "lucide-react";
import logo from "figma:asset/28f8873a55a4985f8ee43b7c18a4631cd8ec01e2.png";

interface RecordingActiveScreenProps {
  onStopRecording: () => void;
}

export function RecordingActiveScreen({ onStopRecording }: RecordingActiveScreenProps) {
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
      <div className="px-6 pt-16 h-full flex flex-col items-center">
        <h2 className="text-center mb-12">
          Recording<br />in Progress
        </h2>

        {/* Translation Flow */}
        <div className="flex items-center gap-3 mb-16">
          <div className="bg-gray-200 px-5 py-2 rounded-full">
            <span className="text-sm text-gray-700">Audio</span>
          </div>
          <ArrowRight className="h-5 w-5 text-gray-400" />
          <div className="bg-gray-200 px-5 py-2 rounded-full">
            <span className="text-sm text-gray-700">ASL</span>
          </div>
        </div>

        {/* Stop Button */}
        <div className="mb-6">
          <button 
            onClick={onStopRecording}
            className="w-20 h-20 bg-blue-500 hover:bg-blue-600 rounded-2xl flex items-center justify-center shadow-xl transition-colors"
          >
            <Square className="h-10 w-10 text-white fill-white" />
          </button>
        </div>

        <p className="text-sm text-gray-600 text-center">
          press to stop recording
        </p>
      </div>
    </div>
  );
}