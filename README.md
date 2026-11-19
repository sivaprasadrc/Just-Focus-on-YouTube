# Just Focus YouTube

**A Chrome Extension for YouTube Ad Detection and Automatic Playback Recovery**

## Overview

Just Focus YouTube is a lightweight browser extension developed to reduce interruptions during YouTube video playback.

The extension monitors changes in YouTube's Document Object Model (DOM) to identify advertisement indicators. When an advertisement is detected, it triggers a page reload and attempts to resume the video from its previously recorded playback position.

The primary objective is to maintain playback continuity with minimal user intervention.

## Key Features

- **Ad Detection:** Monitors YouTube DOM changes using JavaScript MutationObserver.
- **Automatic Page Reload:** Triggers a page reload when an advertisement indicator is detected.
- **Playback Recovery:** Saves the current video playback timestamp and restores it after a reload.
- **Session Management:** Uses sessionStorage to maintain playback information across page reloads.
- **Video Tracking:** Identifies the current video URL to prevent restoring playback data to a different video.
- **Dynamic DOM Monitoring:** Responds to DOM changes instead of continuously polling the page.

## Technical Implementation

| Component | Technology |
|---|---|
| Programming Language | JavaScript |
| Browser Platform | Google Chrome |
| DOM Monitoring | MutationObserver |
| Video Playback Control | HTML5 Video API |
| Session Management | sessionStorage |
| Extension Architecture | Chrome Extension Manifest V3 |

## How It Works

1. The content script initializes a MutationObserver to monitor DOM changes.
2. It checks for YouTube's advertisement indicator (`.ad-showing`).
3. When an advertisement is detected, the extension saves the playback state and reloads the page.
4. The content script executes again after the page reload.
5. It checks the stored reload status and compares the current video URL with the previously stored URL.
6. If the video matches, playback resumes from the saved timestamp.
7. If the video has changed, the previous session data is cleared.

## Project Structure

```text
JustFocusYouTube/
│
├── public/
├── src/
│   ├── background/
│   │   └── background.js
│   │
│   ├── content/
│   │   └── content.js
│   │
│   ├── popup/
│   │   ├── popup.html
│   │   └── popup.js
│   │
│   ├── services/
│   └── utils/
│
├── manifest.json
├── package.json
├── package-lock.json
└── README.md
```

## Installation

1. Clone or download this repository.
2. Open Google Chrome.
3. Navigate to `chrome://extensions/`.
4. Enable **Developer mode**.
5. Select **Load unpacked**.
6. Select the project directory.
7. Open YouTube and test the extension.

## Technologies and Concepts Demonstrated

- JavaScript event-driven programming
- DOM manipulation and observation
- MutationObserver API
- HTML5 Video API
- Browser session storage
- Chrome Extension architecture
- Asynchronous execution and page lifecycle management

## Limitations

- Depends on YouTube's DOM structure and advertisement indicators.
- Changes to YouTube's internal implementation may affect detection.
- Page reloads can interrupt playback and may not always restore the exact playback position.
- This project is an experimental personal productivity tool, not an official YouTube feature.

## Disclaimer

This project is an independent learning and development project. It is not affiliated with, endorsed by, or associated with YouTube or Google.

## License

Specify your chosen open-source license here.
