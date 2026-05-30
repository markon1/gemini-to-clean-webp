# gemini-to-clean-webp

A Node.js utility to remove Gemini watermarks from PNG images, resize them to a specified resolution, and convert them to WebP format.

## Features

- ✅ **Remove Gemini Watermarks** - Strips watermarks from Google Gemini-generated images
- ✅ **Batch Processing** - Process multiple PNG files at once
- ✅ **Resize Images** - Automatically resize images to your desired resolution (default: 512×512)
- ✅ **WebP Conversion** - Convert cleaned images to efficient WebP format with configurable quality
- ✅ **Optional Cleanup** - Automatically delete original PNG files after successful conversion
- ✅ **Error Handling** - Graceful error handling with informative console messages

## Prerequisites

- **Node.js** (v14 or higher)
- **npm** (comes with Node.js)

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/markon1/gemini-to-clean-webp.git
   cd gemini-to-clean-webp
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Configuration

Open `app.js` and configure the following options at the top of the file:

```javascript
const DIR = "C:\\Users\\YourUsername\\Downloads";    // Your folder containing PNG files
const resolution = 512;                               // Output resolution (e.g., 512x512)
const quality = 80;                                   // WebP quality (0-100, higher = better)
const convertToWebP = true;                           // Convert to WebP (false to keep PNGs)
const deleteAfterConversion = false;                  // Delete original PNGs after conversion
```

### Configuration Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `DIR` | String | `"C:\\Users\\Stefan\\Downloads"` | Absolute path to folder containing PNG images (use double backslashes on Windows) |
| `resolution` | Number | `512` | Output image resolution in pixels (e.g., 512 creates 512×512 images) |
| `quality` | Number | `80` | WebP quality level from 0-100 (higher = better quality, larger file size) |
| `convertToWebP` | Boolean | `true` | Set to `false` to skip WebP conversion and keep cleaned PNGs |
| `deleteAfterConversion` | Boolean | `false` | Set to `true` to automatically delete original PNG files after successful conversion |

## Usage

1. Place your Gemini-generated PNG images in your configured directory
2. Run the script:
   ```bash
   node app.js
   ```
3. Monitor the console for processing status
4. Check your output directory for processed images

### Example Output

```
Found 3 PNG file(s) in target folder. Starting processing...

Processing: "image1.png"
 -> Removing Gemini watermark...
 -> Resizing to 512x512 & converting to WebP...
 ✅ Successfully created 512x512 "image1.webp"
--------------------------------------------------
```

## How It Works

The script processes each PNG image in three steps:

1. **Watermark Removal** - Uses the Gemini Watermark Remover CLI tool to strip watermarks
2. **Resize & Convert** - Uses Sharp to resize images to the specified resolution and convert to WebP format
3. **Cleanup** - Optionally deletes original PNG files and temporary files

### Processing Flow

```
Input PNG (with Gemini watermark)
         ↓
   Remove watermark
         ↓
   Resize to 512×512
         ↓
   Convert to WebP
         ↓
Output WebP file
```

## Dependencies

- **[@pilio/gemini-watermark-remover](https://github.com/GargantuaX/gemini-watermark-remover)** - CLI tool for removing Gemini watermarks
- **[sharp](https://sharp.pixelplumbing.com/)** - High-performance image processing library

## Troubleshooting

### ❌ "Directory folder does not exist"
- Verify the `DIR` path in `app.js` is correct
- On Windows, use double backslashes (`\\`) in file paths
- Ensure the folder actually exists

### ❌ "Error removing watermark"
- Make sure your PNG files are valid Gemini-generated images
- The tool is designed specifically for Gemini output; other images may not work
- Check that the image hasn't been modified or re-saved in another format

### ❌ "Error processing with sharp"
- Ensure the PNG file is valid and not corrupted
- Try processing the file separately to isolate the issue

### ⚠️ "Could not delete original file"
- The file may be in use by another application
- Check file permissions for the directory

## Performance Tips

- **Quality vs. File Size**: Lower quality values (e.g., 70-75) reduce file size significantly with minimal visual impact
- **Resolution**: Larger resolutions produce larger files. 512×512 is recommended for most use cases
- **Batch Processing**: The script processes images sequentially; larger batches will take longer

## License

ISC

## Repository

[GitHub: markon1/gemini-to-clean-webp](https://github.com/markon1/gemini-to-clean-webp)