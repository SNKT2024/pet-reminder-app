import { ChevronDown, Zap } from "lucide-react";

function StreakCalendar({ activityData = [] }) {
  // 1. GENERATE THE CURRENT WEEK (7 DAYS) IN LOCAL TIME
  const today = new Date();

  // Find the current Monday
  const currentDayOfWeek = today.getDay(); // 0 = Sunday, 1 = Monday...
  const distanceToMonday = currentDayOfWeek === 0 ? 6 : currentDayOfWeek - 1;
  const monday = new Date(today);
  monday.setDate(today.getDate() - distanceToMonday);

  // Generate an array of 7 consecutive dates starting from Monday
  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);

    // Format to YYYY-MM-DD safely in local time
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const date = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${date}`;
  });

  const todayStr = today.toISOString().split("T")[0];

  // 2. MAP DATABASE REMINDERS TO A LOOKUP DICTIONARY BY DATE
  const aggregatedDaysMap = {};
  activityData.forEach((reminder) => {
    const rawDate = reminder.startDate || reminder.date;
    if (!rawDate) return;

    const dateStr = rawDate.split("T")[0];
    const isReminderDone = reminder.status?.toUpperCase() === "COMPLETED";

    if (!aggregatedDaysMap[dateStr]) {
      aggregatedDaysMap[dateStr] = { totalCount: 0, completedCount: 0 };
    }

    aggregatedDaysMap[dateStr].totalCount += 1;
    if (isReminderDone) {
      aggregatedDaysMap[dateStr].completedCount += 1;
    }
  });

  // 3. SET DISPLAY MONTH HEADING BASED ON THE FIRST DAY OF THIS WEEK
  const displayMonth = new Date(weekDays[0] + "T00:00:00")
    .toLocaleDateString("en-US", { month: "long", year: "numeric" })
    .toLowerCase();

  return (
    <>
      <div className="flex flex-row mb-2 items-center gap-1 ms-2">
        <Zap size={15} fill="grey" color="#3E3D45" strokeWidth={2} />{" "}
        <h4 className="text-sm font-medium text-gray-500 ">
          your streaks
        </h4>{" "}
      </div>

      <div className="w-full rounded-2xl bg-green-100 p-2 text-slate-900 shadow">
        <h4 className="mb-6 text-center text-sm font-medium">{displayMonth}</h4>
        <div className="relative flex items-center justify-between gap-1 px-1">
          {/* Map over the structured 7-day week array instead of raw data entries */}
          {weekDays.map((dateStr, index) => {
            const dayData = aggregatedDaysMap[dateStr];

            // A day is only complete if reminders exist for it AND all of them are completed
            const isCompleted =
              dayData &&
              dayData.totalCount > 0 &&
              dayData.completedCount === dayData.totalCount;
            const isToday = dateStr === todayStr;

            // Check if the next consecutive day in the actual calendar week is also completed
            const nextDateStr = weekDays[index + 1];
            const nextDayData = nextDateStr
              ? aggregatedDaysMap[nextDateStr]
              : null;
            const nextDayCompleted =
              nextDayData &&
              nextDayData.totalCount > 0 &&
              nextDayData.completedCount === nextDayData.totalCount;

            const connectsNext = isCompleted && nextDayCompleted;

            const localDateObj = new Date(dateStr + "T00:00:00");
            const dayLable = localDateObj
              .toLocaleDateString("en-US", { weekday: "short" })
              .slice(0, 2);

            const dayNumber = localDateObj.getDate();

            return (
              <div
                className="relative z-10 flex flex-col items-center flex-1"
                key={dateStr}
              >
                <span className="text-xs font-bold text-emrald-100 mb-3 opacity-90">
                  {dayLable}
                </span>

                <div
                  className={`z-10 relative w-7 flex h-7 items-center justify-center rounded-2xl p-2 text-sm font-bold transition-all duration-200 ${
                    isCompleted
                      ? "bg-lime-100 text-black scale-105 shadow-xs"
                      : "bg-white-100/50 text-white line-through scale-100 font-medium"
                  } ${isToday && !isCompleted ? "text-white h-10 md:h-20" : ""} md:w-12 md:h-12 md:rounded-3xl md:text-lg`}
                >
                  {connectsNext && (
                    <div className="absolute left-1/2 top-1/2 -translate-y-1/2 w-[120%] h-1 bg-lime-100 -z-10 md:w-[200%]" />
                  )}
                  {dayNumber}
                  {isToday && (
                    <span
                      className={`absolute top-1.5 h-1 w-1 rounded ${
                        isCompleted
                          ? "bg-emerald-700"
                          : "bg-lime-100 animate-pulse font-bold"
                      }`}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-4 flex justify-center text-lime-100 opacity-100 cursor-pointer transition-opacity">
          <ChevronDown />
        </div>
      </div>
    </>
  );
}

export default StreakCalendar;
