// Takes a screenshot of every project's live site and saves it as
// public/projects/<id>.webp, which is where the project cards look for it.
//
//   yarn screenshots              only projects that have no thumbnail yet
//   yarn screenshots fylo huddle  just these projects, replacing the old image
//   yarn screenshots --all        every project, replacing the old images

import { existsSync } from 'node:fs';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outputFolder = path.join(root, 'public', 'projects');
const projectsFile = pathToFileURL(path.join(root, 'content', 'projects.js'));

const { projects } = await import(projectsFile);
const args = process.argv.slice(2);
const captureAll = args.includes('--all');
const ids = args.filter((arg) => !arg.startsWith('--'));

const unknown = ids.filter((id) => !projects.some((project) => project.id === id));
if (unknown.length) {
  console.error(`No project with this id in content/projects.js: ${unknown.join(', ')}`);
  process.exit(1);
}

const fileFor = (id) => path.join(outputFolder, `${id}.webp`);
const siteName = (url) => new URL(url).hostname.replace(/^www\./, '');

const queue = projects.filter(({ id, liveUrl }) => {
  if (!liveUrl) return false;
  if (ids.length) return ids.includes(id);
  return captureAll || !existsSync(fileFor(id));
});

if (!queue.length) {
  console.log('Nothing to capture. Use --all to retake every screenshot.');
  process.exit(0);
}

await mkdir(outputFolder, { recursive: true });
const browser = await chromium.launch();
const problems = [];

for (const { id, liveUrl } of queue) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  try {
    const response = await page.goto(liveUrl, { waitUntil: 'load', timeout: 45_000 });
    await page.waitForTimeout(3000); // lets fonts, images and intro animations finish

    if (!response?.ok()) throw new Error(`the site answered with status ${response?.status()}`);
    // A different domain can mean that the old one expired and was taken over.
    if (siteName(page.url()) !== siteName(liveUrl)) {
      throw new Error(`it redirects to ${siteName(page.url())}, so check the link`);
    }

    const image = await page.screenshot();
    await sharp(image).resize(1200, 750).webp({ quality: 82 }).toFile(fileFor(id));
    console.log(`Saved    ${id}`);
  } catch (error) {
    problems.push(id);
    console.error(`Skipped  ${id}: ${error.message.split('\n')[0]}`);
  } finally {
    await page.close();
  }
}

await browser.close();
console.log(`\n${queue.length - problems.length} saved, ${problems.length} skipped.`);
if (problems.length) process.exitCode = 1;
