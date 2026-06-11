const fs = require('fs');
const path = require('path');

const htmlFilePath = path.join(__dirname, 'index.html');
const cssFilePath = path.join(__dirname, 'style.css');
const jsFilePath = path.join(__dirname, 'script.js');
const outputDir = path.join(__dirname, 'dist');
const outputFilePath = path.join(outputDir, 'index.html');

// Ensure output directory exists
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
}

// Read files
const htmlContent = fs.readFileSync(htmlFilePath, 'utf8');
const cssContent = fs.readFileSync(cssFilePath, 'utf8');
const jsContent = fs.readFileSync(jsFilePath, 'utf8');

// Inline CSS and JS
let bundledHtml = htmlContent.replace('<!-- INLINE_CSS -->', `<style>
${cssContent}
</style>`);
bundledHtml = bundledHtml.replace('<!-- INLINE_JAVASCRIPT -->', `<script>
${jsContent}
</script>`);

// Write the bundled HTML to the output file
fs.writeFileSync(outputFilePath, bundledHtml, 'utf8');

console.log(`Successfully bundled into a single file: ${outputFilePath}`);