import {
  ArrowRightLeftIcon,
  MoonIcon,
  SunIcon,
  SunriseIcon,
  SunsetIcon,
} from "lucide-react";
import ReminderCard from "./ReminderCard";
import { useReminderStore } from "../store/useReminderStore";
import { useEffect, useMemo, useRef, useState } from "react";
import { getTimeSlot } from "../utils/timeHelper";

// Slots
const SLOTS = ["Morning", "Afternoon", "Evening", "Night"];

// Slot UI details
const SLOT_CONFIG = {
  Morning: { icon: SunriseIcon, fillColor: "#FFE0B2", strokeColor: "#E65100" },
  Afternoon: { icon: SunIcon, fillColor: "#FFF9C4", strokeColor: "#F57F17" },
  Evening: { icon: SunsetIcon, fillColor: "#FFCCBC", strokeColor: "#BF360C" },
  Night: { icon: MoonIcon, fillColor: "#E1BEE7", strokeColor: "#4A148C" },
};

function ReminderList() {
  const { reminders, fetchReminders, isLoading, error } = useReminderStore();
  const [groupBy, setGroupBy] = useState("time");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  // Fetch Reminders
  useEffect(() => {
    fetchReminders();
  }, [fetchReminders]);

  // Close dropdown if clicking outside of it
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Grouping and Caching uncesseary re renders
  const groupedReminders = useMemo(() => {
    const groups = { Pending: {}, Completed: {} };

    // 1. Initialize groupings based on selection
    if (groupBy === "time") {
      SLOTS.forEach((slot) => {
        groups.Pending[slot] = [];
        groups.Completed[slot] = [];
      });
    }

    // 2. Distribute data dynamically
    reminders.forEach((reminder) => {
      const status = reminder.status; // 'Pending' or 'Completed'
      let key = "Unassigned";

      if (groupBy === "time") {
        key = getTimeSlot(reminder.time);
      } else if (groupBy === "pet") {
        key = reminder.pet || reminder.pet?.name || "No Pet";
      } else if (groupBy === "category") {
        key = reminder.category || "General";
      }

      if (!groups[status][key]) {
        groups[status][key] = [];
      }
      groups[status][key].push(reminder);
    });

    return groups;
  }, [reminders, groupBy]);

  const activeHeaders = useMemo(() => {
    if (groupBy === "time") return SLOTS;
    // For Pet or Category, extract unique keys that have pending items
    return Object.keys(groupedReminders.Pending);
  }, [groupBy, groupedReminders.Pending]);

  // Completed Reminder Grouping
  const allCompletedReminders = useMemo(() => {
    return Object.values(groupedReminders.Completed).flat();
  }, [groupedReminders]);

  // Loading
  if (isLoading)
    return (
      <div className="text-center p-6 text-gray-500 text-sm">
        Loading reminders...
      </div>
    );
  if (error)
    return (
      <div className="text-center p-6 text-red-500 text-sm">Error: {error}</div>
    );

  return (
    <div>
      <div className="p-1">
        {activeHeaders.map((headerKey, index) => {
          const slotReminders = groupedReminders.Pending[headerKey];
          if (!slotReminders || slotReminders.length === 0) return null;

          // Default fallback icon config
          const config = SLOT_CONFIG[headerKey] || {
            icon: SunIcon,
            fillColor: "#E0E0E0",
            strokeColor: "#3E3D45",
          };
          const IconComponent = config.icon;

          // Figure out which header displays first visually
          const isFirstVisibleSlot =
            activeHeaders.findIndex(
              (h) => groupedReminders.Pending[h]?.length > 0,
            ) === index;

          return (
            <div key={headerKey} className="mt-3">
              {/* Header row containing Left elements and Right elements */}
              <div className="flex flex-row items-center gap-1.5 ms-1 mb-1 justify-between relative">
                {/* Left Side Group */}
                <div className="flex flex-row items-center gap-1.5 ms-1">
                  {groupBy === "time" && (
                    <IconComponent
                      size={15}
                      fill="grey"
                      color="#3E3D45"
                      strokeWidth={2}
                    />
                  )}
                  <h4 className="text-xs font-bold text-gray-500 tracking-wider capitalize">
                    {headerKey}
                  </h4>
                </div>

                {/* Right Side Filter Button Option */}
                {isFirstVisibleSlot && (
                  <div className="relative" ref={dropdownRef}>
                    <button
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                      className="me-3 p-1 hover:bg-gray-100 rounded transitions-colors duration-150"
                      aria-label="Filter options"
                    >
                      <ArrowRightLeftIcon size={15} className="text-gray-600" />
                    </button>

                    {/* Simple Inline Floating Popover */}
                    {isDropdownOpen && (
                      <div className="absolute right-3 top-6 z-50 min-w-[120px] bg-white border border-gray-200 shadow-md rounded-lg py-1 text-xs text-gray-700">
                        <div className="px-2 py-1 text-[10px] text-gray-400 font-bold tracking-wider uppercase border-b border-gray-100">
                          Group By
                        </div>
                        <button
                          onClick={() => {
                            setGroupBy("time");
                            setIsDropdownOpen(false);
                          }}
                          className={`w-full text-left px-3 py-2 hover:bg-gray-50 ${groupBy === "time" ? "font-bold text-green-100 bg-gray-50/50" : ""}`}
                        >
                          Time Slot
                        </button>
                        <button
                          onClick={() => {
                            setGroupBy("pet");
                            setIsDropdownOpen(false);
                          }}
                          className={`w-full text-left px-3 py-2 hover:bg-gray-50 ${groupBy === "pet" ? "font-bold  text-green-100 bg-gray-50/50" : ""}`}
                        >
                          Pet Name
                        </button>
                        <button
                          onClick={() => {
                            setGroupBy("category");
                            setIsDropdownOpen(false);
                          }}
                          className={`w-full text-left px-3 py-2 hover:bg-gray-50 ${groupBy === "category" ? "font-bold  text-green-100 bg-gray-50/50" : ""}`}
                        >
                          Category
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Cards wrapper */}
              <div className="flex flex-col gap-3">
                {slotReminders.map((reminder) => (
                  <ReminderCard key={reminder._id} reminder={reminder} />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {allCompletedReminders.length > 0 && (
        <div className="pt-4 border-t border-gray-100 space-y-3 mt-4">
          <h4 className="text-xs font-bold text-gray-500 tracking-wider ms-1">
            completed goals
          </h4>
          <div className="flex flex-col gap-2">
            {allCompletedReminders.map((reminder) => (
              <ReminderCard key={reminder._id} reminder={reminder} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default ReminderList;
