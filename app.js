import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import sharp from 'sharp';

// -------------------------------------------------------------
// CONFIGURATION
// Paste your Windows folder path here. Use double backslashes (\\)
// -------------------------------------------------------------
const DIR = "C:\\Users\\Stefan\\Downloads";
const resolution = 512; // Desired output resolution (512x512)
const quality = 80; // WebP quality (0-100)
const convertToWebP = true; // Set to false to skip WebP conversion and just get cleaned PNGs
const deleteAfterConversion = false; // Set to true to delete original PNGs after successful conversion

async function processImages() {
    try {
        if (!fs.existsSync(DIR)) {
            console.error(`❌ The directory folder does not exist: "${DIR}"`);
            return;
        }

        const files = fs.readdirSync(DIR);
        const pngFiles = files.filter(file => path.extname(file).toLowerCase() === '.png');

        if (pngFiles.length === 0) {
            console.log(`No PNG images found in directory: "${DIR}"`);
            return;
        }

        console.log(`Found ${pngFiles.length} PNG file(s) in target folder. Starting processing...\n`);

        for (const file of pngFiles) {
            // Ignore temporary clean assets if they somehow got left behind
            if (file.endsWith('_clean_temp.png')) continue;

            const inputPath = path.join(DIR, file);
            const baseName = path.basename(file, '.png');

            const tempCleanPngPath = path.join(DIR, `${baseName}_clean_temp.png`);
            const finalWebpPath = path.join(DIR, `${baseName}.webp`);

            console.log(`Processing: "${file}"`);

            // 1. Remove Gemini Watermark
            try {
                console.log(` -> Removing Gemini watermark...`);

                execFileSync('npx', [
                    'gwr',
                    'remove',
                    inputPath,
                    '--output',
                    tempCleanPngPath
                ], {
                    shell: true,
                    stdio: 'ignore'
                });

            } catch (cliError) {
                console.error(` ❌ Error removing watermark from ${file}. Make sure it is a valid Gemini output image.`);
                if (fs.existsSync(tempCleanPngPath)) fs.unlinkSync(tempCleanPngPath);
                continue;
            }

            // 2. Resize to 512x512 AND convert to WebP format using 'sharp'
            if (convertToWebP) {
                let conversionSuccess = false;
                try {
                    console.log(` -> Resizing to 512x512 & converting to WebP...`);

                    await sharp(tempCleanPngPath)
                        .resize(resolution, resolution, {
                            fit: 'fill' // Stretching option. Use 'contain' or 'cover' if you want to preserve aspect ratios instead
                        })
                        .webp({ quality: quality })
                        .toFile(finalWebpPath);

                    console.log(` ✅ Successfully created 512x512 "${baseName}.webp"`);
                    conversionSuccess = true;
                } catch (sharpError) {
                    console.error(` ❌ Error processing ${file} with sharp:`, sharpError.message);
                } finally {
                    if (fs.existsSync(tempCleanPngPath)) {
                        fs.unlinkSync(tempCleanPngPath);
                    }
                }
            }

            // 3. DELETE original PNG file if the entire pipeline succeeded completely
            if (deleteAfterConversion && conversionSuccess) {
                try {
                    fs.unlinkSync(inputPath);
                    console.log(` 🗑️  Deleted original file: "${file}"`);
                } catch (deleteError) {
                    console.error(` ⚠️  Could not delete original file "${file}":`, deleteError.message);
                }
            }

            console.log('--------------------------------------------------');
        }

        console.log('🎉 All operations completed!');

    } catch (err) {
        console.error('An unexpected error occurred during batch execution:', err);
    }
}

processImages();