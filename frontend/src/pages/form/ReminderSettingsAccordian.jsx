import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

function ReminderSettingsAccordion({ formData, onChange }) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-neutral-900 text-white px-4 py-2.5 text-xs font-bold tracking-wider flex items-center justify-between"
      >
        <span>Reminder Settings</span>
        {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>

      {isOpen && (
        <div className="divide-y divide-gray-100">
          {/* Start Date */}
          <div className="p-4">
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Start Date
            </label>
            <div className="relative flex items-center">
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={onChange}
                className="w-full px-3 py-2.5 text-sm bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none"
              />
            </div>
          </div>

          {/* Reminder Time */}
          <div className="p-4">
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Reminder Time
            </label>
            <div className="relative flex items-center">
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={onChange}
                className="w-full px-3 py-2.5 text-sm bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none"
              />
            </div>
          </div>

          {/* Reminder Frequency */}
          <div className="p-4">
            <label className="block text-sm font-bold text-gray-700">
              Reminder Frequency
            </label>
            <span className="block text-[11px] text-gray-400 mb-2">
              How often should this reminder repeat?
            </span>
            <select
              name="frequency"
              value={formData.frequency}
              onChange={onChange}
              className="w-full px-3 py-2.5 text-sm bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none"
            >
              <option value="Daily">Everyday</option>
              <option value="Weekly">Weekly</option>
              <option value="Monthly">Monthly</option>
            </select>
          </div>
        </div>
      )}
    </div>
  );
}

export default ReminderSettingsAccordion;
