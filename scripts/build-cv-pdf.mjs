// Prints the CV page to public/cv.pdf using the locally installed Chrome.
// Run with `npm run cv:pdf` after changing src/data/profile.ts.
import { chromium } from 'playwright-core'
import { createServer } from 'vite'

const server = await createServer({ server: { port: 0 }, logLevel: 'error' })
await server.listen()
const origin = server.resolvedUrls.local[0]

const browser = await chromium.launch({ channel: 'chrome' })
try {
  const page = await browser.newPage()
  await page.goto(new URL('cv.html', origin).href, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.pdf({ path: 'public/cv.pdf', format: 'A4', printBackground: true, preferCSSPageSize: true })
  console.log('Wrote public/cv.pdf')
} finally {
  await browser.close()
  await server.close()
}
