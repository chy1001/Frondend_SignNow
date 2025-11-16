import { Volume2 } from "lucide-react";
import { Button } from "../ui/button";
import logo from "figma:asset/28f8873a55a4985f8ee43b7c18a4631cd8ec01e2.png";

interface LandingScreenProps {
  onStart: () => void;
}

export function LandingScreen({ onStart }: LandingScreenProps) {
  return (
    <div className="h-full flex flex-col items-center justify-center px-8" style={{ backgroundColor: 'rgba(227, 241, 254, 1)' }}>
      <div className="mb-8">
        <img src={logo} alt="SignNow Logo" className="w-48 h-auto" />
      </div>
      <p className="text-center text-sm text-gray-600 mb-8">
        Real-time audio to sign language translation
      </p>
      <Button 
        onClick={onStart}
        className="bg-blue-500 hover:bg-blue-600 text-white px-8 rounded-full"
      >
        Get Started
      </Button>
    </div>
  );
}