import { create } from "zustand";
import { reminderService } from "../services/api";

export const useReminderStore = create((set, get) => ({
  reminders: [],
  isLoading: false,
  error: null,
  editingReminderId: null,

  setEditingReminderId: (id) => set({ editingReminderId: id }),

  // Action: Fetch data from backend on load
  fetchReminders: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await reminderService.getAll();
      set({ reminders: data, isLoading: false });
    } catch (err) {
      set({ error: err.message, isLoading: false });
    }
  },

  // Action: Add new reminder
  // useReminderStore.js
  addReminder: async (newReminderData) => {
    set({ error: null });
    try {
      const createdReminder = await reminderService.create(newReminderData); //[cite: 8, 9]
      set((state) => ({ reminders: [...state.reminders, createdReminder] })); //[cite: 8]
    } catch (err) {
      // Log detailed backend error response
      console.error("Backend 400 Error Details:", err.response?.data);
      set({ error: err.response?.data?.message || err.message }); //[cite: 8]
      throw err; // rethrow so the component knows it failed
    }
  },

  // Action: Toggle between PENDING and COMPLETED status
  toggleReminderStatus: async (id) => {
    const previousReminders = get().reminders;
    const currentReminder = previousReminders.find((r) => r._id === id);
    if (!currentReminder) return;

    const updatedStatus =
      currentReminder.status === "Pending" ? "Completed" : "Pending";

    set((state) => ({
      reminders: state.reminders.map((r) =>
        r._id === id ? { ...r, status: updatedStatus } : r,
      ),
    }));

    try {
      // Send the update to the backend
      await reminderService.update(id, { status: updatedStatus });
    } catch (err) {
      set({ reminders: previousReminders, error: err.message });
    }
  },

  // Action: General Update/Edit Fields
  updateReminder: async (id, updatedFields) => {
    try {
      const updatedReminder = await reminderService.update(id, updatedFields);
      set((state) => ({
        reminders: state.reminders.map((r) =>
          r._id === id ? updatedReminder : r,
        ),
        editingReminderId: null,
      }));
    } catch (err) {
      set({ error: err.message });
    }
  },

  // Action: Delete a reminder
  deleteReminder: async (id) => {
    try {
      await reminderService.delete(id);
      set((state) => ({
        reminders: state.reminders.filter((r) => r._id !== id),
      }));
    } catch (err) {
      set({ error: err.message });
    }
  },
}));
