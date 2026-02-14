import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { generateDailyPuzzle } from "../utils/puzzleGenerator"
import { saveActivity, getActivityByDate } from "../db/database"

export default function Puzzle({ onComplete }) {
  const [puzzle, setPuzzle] = useState(null)
  const [input, setInput] = useState("")
  const [startTime, setStartTime] = useState(null)
  const [message, setMessage] = useState("")
  const [completed, setCompleted] = useState(false)

  useEffect(() => {
    const dailyPuzzle = generateDailyPuzzle()
    setPuzzle(dailyPuzzle)
    checkIfAlreadySolved(dailyPuzzle.date)
  }, [])

  async function checkIfAlreadySolved(date) {
    const existing = await getActivityByDate(date)

    if (existing && existing.solved) {
      setCompleted(true)
      setMessage("✅ Already completed today’s puzzle.")
    } else {
      setStartTime(Date.now())
    }
  }

  function calculateScore(time, difficulty) {
    let base = 300

    if (difficulty === "medium") base = 500
    if (difficulty === "hard") base = 700

    const timePenalty = Math.min(time * 2, base)
    return Math.max(50, base - timePenalty)
  }

  async function handleSubmit() {
    if (!puzzle || completed) return

    if (parseInt(input) === puzzle.answer) {
      const timeTaken = Math.floor((Date.now() - startTime) / 1000)

      const entry = {
        date: puzzle.date,
        solved: true,
        score: calculateScore(timeTaken, puzzle.difficulty),
        timeTaken,
        difficulty: puzzle.difficulty,
        synced: false
      }

      await saveActivity(entry)

      setMessage("✅ Correct! Puzzle Completed.")
      setCompleted(true)
      onComplete()
    } else {
      setMessage("❌ Wrong Answer. Try Again.")
    }
  }

  if (!puzzle) return <div>Loading...</div>

  return (
    <div>
      <h2 style={{ marginBottom: 20 }}>
        {puzzle.question}
        <span style={{ fontSize: 14, marginLeft: 10, opacity: 0.7 }}>
          ({puzzle.difficulty.toUpperCase()})
        </span>
      </h2>

      <input
        type="number"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter answer"
        disabled={completed}
      />

      <button onClick={handleSubmit} disabled={completed}>
        {completed ? "Completed" : "Submit"}
      </button>

      {message && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          style={{ marginTop: 15 }}
        >
          {message}
        </motion.p>
      )}
    </div>
  )
}
