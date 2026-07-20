const mongoose = require("mongoose");

const reminderSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    pet: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ["General", "Lifestyle", "Health"],
      required: true,
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
    },
    time: {
      type: String,
      required: true,
    },
    frequency: {
      type: String,
      enum: ["Everyday", "Weekly", "Monthly", "Once"],
      required: true,
    },
    notes: {
      type: String,
    },
    status: {
      type: String,
      enum: ["Pending", "Completed"],
      default: "Pending",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Reminder", reminderSchema);
