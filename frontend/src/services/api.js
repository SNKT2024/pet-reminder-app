// Axios calls
import axios from "axios";

// Create an isolated axios instance
const API = axios.create({
  baseURL: `${import.meta.env.VITE_BACKEND_URL}/api`,
  headers: {
    "Content-Type": "application/json",
  },
});

export const reminderService = {
  // GET: Fetch all reminders
  getAll: async () => {
    const response = await API.get("/reminders");

    return response.data;
  },

  // POST: Create a new reminder
  create: async (reminderData) => {
    const response = await API.post("/reminders", reminderData);
    return response.data;
  },

  // PUT: Update an existing reminder (used for both edits and status toggles)
  update: async (id, updatedFields) => {
    const response = await API.put(`/reminders/${id}`, updatedFields);
    return response.data;
  },

  // DELETE: Remove a reminder
  delete: async (id) => {
    const response = await API.delete(`reminders/${id}`);
    return response.data;
  },
};
