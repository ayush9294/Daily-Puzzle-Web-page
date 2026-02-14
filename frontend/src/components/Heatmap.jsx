import dayjs from "dayjs"
import isLeapYear from "dayjs/plugin/isLeapYear"
import { motion } from "framer-motion"

dayjs.extend(isLeapYear)

export default function Heatmap({ activity = [] }) {
  const today = dayjs()
  const totalDays = 365

const days = Array.from({ length: totalDays }, (_, i) =>
  today.subtract(totalDays - 1 - i, "day")
)


  const activityMap = {}
  activity.forEach(item => {
    activityMap[item.date] = item
  })

  function getColor(entry) {
    if (!entry) return "#ebedf0"

    if (entry.difficulty === "hard") return "#14532d"
    if (entry.difficulty === "medium") return "#16a34a"
    return "#86efac"
  }

  const weeks = []
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7))
  }

  return (
    <div>
      <h3>📊 Activity Heatmap</h3>

      <div className="heatmap-wrapper">
  <div className="heatmap-grid" style={{ display: "flex", gap: 4 }}>

        {weeks.map((week, weekIndex) => (
          <div
            key={weekIndex}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 4
            }}
          >
            {week.map(day => {
              const formatted = day.format("YYYY-MM-DD")
              const entry = activityMap[formatted]
              const isToday =
                formatted === today.format("YYYY-MM-DD")

              return (
                <motion.div
                  key={formatted}
                  title={formatted}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3 }}
                  style={{
                    width: 14,
                    height: 14,
                    backgroundColor: getColor(entry),
                    borderRadius: 2,
                    border: isToday
                      ? "2px solid white"
                      : "none"
                  }}
                />
              )
            })}
          </div>
        ))}
      </div>

      <div className="legend">
        <span>Less</span>
        <div style={{ width: 12, height: 12, background: "#ebedf0", borderRadius: 2 }} />
        <div style={{ width: 12, height: 12, background: "#86efac", borderRadius: 2 }} />
        <div style={{ width: 12, height: 12, background: "#16a34a", borderRadius: 2 }} />
        <div style={{ width: 12, height: 12, background: "#14532d", borderRadius: 2 }} />
        <span>More</span>
      </div>
      </div>
</div>

  )
}
