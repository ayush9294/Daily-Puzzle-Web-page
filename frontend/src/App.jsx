import { syncData } from "./services/syncService"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Puzzle from "./components/Puzzle"
import Heatmap from "./components/Heatmap"
import { getAllActivity } from "./db/database"
import { calculateStreak } from "./hooks/useStreak"

function App() {
  const [activity, setActivity] = useState([])
  const [streak, setStreak] = useState(0)

  async function loadData() {
    const data = await getAllActivity()
    setActivity(data)
    setStreak(calculateStreak(data))
  }
useEffect(() => {
  loadData()
  syncData()

  function handleOnline() {
    console.log("🌐 Internet reconnected. Syncing...")
    syncData()
  }

  window.addEventListener("online", handleOnline)

  return () => {
    window.removeEventListener("online", handleOnline)
  }
}, [])

  return (
    <div className="app-container">
      <div className="title">🔥 Daily Puzzle</div>

      <motion.div
        className="streak"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        🔥 Streak: {streak}
      </motion.div>

      <motion.div
        className="card"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Puzzle onComplete={loadData} />
      </motion.div>

      <motion.div
        className="card heatmap-container"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <Heatmap activity={activity} />
      </motion.div>
    </div>
  )
}

export default App
