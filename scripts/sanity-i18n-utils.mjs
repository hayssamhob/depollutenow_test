import fs from 'node:fs'
import path from 'node:path'

export function walkDir(dir) {
  const out = []
  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    const p = path.join(dir, entry.name)
    if (entry.isDirectory()) out.push(...walkDir(p))
    else out.push(p)
  }
  return out
}

export function ensureDir(p) {
  fs.mkdirSync(p, {recursive: true})
}

export function readJSON(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'))
}

export function writeJSON(filePath, data) {
  ensureDir(path.dirname(filePath))
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf8')
}

export function flatten(obj, prefix = '') {
  const res = {}
  if (Array.isArray(obj)) {
    obj.forEach((val, idx) => {
      const newKey = prefix ? `${prefix}.${idx}` : String(idx)
      if (val && typeof val === 'object') Object.assign(res, flatten(val, newKey))
      else res[newKey] = val
    })
    return res
  }
  for (const [k, v] of Object.entries(obj || {})) {
    const newKey = prefix ? `${prefix}.${k}` : k
    if (v && typeof v === 'object') {
      Object.assign(res, flatten(v, newKey))
    } else {
      res[newKey] = v
    }
  }
  return res
}

export function unflatten(flat) {
  const res = {}
  for (const [key, value] of Object.entries(flat || {})) {
    const parts = key.split('.')
    let cur = res
    parts.forEach((part, idx) => {
      const isLast = idx === parts.length - 1
      const nextPart = parts[idx + 1]
      const shouldBeArray = !isLast && /^\d+$/.test(nextPart || '')

      if (isLast) {
        if (/^\d+$/.test(part)) {
          // Ensure array at current level
          if (!Array.isArray(cur)) cur = Object.assign([], cur)
          cur[Number(part)] = value
        } else {
          cur[part] = value
        }
      } else {
        if (/^\d+$/.test(part)) {
          // Current segment is array index
          if (!Array.isArray(cur)) {
            // Convert object to array if needed
            const arr = []
            Object.assign(arr, cur)
            if (typeof cur === 'object') {
              for (const k of Object.keys(cur)) delete cur[k]
            }
            cur = arr
          }
          cur[Number(part)] = cur[Number(part)] || (shouldBeArray ? [] : {})
          cur = cur[Number(part)]
        } else {
          cur[part] = cur[part] || (shouldBeArray ? [] : {})
          cur = cur[part]
        }
      }
    })
  }
  return res
}

export function slugKey(key) {
  // Keep dots but remove spaces; limit to sane chars
  return key.replace(/\s+/g, '_')
}
