import dayjs from "dayjs"

export function calculateStreak(activityList) {
  let streak = 0
  let current = dayjs()

  const map = {}
  activityList.forEach(item => {
    map[item.date] = item
  })

  while (map[current.format("YYYY-MM-DD")]?.solved) {
    streak++
    current = current.subtract(1, "day")
  }

  return streak
}
