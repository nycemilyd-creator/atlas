// scripts/download-geojson.js
import fs from 'fs';
import path from 'path';
import fetch from 'node-fetch';

const countries = [
  'Uzbekistan',
  'France',
  'Japan',
  'Morocco',
  'Brazil',
  'Germany',
  'Canada',
  'Australia',
  'India',
  'Italy'
];

const baseUrl = 'https://geojson-maps.ash.ms/countries';

async function downloadGeoJSON(country) {
  const fileName = country.toLowerCase().replace(/ /g, '-') + '.json';
  const url = `${baseUrl}/${fileName}`;
  const outputDir = path.resolve('data', 'geojson');
  const outputPath = path.join(outputDir, fileName);

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Failed to fetch ${url} - status ${res.status}`);

    const json = await res.json();

    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    fs.writeFileSync(outputPath, JSON.stringify(json, null, 2));
    console.log(`✅ Saved ${fileName}`);
  } catch (err) {
    console.error(`❌ Error for ${country}: ${err.message}`);
  }
}

async function run() {
  for (const country of countries) {
    await downloadGeoJSON(country);
  }
}

run();
