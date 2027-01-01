export const growth = Math.pow(Math.PI / Math.E, 1.618) * Math.E * 0.75
export function xpRange(level, multiplier = global.multiplier || 1) {
  if (level < 0) throw new TypeError('level cannot be negative value')
  level = Math.floor(level)
  let min = level === 0 ? 0 : Math.round(Math.pow(level, growth) * multiplier) + 1
  let max = Math.round(Math.pow(++level, growth) * multiplier)
  return {
    min,
    max,
    xp: max - min,
  }
}
export function findLevel(xp, multiplier = global.multiplier || 1) {
  if (xp === Infinity) return Infinity
  if (!Number.isFinite(Number(xp)) || !Number.isFinite(multiplier) || multiplier <= 0) return NaN
  if (xp < 0) return -1
  let low = 0
  let high = 1
  while (xpRange(high, multiplier).min <= xp) {
    if (high >= Number.MAX_SAFE_INTEGER / 2) return NaN
    low = high
    high *= 2
  }
  while (high - low > 1) {
    const mid = low + Math.floor((high - low) / 2)
    if (xpRange(mid, multiplier).min <= xp) low = mid
    else high = mid
  }
  return low
}
export function canLevelUp(level, xp, multiplier = global.multiplier || 1) {
  if (level < 0) return false
  if (xp === Infinity) return true
  if (isNaN(xp)) return false
  if (xp <= 0) return false
  return level < findLevel(xp, multiplier)
}
