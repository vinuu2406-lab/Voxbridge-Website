# VoxBridge website starter

A responsive React + Vite starter website for VoxBridge, an AI-assisted gesture-to-voice assistive communication project.

## Requirements
- Node.js (LTS version)
- VS Code (recommended)
- Internet connection for installing dependencies and loading Google Fonts

## Run locally
1. Extract this ZIP folder.
2. Open the extracted `voxbridge-website` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local address printed in the terminal (usually http://localhost:5173).

## What's included
- Responsive premium landing page
- Technology and workflow sections
- Interactive sample phrase selector
- Browser text-to-speech preview
- Contact form front-end preview
- Responsive mobile navigation

## Important implementation notes
- The voice preview uses the browser's built-in text-to-speech. It does not connect to the Raspberry Pi.
- The sample gesture selector is illustrative. It does not run MediaPipe or the trained MP-GRU model.
- The contact form is front-end only and does not send or store messages.
- Do not describe this as a clinically validated product or a complete sign-language translator.
- Before public launch, connect a secure backend/contact service, add privacy information, test accessibility, and verify all claims against the working prototype.

## Next development milestone
Connect the real VoxBridge inference pipeline to a secure application interface. Keep camera/model processing and any user data handling clearly separated from the public marketing website.
