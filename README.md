# LinkedIn Organic Feed

Chrome extension that filters algorithmic content from your LinkedIn feed, showing only genuine organic posts from your connections.

**Version:** 0.1.0
**Status:** ✅ Working

## What It Does

This extension removes "Suggested" posts from your LinkedIn feed, providing a cleaner, more focused experience with content from people you actually follow.

## Features

- ✅ Filters suggested posts automatically
- ✅ Simple ON/OFF toggle in popup
- ✅ Fast detection (~16ms latency with requestAnimationFrame)
- ✅ No false positives (user posts containing "suggested" remain visible)
- ✅ Multilingual support (English, Spanish, French, German)
- ✅ Lightweight and privacy-focused (no data collection)
- ✅ Works seamlessly with LinkedIn's infinite scroll
- ✅ Settings persist across sessions

## Installation

### Development Mode

1. Clone this repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Build the extension:
   ```bash
   npm run build:dev
   ```
4. Open Chrome and navigate to `chrome://extensions`
5. Enable "Developer mode" (toggle in top right)
6. Click "Load unpacked"
7. Select the `dist/` directory from this project

## Usage

1. Click the extension icon in your Chrome toolbar
2. Toggle the "Enable Filter" switch
3. Visit or refresh LinkedIn
4. Suggested posts will be automatically hidden

## Development

```bash
npm run watch        # Auto-rebuild on file changes
npm run build:dev    # Development build with source maps
npm run build:prod   # Production build (minified)
npm run lint         # Run ESLint
node generate-icons.js  # Regenerate PNG icons from SVG
```

## Technical Details

### Architecture
- **TypeScript** with strict mode
- **Chrome Extensions Manifest V3**
- **Webpack 5** with CSP-compliant source maps
- **Strategy Pattern** for extensible filter system
- **Observer Pattern** for DOM monitoring

### Performance
- **requestAnimationFrame** scheduling (~16ms response time)
- **CSS-based hiding** (no inline style manipulation)
- **Targeted selectors** (only checks LinkedIn metadata, not post content)
- **Prevents re-processing** with data attributes

### Detection Method
- Checks LinkedIn's actor description area for "Suggested" markers
- Does NOT scan post body content (prevents false positives)
- Supports English, Spanish, French, and German

See [CLAUDE.md](./CLAUDE.md) for complete architecture documentation.

## Project Goals

This is a minimal learning project focused on:
- Understanding Chrome extension development
- Writing clean, maintainable TypeScript code
- Solving a real problem with simple, effective solutions

## Privacy

- All filtering happens locally in your browser
- No data is collected or transmitted
- No external API calls
- No analytics or telemetry

## License

MIT

## Future Enhancements

- Additional filter types (anniversaries, job changes, promoted posts)
- Per-filter configuration
- Statistics tracking
- Custom filter rules

## Contributing

This is currently a learning project. Feel free to fork and experiment.

## Known Limitations

- Brief flash (< 20ms) when posts first appear during scrolling (inherent to JavaScript-based detection)
- Relies on LinkedIn's current DOM structure (may break if LinkedIn redesigns)
- Only filters suggested posts (not other algorithmic content like promotions or anniversaries)

## Troubleshooting

**Extension doesn't filter:**
1. Check that toggle is ON in popup
2. Reload the LinkedIn tab
3. Check browser console for "LinkedIn Organic Feed" messages
4. Try reloading the extension at `chrome://extensions`

**All content is hidden:**
- This was a bug in earlier versions, fixed in current release
- Reload extension to apply fix
