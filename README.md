# KeyForge - Password & Secret Key Generator

A lightweight, privacy-focused Chrome extension for generating strong passwords and cryptographically secure secret keys on demand.

## Features

### 🔐 Password Generator
- **Customizable length**: Generate passwords from 4 to 128 characters
- **Character type control**: Toggle uppercase, lowercase, numbers, and symbols
- **Character exclusion**: Exclude ambiguous characters (0, O, l, 1, etc.)
- **Strength indicator**: Real-time entropy calculation with visual strength meter
- **Password history**: Quick access to recently generated passwords
- **One-click copy**: Copy passwords directly to your clipboard

### 🛡️ Secret Key Generator
- **Configurable entropy**: Generate 16 to 512 bytes of random data
- **Multiple formats**: HEX, Base64, and Base64URL encodings
- **Entropy display**: View key strength in bits
- **Output metrics**: See the exact character length of your encoded key
- **One-click copy**: Copy secret keys with a single click

### ⚡ Core Benefits
- **Cryptographically secure**: Uses `crypto.getRandomValues()` for true randomness
- **Privacy-first**: All generation happens locally—nothing is sent to servers
- **Lightweight**: Minimal resource usage, fast generation
- **User-friendly**: Clean, intuitive interface with visual feedback
- **No permissions required**: Extension works without accessing your browsing data

## Installation

### From Source
1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable **Developer mode** (toggle in the top-right corner)
4. Click **Load unpacked**
5. Select the extension directory
6. KeyForge will appear in your Chrome toolbar

### From Chrome Web Store
(Coming soon)

## Usage

### Generate a Password
1. Click the KeyForge icon in your toolbar
2. Go to the **Password** tab
3. Adjust settings as needed:
   - Set the desired length with the slider
   - Toggle character types on/off
   - Optionally exclude specific characters
4. Click **Generate Password**
5. View the strength indicator and history
6. Click the **copy icon** or the password itself to copy to clipboard

### Generate a Secret Key
1. Click the KeyForge icon in your toolbar
2. Go to the **Secret Key** tab
3. Adjust settings:
   - Set the key length (bytes) using the slider
   - Choose an encoding format (HEX, Base64, Base64URL)
4. Click **Generate Secret Key**
5. Review the entropy and output length
6. Click the **copy icon** to copy to clipboard

## Technical Details

### Password Generation Algorithm
- Builds a character pool based on selected options
- Ensures at least one character from each selected type (when possible)
- Uses cryptographically secure random selection
- Shuffles required characters into random positions

### Secret Key Generation
- Generates raw random bytes using `crypto.getRandomValues()`
- Encodes using the selected format:
  - **HEX**: Each byte as a two-digit hexadecimal string
  - **Base64**: Standard Base64 encoding
  - **Base64URL**: URL-safe Base64 (- and _ instead of + and /)
- Entropy calculated as: `bytes × 8` bits

### Strength Calculation
Password strength is determined by entropy:
- **Weak**: < 30 bits
- **Fair**: 30-50 bits
- **Good**: 50-70 bits
- **Strong**: 70-100 bits
- **Very Strong**: 100+ bits

Entropy = log₂(charset_size) × password_length

## Security Considerations

✅ **Secure Practices**
- Uses browser's native `crypto.getRandomValues()` API
- No external API calls or network connections
- No data logging or tracking
- Open-source code (available for security review)

⚠️ **Important Notes**
- Passwords generated should be treated as temporary—store securely in a password manager
- Secret keys should be handled according to your application's security requirements
- Keep your Chrome browser updated for the latest security patches

## Browser Compatibility

- Chrome 90+
- Chromium-based browsers (Edge, Brave, etc.)

## File Structure

```
chrome-extension-keygen/
├── manifest.json       # Extension configuration
├── popup.html          # UI structure
├── popup.css           # Styling
├── popup.js            # Core functionality
├── icons/              # Extension icons (16px, 32px, 48px, 128px)
└── README.md           # This file
```

## Keyboard Shortcuts

Currently, all actions are performed through the UI. Future versions may include keyboard shortcuts for faster generation.

## Contributing

Contributions are welcome! Areas for improvement:
- Additional encoding formats (ASCII, URL-safe variants)
- Passphrase generator mode
- Customizable password history limit
- Theme preferences (light/dark mode)
- Keyboard shortcuts

## License

Open source - available for personal and professional use.

## Support

For issues, feature requests, or questions:
- Check the existing code for implementation details
- File an issue with reproduction steps and expected behavior

## Version History

### v1.0.0 (2026)
- Initial release
- Password generator with customization
- Secret key generator with multiple encodings
- Password history tracking
- Strength indicator

---

**Privacy First** • **Secure** • **Fast** • **Local**

Made with ❤️ for security-conscious developers and users.