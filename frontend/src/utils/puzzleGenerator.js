import dayjs from "dayjs"
import { generateSeed, seedToNumber } from "./seed"

function getDifficulty(seedNumber) {
  const level = seedNumber % 3
  if (level === 0) return "easy"
  if (level === 1) return "medium"
  return "hard"
}

export function generateDailyPuzzle() {
  const today = dayjs().format("YYYY-MM-DD")

  const seed = generateSeed(today)
  const numberSeed = seedToNumber(seed)

  const difficulty = getDifficulty(numberSeed)

  let question = ""
  let answer = 0

  if (difficulty === "easy") {
    const a = (numberSeed % 30) + 5
    const b = (numberSeed % 20) + 3
    question = `What is ${a} + ${b}?`
    answer = a + b
  }

  if (difficulty === "medium") {
    const a = (numberSeed % 20) + 5
    const b = (numberSeed % 10) + 2
    question = `What is ${a} × ${b}?`
    answer = a * b
  }

  if (difficulty === "hard") {
    const a = (numberSeed % 15) + 5
    const b = (numberSeed % 10) + 3
    question = `What is (${a} × ${b}) + ${a}?`
    answer = (a * b) + a
  }

  return {
    date: today,
    question,
    answer,
    difficulty
  }
}
