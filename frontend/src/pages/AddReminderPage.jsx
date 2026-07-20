import { ArrowLeft } from "lucide-react";
import Header from "../common/Header/Header";
import { useReminderStore } from "../store/useReminderStore";
import { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router";
import PetCategorySelectors from "./form/PetCategorySelectors";
import ReminderInfoCard from "./form/ReminderInfoCard";
import ReminderSettingsAccordion from "./form/ReminderSettingsAccordian";
import { motion } from "framer-motion";

function AddReminderPage() {
  const { reminders, addReminder, fetchReminders } = useReminderStore();
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    pet: "",
    category: "General",
    title: "",
    notes: "",
    startDate: new Date().toISOString().split("T")[0],
    time: "12:00",
    frequency: "Everyday",
  });
  const navigate = useNavigate();

  useEffect(() => {
    fetchReminders();
  }, [fetchReminders]);

  const existingPets = useMemo(() => {
    const pets = reminders.map((r) => r.pet).filter(Boolean);
    return [...new Set(pets)];
  }, [reminders]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.pet) newErrors.pet = "Please select a pet";
    if (!formData.title.trim()) newErrors.title = "Reminder title is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      setIsSubmitting(true);
      await addReminder(formData);
      navigate("/reminders");
    } catch (err) {
      console.error("Failed to add reminder:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ y: "100%", opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: "100%", opacity: 0 }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      className="flex min-h-screen flex-col bg-white-100 w-full overflow-hidden fixed inset-0 z-50"
    >
      <div className="flex min-h-screen flex-col bg-white-100 w-full overflow-hidden">
        {/* Header outside/above or inside - form attribute explicitly targets form */}
        <Header
          leftSlot={
            <button type="button" onClick={() => navigate("/reminders")}>
              <ArrowLeft size={15} />
            </button>
          }
          centerSlot={<h1 className="text-md font-bold">Add Reminder</h1>}
          righSlot={
            <button
              type="submit"
              form="add-reminder-form"
              disabled={isSubmitting}
              className="disabled:opacity-50"
            >
              <h3 className="text-sm text-green-100 font-medium">
                {isSubmitting ? "Saving..." : "Save"}
              </h3>
            </button>
          }
        />

        <form
          id="add-reminder-form"
          onSubmit={handleSubmit}
          className="flex-1 overflow-y-auto"
        >
          <div className="p-4 space-y-4 pb-24">
            <PetCategorySelectors
              formData={formData}
              setFormData={setFormData}
              existingPets={existingPets}
              error={errors.pet}
              onChange={handleChange}
            />
            <ReminderInfoCard
              formData={formData}
              error={errors.title}
              onChange={handleChange}
            />
            <ReminderSettingsAccordion
              formData={formData}
              onChange={handleChange}
            />
          </div>
        </form>
      </div>
    </motion.div>
  );
}

export default AddReminderPage;
