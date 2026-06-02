const fs = require('fs');
const path = require('path');

const HTML_TEMPLATE_PATH = path.join(__dirname, 'src', 'index.html');
const CSS_PATH = path.join(__dirname, 'src', 'style.css');
const JS_PATH = path.join(__dirname, 'src', 'script.js');
const OUTPUT_PATH = path.join(__dirname, 'index.html');

async function buildWebsite() {
    try {
        let htmlContent = await fs.promises.readFile(HTML_TEMPLATE_PATH, 'utf8');
        const cssContent = await fs.promises.readFile(CSS_PATH, 'utf8');
        const jsContent = await fs.promises.readFile(JS_PATH, 'utf8');

        // Inject CSS
        htmlContent = htmlContent.replace('<style id="inlined-css"></style>', `<style id="inlined-css">
${cssContent}
</style>`);

        // Inject JavaScript
        htmlContent = htmlContent.replace('<script id="inlined-js"></script>', `<script id="inlined-js">
${jsContent}
</script>`);

        await fs.promises.writeFile(OUTPUT_PATH, htmlContent, 'utf8');
        console.log(`Successfully built website to ${OUTPUT_PATH}`);
    } catch (error) {
        console.error('Error building website:', error);
    }
}

buildWebsite();
