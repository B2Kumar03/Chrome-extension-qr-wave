import { access, mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { PNG } from 'pngjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = join(root, 'public', 'icons')
const sourceIcon = join(outDir, 'icona.png')

function resizePng(input, size) {
  const output = new PNG({ width: size, height: size })
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const srcX = Math.min(
        input.width - 1,
        Math.floor((x + 0.5) * (input.width / size) - 0.5)
      )
      const srcY = Math.min(
        input.height - 1,
        Math.floor((y + 0.5) * (input.height / size) - 0.5)
      )
      const srcIdx = (input.width * srcY + srcX) << 2
      const dstIdx = (size * y + x) << 2
      output.data[dstIdx] = input.data[srcIdx]
      output.data[dstIdx + 1] = input.data[srcIdx + 1]
      output.data[dstIdx + 2] = input.data[srcIdx + 2]
      output.data[dstIdx + 3] = input.data[srcIdx + 3]
    }
  }
  return PNG.sync.write(output)
}

function drawFallbackIcon(size) {
  const png = new PNG({ width: size, height: size })
  const r = 37
  const g = 99
  const b = 235
  const radius = size * 0.22

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (size * y + x) << 2
      const inRound =
        x >= radius &&
        x < size - radius &&
        y >= radius &&
        y < size - radius
      const corner =
        (x < radius && y < radius && (x - radius) ** 2 + (y - radius) ** 2 <= radius ** 2) ||
        (x >= size - radius && y < radius && (x - (size - radius)) ** 2 + (y - radius) ** 2 <= radius ** 2) ||
        (x < radius && y >= size - radius && (x - radius) ** 2 + (y - (size - radius)) ** 2 <= radius ** 2) ||
        (x >= size - radius && y >= size - radius &&
          (x - (size - radius)) ** 2 + (y - (size - radius)) ** 2 <= radius ** 2)

      if (inRound || corner) {
        png.data[idx] = r
        png.data[idx + 1] = g
        png.data[idx + 2] = b
        png.data[idx + 3] = 255
      } else {
        png.data[idx + 3] = 0
      }
    }
  }

  return PNG.sync.write(png)
}

await mkdir(outDir, { recursive: true })

let source = null
try {
  await access(sourceIcon)
  source = PNG.sync.read(await readFile(sourceIcon))
} catch {
  console.warn('public/icons/icona.png not found — using fallback icons')
}

for (const size of [16, 48, 128]) {
  const buf = source ? resizePng(source, size) : drawFallbackIcon(size)
  await writeFile(join(outDir, `icon${size}.png`), buf)
}

console.log(
  source
    ? 'Chrome icons generated from public/icons/icona.png'
    : 'Extension icons written (fallback)'
)
