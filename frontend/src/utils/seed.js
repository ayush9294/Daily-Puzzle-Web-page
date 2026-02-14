import SHA256 from "crypto-js/sha256"

const SECRET_KEY = "bluestock_secret_key"

export function generateSeed(date) {
  return SHA256(date + SECRET_KEY).toString()
}

export function seedToNumber(seed) {
  return parseInt(seed.substring(0, 8), 16)
}
