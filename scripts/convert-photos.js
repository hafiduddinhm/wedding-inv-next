// Converts the photos of one couple to WebP and renames them to the names
// the themes expect.
//
//   yarn photos <slug>
//
// Reads public/media/<slug>/. Naming:
//   bride.* / wanita.*  -> bride.webp
//   groom.* / pria.*    -> groom.webp
//   3.jpg               -> 3.webp (replaces an existing 3.webp)
//   anything else       -> next free number, in file name order
//
// Source files are moved to photos-original/<slug>/ (not committed, not
// deployed), so nothing is lost.
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const ROOT = path.join(__dirname, '..');
const MAX_SIZE = 1920;
const QUALITY = 80;
const SUPPORTED = /\.(jpe?g|png|webp|tiff?|avif)$/i;
const ALIASES = {
  bride: 'bride',
  wanita: 'bride',
  groom: 'groom',
  pria: 'groom',
};

const baseName = (file) => path.parse(file).name.toLowerCase();

// True for files that are already in their final form.
const isDone = (file) => /^([1-9]\d*|bride|groom)\.webp$/.test(file);

// Decides the output name of every new file.
function plan(files) {
  const done = files.filter(isDone);
  const sources = files
    .filter((file) => !isDone(file) && SUPPORTED.test(file))
    .sort((a, b) => a.localeCompare(b, 'en', {numeric: true}));

  const taken = new Set(done.map(baseName));
  const targets = new Map();
  const claimed = new Set();
  const unnamed = [];

  for (const file of sources) {
    const name = baseName(file);
    const target = ALIASES[name] || (/^[1-9]\d*$/.test(name) && name);
    if (target && !claimed.has(target)) {
      claimed.add(target);
      targets.set(file, target);
    } else {
      unnamed.push(file);
    }
  }

  let next = 1;
  for (const file of unnamed) {
    while (taken.has(String(next)) || claimed.has(String(next))) {
      next += 1;
    }
    claimed.add(String(next));
    targets.set(file, String(next));
  }
  return targets;
}

// Moves a file into the backup folder without overwriting older backups.
function backUp(file, backupDir) {
  fs.mkdirSync(backupDir, {recursive: true});
  const {name, ext} = path.parse(file);
  let destination = path.join(backupDir, name + ext);
  for (let i = 2; fs.existsSync(destination); i += 1) {
    destination = path.join(backupDir, `${name}-${i}${ext}`);
  }
  fs.renameSync(file, destination);
}

async function main() {
  const slug = process.argv[2];
  if (!slug || !/^[a-zA-Z0-9_-]+$/.test(slug)) {
    throw new Error('Usage: yarn photos <slug>');
  }

  const dir = path.join(ROOT, 'public', 'media', slug);
  const backupDir = path.join(ROOT, 'photos-original', slug);
  if (!fs.existsSync(dir)) {
    throw new Error(`Folder not found: ${dir}`);
  }

  const files = fs.readdirSync(dir);
  const unsupported = files.filter((file) =>
    /\.(heic|heif)$/i.test(file),
  );
  const targets = plan(files);

  for (const [file, target] of targets) {
    const source = path.join(dir, file);
    const output = path.join(dir, `${target}.webp`);

    // Convert in memory first: a broken source must not cost a photo.
    // eslint-disable-next-line no-await-in-loop
    const buffer = await sharp(fs.readFileSync(source))
      .rotate() // apply the camera orientation
      .resize({
        width: MAX_SIZE,
        height: MAX_SIZE,
        fit: 'inside',
        withoutEnlargement: true,
      })
      .webp({quality: QUALITY})
      .toBuffer();

    backUp(source, backupDir);
    if (fs.existsSync(output) && !targets.has(`${target}.webp`)) {
      backUp(output, backupDir);
    }
    fs.writeFileSync(output, buffer);
    console.log(
      `${file} -> ${target}.webp (${Math.round(buffer.length / 1024)} KB)`,
    );
  }

  console.log(
    targets.size
      ? `Done: ${targets.size} photo(s). Originals are in photos-original/${slug}/`
      : 'Nothing to convert.',
  );
  if (unsupported.length) {
    console.log(
      `Skipped (HEIC is not supported, export as JPG): ${unsupported.join(', ')}`,
    );
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
