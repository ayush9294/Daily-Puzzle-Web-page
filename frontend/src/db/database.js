import { openDB } from "idb"

export const dbPromise = openDB("puzzleDB", 1, {
  upgrade(db) {
    if (!db.objectStoreNames.contains("dailyActivity")) {
      db.createObjectStore("dailyActivity", { keyPath: "date" })
    }
  }
})

// Save or update daily record
export async function saveActivity(entry) {
  const db = await dbPromise
  await db.put("dailyActivity", entry)
}

// Get all activity
export async function getAllActivity() {
  const db = await dbPromise
  return await db.getAll("dailyActivity")
}

// Get activity by date
export async function getActivityByDate(date) {
  const db = await dbPromise
  return await db.get("dailyActivity", date)
}
