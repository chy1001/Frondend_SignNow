import { Menu } from "lucide-react";
import { Badge } from "../ui/badge";
import logo from "figma:asset/28f8873a55a4985f8ee43b7c18a4631cd8ec01e2.png";

export function TranslationHistoryScreen() {
  return (
    <div className="h-full" style={{ backgroundColor: 'rgba(227, 241, 254, 1)' }}>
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
      <div className="p-4">
        <h2 className="mb-4">Translation History</h2>

        <div className="space-y-3">
          {/* History Item 1 */}
          <button className="w-full bg-blue-50 border border-blue-100 rounded-xl p-3 hover:bg-blue-100 transition-colors text-left">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm">Flight Change</span>
                  <Badge className="bg-blue-500 text-white text-xs">ASL</Badge>
                </div>
              </div>
            </div>
            <p className="text-xs text-gray-500 mb-2">6 Oct, 2025 • 2:00 PM</p>
            <p className="text-xs mb-2 line-clamp-2">
              Attention passengers: Flight 415 to Chicago is now boarding...
            </p>
          </button>

          {/* History Item 2 */}
          <button className="w-full bg-blue-50 border border-blue-100 rounded-xl p-3 hover:bg-blue-100 transition-colors text-left">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm">Medical Instructions</span>
                  <Badge className="bg-blue-500 text-white text-xs">ASL</Badge>
                </div>
              </div>
            </div>
            <p className="text-xs text-gray-500 mb-2">10 Oct, 2025 • 1:15 PM</p>
            <p className="text-xs mb-2 line-clamp-2">
              Do you have any allergies?
            </p>
          </button>

          {/* History Item 3 */}
          <button className="w-full bg-blue-50 border border-blue-100 rounded-xl p-3 hover:bg-blue-100 transition-colors text-left">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm">Fire Safety Briefing</span>
                  <Badge className="bg-blue-500 text-white text-xs">ASL</Badge>
                </div>
              </div>
            </div>
            <p className="text-xs text-gray-500 mb-2">22 Sept, 2025 • 3:17 PM</p>
          </button>

          {/* History Item 4 */}
          <button className="w-full bg-blue-50 border border-blue-100 rounded-xl p-3 hover:bg-blue-100 transition-colors text-left">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm">Security Alert</span>
                  <Badge className="bg-blue-500 text-white text-xs">ASL</Badge>
                </div>
              </div>
            </div>
            <p className="text-xs text-gray-500 mb-2">6 Oct, 2025 • 1:15 PM</p>
          </button>

          {/* History Item 5 */}
          <button className="w-full bg-blue-50 border border-blue-100 rounded-xl p-3 hover:bg-blue-100 transition-colors text-left">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm">Medical Instructions</span>
                  <Badge className="bg-blue-500 text-white text-xs">ASL</Badge>
                </div>
              </div>
            </div>
            <p className="text-xs text-gray-500 mb-2">3 Oct, 2025 • 9:03 AM</p>
          </button>
        </div>
      </div>
    </div>
  );
}