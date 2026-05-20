const fs = require('fs');
const path = require('path');

// 1. Read index.html and find all element IDs
const htmlContent = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const idRegex = /id=["']([^"']+)["']/g;
const htmlIds = new Set();
let match;
while ((match = idRegex.exec(htmlContent)) !== null) {
  htmlIds.add(match[1]);
}

console.log(`Parsed ${htmlIds.size} unique IDs from index.html.`);

// 2. Read app.js and find all document.getElementById calls
const appJsContent = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
const getElementRegex = /document\.getElementById\(\s*["']([^"']+)["']\s*\)/g;
const appJsIds = new Set();
while ((match = getElementRegex.exec(appJsContent)) !== null) {
  appJsIds.add(match[1]);
}

console.log(`Parsed ${appJsIds.size} unique IDs requested by getElementById in app.js.`);

// 3. Find requested IDs that are missing in HTML
let missingCount = 0;
for (const jsId of appJsIds) {
  if (!htmlIds.has(jsId)) {
    console.error(`ERROR: ID "${jsId}" is requested in app.js but does not exist in index.html!`);
    missingCount++;
  }
}

if (missingCount === 0) {
  console.log('SUCCESS: All getElementById targets exist in index.html!');
} else {
  console.error(`FAILED: Found ${missingCount} missing IDs in index.html.`);
}
