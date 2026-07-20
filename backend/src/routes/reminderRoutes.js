const express = require("express");
const router = express.Router();
const {
  getReminders,
  addReminder,
  updateReminder,
  deleteReminder,
} = require("../controllers/reminderController");

router.get("/", getReminders);
router.post("/", addReminder);
router.put("/:id", updateReminder);
router.delete("/:id", deleteReminder);

module.exports = router;
