export const getTimeSlot = (timeString) => {
  if (!timeString) return "Night";
  const hour = parseInt(timeString.split(":")[0], 10);
  if (hour >= 5 && hour < 12) return "Morning";
  if (hour >= 12 && hour < 17) return "Afternoon";
  if (hour >= 17 && hour < 21) return "Evening";
  return "Night";
};
