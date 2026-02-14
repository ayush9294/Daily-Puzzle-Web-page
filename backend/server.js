const express = require("express")
const cors = require("cors")

const app = express()
app.use(cors())
app.use(express.json())

// In-memory storage (for demo)
let database = []

app.post("/sync/daily-scores", (req, res) => {
  const { entries } = req.body

  if (!entries || !Array.isArray(entries)) {
    return res.status(400).json({ message: "Invalid data" })
  }

  entries.forEach(entry => {
    if (!database.find(d => d.date === entry.date)) {
      database.push(entry)
    }
  })

  console.log("Synced entries:", entries)

  res.json({ success: true })
})

app.get("/data", (req, res) => {
  res.json(database)
})

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000")
})
