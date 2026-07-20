import {
  AlarmClockCheckIcon,
  Check,
  CheckCircle2,
  CircleX,
  Edit2,
  MoveDiagonalIcon,
  NotebookIcon,
  PawPrintIcon,
  Repeat2Icon,
  Trash2,
} from "lucide-react";
import { motion } from "motion/react";

import { useState } from "react";
import Button from "../common/Button/Button";
import { useReminderStore } from "../store/useReminderStore";
import { formatTo12Hour } from "../utils/timeFormatHelper";

function ReminderCard({ reminder }) {
  const [isExpanded, setIsExpanded] = useState(false); // Card Expand State
  const [isLeaving, setIsLeaving] = useState(false);
  const {
    toggleReminderStatus,
    deleteReminder,
    updateReminder,
    editingReminderId,
    setEditingReminderId,
  } = useReminderStore(); // Zustand functions to call
  const isCompleted = reminder.status === "Completed"; // Status check
  const isEditing = editingReminderId === reminder._id;

  const [formFields, setFormFields] = useState({
    title: reminder.title,
    pet: reminder.pet || "",
    category: reminder.category || "",
    time: reminder.time || "",
    frequency: reminder.frequency || "Daily",
    notes: reminder.notes || "",
    startDate: reminder.startDate || "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormFields((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    await updateReminder(reminder._id, formFields); //[cite: 5]
  };

  // Smooth handle action for "Done"
  const handleToggleDone = () => {
    toggleReminderStatus(reminder._id);
  };

  // Config variants for the mounting/unmounting transitions
  const cardVariants = {
    hidden: { opacity: 0, y: 15, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 400, damping: 25 },
    },
    exit: { opacity: 0, scale: 0.95, y: -10, transition: { duration: 0.5 } },
  };
  // If reminder is done then moved to completed section
  if (isCompleted) {
    return (
      <motion.div
        layoutId={`card-${reminder._id}`} // Magic link for smooth morph transitions
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={() => toggleReminderStatus(reminder._id)}
        className="rounded-lg px-4 py-3 bg-gray-200/70 border border-transparent flex items-center justify-between cursor-pointer transition-colors duration-300 hover:bg-gray-200"
      >
        <h3 className="text-sm font-medium text-gray-500 line-through lowercase">
          {reminder.title}
        </h3>
        <button className="text-gray-800 hover:text-gray-600 transition-colors">
          <CheckCircle2 size={18} fill="#3E3D45" color="#FFF" strokeWidth={2} />
        </button>
      </motion.div>
    );
  }

  // Render Inline Form Mode
  if (isEditing) {
    return (
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
      >
        <form
          onSubmit={handleSave}
          className="rounded-lg px-4 py-4 bg-indigo-50/50 border border-indigo-200 shadow-sm space-y-3"
        >
          <div>
            <label className="text-[10px] uppercase font-bold text-gray-400">
              Title
            </label>
            <input
              type="text"
              name="title"
              value={formFields.title}
              onChange={handleInputChange}
              className="w-full mt-0.5 px-3 py-1.5 text-sm bg-white border border-gray-200 rounded focus:outline-none focus:border-green-100"
              required
            />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="text-[10px] uppercase font-bold text-gray-400">
                Pet
              </label>
              <select
                name="pet"
                value={formFields.pet}
                onChange={(e) => {
                  if (e.target.value === "ADD_NEW_PET") {
                    const newPet = prompt("Enter the new pet's name:");
                    if (newPet && newPet.trim() !== "") {
                      // Update local state form field directly with the new pet name
                      setFormFields((prev) => ({
                        ...prev,
                        pet: newPet.trim(),
                      }));
                    } else {
                      // Reset selection if canceled or empty string
                      setFormFields((prev) => ({ ...prev, pet: "" }));
                    }
                  } else {
                    handleInputChange(e);
                  }
                }}
                className="w-full mt-0.5 px-2 py-1.5 text-xs bg-white border border-gray-200 rounded focus:outline-none focus:border-green-100"
              >
                <option value="" disabled>
                  Select a pet
                </option>
                {/* Explicit fallback option for the current reminder's pet value */}
                {formFields.pet && formFields.pet !== "ADD_NEW_PET" && (
                  <option value={formFields.pet}>{formFields.pet}</option>
                )}
                <option value="Max">Max</option>
                <option value="Bella">Bella</option>
                <option value="Charlie">Charlie</option>
                <option
                  value="ADD_NEW_PET"
                  className="font-bold  text-green-100 bg-gray-50/50 mr-3"
                >
                  Add New Pet
                </option>
              </select>
            </div>

            <div>
              <label className="text-[10px] uppercase font-bold text-gray-400">
                Category
              </label>
              <select
                name="category"
                value={formFields.category}
                onChange={handleInputChange}
                className="w-full mt-0.5 px-2 py-1.5 text-xs bg-white border border-gray-200 rounded focus:outline-none focus:border-green-100"
              >
                <option value="General">General</option>
                <option value="Lifestyle">Lifestyle</option>
                <option value="Health">Health</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] uppercase font-bold text-gray-400">
                Time
              </label>
              <input
                type="time"
                name="time"
                value={formFields.time}
                onChange={handleInputChange}
                className="w-full mt-0.5 px-2 py-1.5 text-xs bg-white border border-gray-200 rounded focus:outline-none focus:border-green-100"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase font-bold text-gray-400">
                Start Date
              </label>
              <input
                type="date"
                name="startDate"
                value={formFields.startDate}
                onChange={handleInputChange}
                className="w-full mt-0.5 px-2 py-1.5 text-xs bg-white border border-gray-200 rounded focus:outline-none focus:border-green-100"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase font-bold text-gray-400">
                Frequency
              </label>
              <select
                name="frequency"
                value={formFields.frequency}
                onChange={handleInputChange}
                className="w-full mt-0.5 px-2 py-1.5 text-xs bg-white border border-gray-200 rounded focus:outline-none focus:border-green-100"
              >
                <option value="Daily">Daily</option>
                <option value="Weekly">Weekly</option>
                <option value="Monthly">Monthly</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-[10px] uppercase font-bold text-gray-400">
              Notes (Optional)
            </label>
            <textarea
              name="notes"
              value={formFields.notes}
              onChange={handleInputChange}
              placeholder="Add extra instructions or context..."
              rows={2}
              className="w-full mt-0.5 px-3 py-1.5 text-xs bg-white border border-gray-200 rounded focus:outline-none focus:border-green-100 resize-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-gray-100">
            <Button
              icon={CircleX}
              label="Cancel"
              variant="secondary"
              type="button"
              onClick={() => setEditingReminderId(null)}
            />
            <Button
              icon={Check}
              label="Save"
              variant="primary"
              className="bg-green-100 text-white"
              type="submit"
            />
          </div>
        </form>
      </motion.div>
    );
  }
  // Else Normal Sections
  return (
    <motion.div
      layoutId={`card-${reminder._id}`} // Keeps cross-layout structural continuity fluid
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <div className="rounded-lg  px-4 py-4 bg-white shadow-sm transition-all duration-300">
        <div className="flex justify-between items-start">
          <h3 className="text-md font-bold text-gray-800">{reminder.title}</h3>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-gray-400 hover:text-gray-600 p-1"
          >
            {isExpanded ? (
              <MoveDiagonalIcon size={15} />
            ) : (
              <MoveDiagonalIcon size={15} />
            )}
          </button>
        </div>
        <div
          className={`mt-3 flex ${isExpanded ? "flex-col sm:flex-row justify-between sm:items-end" : "flex-row justify-between"} gap-4 transition-all duration-300`}
        >
          <div
            className={`flex ${isExpanded ? "flex-col space-y-2" : "flex-row gap-3 justify-evenly"}`}
          >
            <div className="flex items-center text-gray-500 text-xs font-semibold">
              <PawPrintIcon
                size={15}
                className="mr-1"
                fill="#E0E0E0"
                color="#3E3D45"
                strokeWidth={2}
              />
              {reminder.pet}
            </div>
            <div className="flex items-center text-gray-500 text-xs font-semibold">
              <AlarmClockCheckIcon
                size={15}
                className="mr-1"
                fill="#E0E0E0"
                color="#3E3D45"
                strokeWidth={2}
              />
              At {formatTo12Hour(reminder.time)}
            </div>
            <div className="flex items-center text-gray-500 text-xs font-semibold">
              <Repeat2Icon
                size={15}
                className="mr-1"
                fill="#E0E0E0"
                color="#3E3D45"
                strokeWidth={2}
              />
              {reminder.frequency}
            </div>
          </div>
          {/* // Card Expand State */}
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {reminder.notes && reminder.notes.trim() !== "" && (
                <div className="bg-gray-50 rounded-lg p-2.5 border border-gray-100/70 text-xs text-gray-600 flex gap-2 items-start">
                  <NotebookIcon
                    size={14}
                    className="text-gray-400 mt-0.5 flex-shrink-0"
                  />
                  <div className="flex-1">
                    <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide mb-0.5">
                      Notes
                    </span>
                    <p className="leading-relaxed whitespace-pre-line">
                      {reminder.notes}
                    </p>
                  </div>
                </div>
              )}
              <div className="flex gap-2 w-full sm:w-auto mt-2 sm:mt-0 pt-3 sm:pt-0 border-t sm:border-none border-gray-100 transition duration-100">
                <Button
                  icon={Check}
                  label="Done"
                  variant="success"
                  className="flex-1 sm:flex-none"
                  onClick={handleToggleDone}
                />

                <Button
                  icon={Edit2}
                  label="Edit"
                  variant="primary"
                  className="flex-1 sm:flex-none"
                  onClick={() => setEditingReminderId(reminder._id)}
                />

                <Button
                  icon={Trash2}
                  label="Delete"
                  variant="danger"
                  className="flex-1 sm:flex-none"
                  onClick={() => deleteReminder(reminder._id)}
                />
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default ReminderCard;
