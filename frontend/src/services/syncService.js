import { getAllActivity, saveActivity } from "../db/database"

export async function syncData() {
  try {
    const activity = await getAllActivity()
    const unsynced = activity.filter(a => !a.synced)

    if (unsynced.length === 0) {
      console.log("No data to sync")
      return
    }

    const response = await fetch("https://daily-puzzle-web-page.onrender.com/sync/daily-scores", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ entries: unsynced })
    })

    if (response.ok) {
      for (let entry of unsynced) {
        entry.synced = true
        await saveActivity(entry)
      }

      console.log("✅ Sync successful")
    }
  } catch (error) {
    console.log("⚠ Offline. Sync postponed.")
  }
}
