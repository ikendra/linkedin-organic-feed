const sharp = require('sharp');
const fs = require('fs');

async function generateIcons() {
  const svg = fs.readFileSync('icon-template.svg');

  // Generate 128x128
  await sharp(svg)
    .resize(128, 128)
    .png()
    .toFile('public/icons/icon128.png');

  // Generate 48x48
  await sharp(svg)
    .resize(48, 48)
    .png()
    .toFile('public/icons/icon48.png');

  // Generate 16x16
  await sharp(svg)
    .resize(16, 16)
    .png()
    .toFile('public/icons/icon16.png');

  console.log('Icons generated successfully with transparency!');
}

generateIcons().catch(err => {
  console.error('Error generating icons:', err);
  process.exit(1);
});
