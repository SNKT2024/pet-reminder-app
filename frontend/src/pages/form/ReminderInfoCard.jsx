import { useState } from "react";

function ReminderInfoCard({ formData, error, onChange }) {
  const [showNotesField, setShowNotesField] = useState(false);

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="bg-neutral-900 text-white px-4 py-2 text-xs font-bold tracking-wider">
        Reminder Info
      </div>

      <div className="p-4 space-y-4">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">
            Set a reminder for...
          </label>
          <div className="relative">
            <input
              type="text"
              name="title"
              placeholder="Type here..."
              maxLength={100}
              value={formData.title}
              onChange={onChange}
              className={`w-full px-3 py-3 text-sm bg-gray-50/50 border ${error ? "border-red-400" : "border-gray-200"} rounded-xl focus:outline-none focus:bg-white`}
            />
            <span className="absolute right-3 bottom-2 text-[10px] text-gray-400">
              {formData.title.length}/100
            </span>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-gray-700">
              Add Notes (Optional)
            </span>
            {!showNotesField && (
              <button
                type="button"
                onClick={() => setShowNotesField(true)}
                className="text-xs bg-emerald-50 text-emerald-600 px-2 py-1 rounded font-bold hover:bg-emerald-100"
              >
                Add
              </button>
            )}
          </div>

          {showNotesField && (
            <textarea
              name="notes"
              rows={3}
              value={formData.notes}
              onChange={onChange}
              placeholder="Enter custom specifications or care instructions..."
              className="w-full mt-2 p-3 text-xs bg-gray-50 border border-gray-200 rounded-xl focus:outline-none resize-none"
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default ReminderInfoCard;
