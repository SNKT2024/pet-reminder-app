import { Navigate, Route, Routes } from "react-router";
import "./App.css";
import ReminderPage from "./pages/ReminderPage";
import AddReminderPage from "./pages/AddReminderPage";
import { AnimatePresence } from "motion/react";

function App() {
  return (
    <AnimatePresence mode="wait">
      <div className="min-h-screen w-full bg-neutral-900 flex justify-center items-center">
        <Routes>
          <Route path="/reminders" element={<ReminderPage />} />
          <Route path="/add-reminder" element={<AddReminderPage />} />
          <Route path="/" element={<Navigate to="/reminders" replace />} />
          <Route path="*" element={<Navigate to="/reminders" replace />} />
        </Routes>
      </div>
    </AnimatePresence>
  );
}

export default App;
