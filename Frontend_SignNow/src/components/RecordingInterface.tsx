import { Button } from "./ui/button";
import { Mic } from "lucide-react";

interface RecordingInterfaceProps {
  isRecording: boolean;
  onToggleRecording: () => void;
}

export function RecordingInterface({ isRecording, onToggleRecording }: RecordingInterfaceProps) {
  return (
    <div className="flex flex-col items-center">
      {/* Recording Button */}
      <button
        onClick={onToggleRecording}
        className={`
          w-20 h-20 rounded-full flex items-center justify-center mb-3 transition-all
          ${isRecording 
            ? "bg-red-500 hover:bg-red-600 animate-pulse" 
            : "bg-blue-500 hover:bg-blue-600"
          }
        `}
      >
        <Mic className="h-8 w-8 text-white" />
      </button>

      {/* Status Text */}
      <div className="text-center">
        {isRecording ? (
          <p className="text-sm text-red-600">press to stop recording</p>
        ) : (
          <>
            <p className="text-sm text-blue-700 mb-1">Ready to Listen</p>
            <p className="text-xs text-blue-600">Tap to Record</p>
          </>
        )}
      </div>
    </div>
  );
}
