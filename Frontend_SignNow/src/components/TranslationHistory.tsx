import { useState } from "react";
import { TranslationCard } from "./TranslationCard";
import { RecordingInterface } from "./RecordingInterface";
import { Button } from "./ui/button";
import { ChevronDown } from "lucide-react";

interface Translation {
  id: string;
  type: string;
  location?: string;
  date: string;
  time: string;
  alert?: string;
  recording?: boolean;
  language: string;
  description: string;
}

const mockTranslations: Translation[] = [
  {
    id: "1",
    type: "Flight Change",
    location: "DTW, Gate B8",
    date: "6 Oct, 2025",
    time: "2:00 PM",
    language: "ASL",
    description: "Attention passengers: Flight 415 to Chicago is now boarding at Gate B8.",
  },
  {
    id: "2",
    type: "Medical Instructions",
    location: "Michigan Medicine",
    date: "10 Oct, 2025",
    time: "1:15 PM",
    alert: "Fire Alarm Activated",
    recording: true,
    language: "ASL",
    description: "Do you have any allergies?",
  },
  {
    id: "3",
    type: "Flight Change",
    location: "DTW, Gate B8",
    date: "6 Oct, 2025",
    time: "2:00 PM",
    language: "BSL",
    description: "Flight information update",
  },
  {
    id: "4",
    type: "Security Alert",
    location: "DTW, Gate C21",
    date: "6 Oct, 2025",
    time: "1:15 PM",
    language: "ASL",
    description: "Security alert notification",
  },
  {
    id: "5",
    type: "Forgotten Luggage",
    location: "DTW, Customs",
    date: "6 Oct, 2025",
    time: "1:10 PM",
    language: "PSL",
    description: "Other Languages Coming Soon...",
  },
  {
    id: "6",
    type: "Medical Instructions",
    location: "Pediatric Emergency",
    date: "3 Oct, 2025",
    time: "9:03 AM",
    language: "ASL",
    description: "Download Translation",
  },
];

export function TranslationHistory() {
  const [isRecording, setIsRecording] = useState(false);

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen">
      {/* Header */}
      <div className="p-6 pb-4">
        <h1 className="mb-4">Translation History</h1>
        
        {/* Filter Buttons */}
        <div className="flex gap-2 mb-6">
          <Button variant="outline" className="flex items-center gap-2 rounded-full">
            Please Select
            <ChevronDown className="h-4 w-4" />
          </Button>
          <Button variant="outline" className="rounded-full">
            Sign Language
          </Button>
        </div>

        {/* Real Time Audio to ASL Banner */}
        <div className="bg-blue-50 rounded-2xl p-4 mb-6 border border-blue-100">
          <div className="text-sm text-blue-600 mb-2">Real Time Audio to ASL</div>
          <RecordingInterface 
            isRecording={isRecording}
            onToggleRecording={() => setIsRecording(!isRecording)}
          />
        </div>
      </div>

      {/* Translation Cards */}
      <div className="px-6 pb-6 space-y-4">
        {mockTranslations.map((translation) => (
          <TranslationCard key={translation.id} translation={translation} />
        ))}
      </div>
    </div>
  );
}
