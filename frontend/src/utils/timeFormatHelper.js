export const formatTo12Hour = (timeStr) => {
  if (!timeStr) return "";

  const [hoursRaw, minutes] = timeStr.split(":");
  let hours = parseInt(hoursRaw, 10);

  const ampm = hours >= 12 ? "pm" : "am";

  // Convert 24h to 12h scale
  hours = hours % 12;
  hours = hours ? hours : 12; // The hour '0' should be '12'

  // Pad the hour with a leading zero if it's a single digit (e.g., "02:30 PM")
  const paddedHours = String(hours).padStart(2, "0");

  return `${paddedHours}:${minutes}${ampm}`;
};
