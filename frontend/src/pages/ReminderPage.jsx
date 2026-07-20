import { useEffect, useState } from "react";
import StreakCalendar from "../calendar/StreakCalendar";
import Footer from "../common/Footer/Footer";
import Header from "../common/Header/Header";
import ReminderList from "../reminder/ReminderList";
import { useReminderStore } from "../store/useReminderStore";
import AddButton from "./AddButton";
import { motion } from "motion/react";

function ReminderPage() {
  const { reminders, fetchReminders, isLoading, error } = useReminderStore();
  // Fetch data from database on mount
  useEffect(() => {
    fetchReminders();
  }, [fetchReminders]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.25, ease: "easeInOut" }}
      className="relative flex h-screen flex-col bg-white-100 w-full overflow-hidden"
    >
      <div className="flex h-screen flex-col bg-white-100 w-full overflow-hidden">
        {/* Header */}
        <Header
          leftSlot={<h1 className="text-lg font-bold">daily reminders</h1>}
          righSlot={
            <button>
              <h3 className="text-sm text-gray-500 font-medium ">view all</h3>
            </button>
          }
        />

        <div className="flex-1 overflow-y-scroll pb-24 relative">
          {/* Streak Calendar */}
          <div className="p-3">
            <StreakCalendar activityData={reminders} />
          </div>

          <div className="px-3">
            <ReminderList />
          </div>
        </div>
        {/* Footer */}
        <AddButton />
        <div className="mt-auto">
          <Footer />
        </div>
      </div>
    </motion.div>
  );
}

export default ReminderPage;
