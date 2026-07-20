const Reminder = require("../models/Reminder");

const getReminders = async (req, res) => {
  try {
    const reminders = await Reminder.find({}).sort({ startDate: 1 });
    res.status(200).json(reminders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const addReminder = async (req, res) => {
  try {
    const newReminder = await Reminder.create(req.body);
    res.status(201).json(newReminder);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const updateReminder = async (req, res) => {
  try {
    const updatedReminder = await Reminder.findByIdAndUpdate(
      req.params.id,
      req.body,
      {  runValidators: true },
    );
    if (!updatedReminder) {
      return res.status(404).json({ error: "Reminder not found" });
    }
    res.status(200).json(updatedReminder);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const deleteReminder = async (req, res) => {
  try {
    const deletedReminder = await Reminder.findByIdAndDelete(req.params.id);
    if (!deletedReminder) {
      return res.status(404).json({ error: "Reminder not found" });
    }
    res.status(200).json({ message: "Reminder deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getReminders,
  addReminder,
  updateReminder,
  deleteReminder,
};
