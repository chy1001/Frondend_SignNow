import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { AlertCircle, Mic } from "lucide-react";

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

interface TranslationCardProps {
  translation: Translation;
}

export function TranslationCard({ translation }: TranslationCardProps) {
  const getLanguageBadgeColor = (language: string) => {
    switch (language) {
      case "ASL":
        return "bg-blue-100 text-blue-700 hover:bg-blue-100";
      case "BSL":
      case "PSL":
        return "bg-gray-100 text-gray-500 hover:bg-gray-100";
      default:
        return "bg-gray-100 text-gray-700 hover:bg-gray-100";
    }
  };

  const getAlertColor = (alert: string) => {
    if (alert.includes("Fire Alarm")) return "text-red-600";
    if (alert.includes("Security")) return "text-orange-600";
    return "text-yellow-600";
  };

  const isComingSoon = translation.language === "BSL" || translation.language === "PSL";

  return (
    <div className={`bg-white border border-gray-200 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow ${isComingSoon ? "opacity-60" : ""}`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-gray-900">{translation.type}</h3>
            <Badge className={getLanguageBadgeColor(translation.language)}>
              {translation.language}
            </Badge>
            {isComingSoon && (
              <Badge variant="outline" className="text-xs">
                Coming Soon
              </Badge>
            )}
          </div>
          {translation.location && (
            <p className="text-sm text-gray-600">{translation.location}</p>
          )}
        </div>
      </div>

      {/* Date and Time */}
      <div className="flex items-center gap-2 mb-3 text-sm text-gray-500">
        <span>{translation.date}</span>
        <span>•</span>
        <span>{translation.time}</span>
      </div>

      {/* Alert or Recording Status */}
      {translation.alert && (
        <div className={`flex items-center gap-2 mb-3 ${getAlertColor(translation.alert)}`}>
          <AlertCircle className="h-4 w-4" />
          <span className="text-sm">{translation.alert}</span>
        </div>
      )}

      {translation.recording && (
        <div className="flex items-center gap-2 mb-3 text-red-600">
          <Mic className="h-4 w-4 animate-pulse" />
          <span className="text-sm">Recording in Progress</span>
        </div>
      )}

      {/* Description */}
      <p className="text-sm text-gray-700 mb-4">{translation.description}</p>

      {/* Action Button */}
      <Button 
        variant="outline" 
        className="w-full rounded-full"
        disabled={isComingSoon}
      >
        {isComingSoon ? "Coming Soon" : "View ASL Translation"}
      </Button>
    </div>
  );
}