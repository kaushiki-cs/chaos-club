# CHAOS CLUB — V0.9 Launch Candidate

Pretty scenery. Messy answers. A Japanese-inspired 3D party game built with vanilla JavaScript, WebGL2 and Node.js.

## Features
- Seven procedural Japanese arenas, avatar selection and four graphics presets.
- Founder's Choice curated mixed deck, multilingual questions, shuffle and pass.
- Private rooms for up to 15 players, synchronized rounds, text chat and optional WebRTC mesh voice.

## Run locally
Use Node.js 22 or newer. No external npm dependencies are required.

```sh
npm test
npm run build
npm start
```

Visit http://localhost:5173. The standalone dist/index.html is for local play; online features require the Node server.

## Deploy
Use a Node-capable web service (not static GitHub Pages). Set build command to `npm run build`, start command to `npm start`, and health check path to `/healthz`. The server reads PORT and binds to 0.0.0.0 by default. A Dockerfile is also supplied. Use a single instance and HTTPS, with the original public Host header forwarded. Do not expose the development server directly to the internet. Review provider eligibility, pricing and account requirements with a parent or guardian where applicable.

Rooms, chat and signaling are in memory: restarts erase them. Voice uses public STUN and direct peer connections; no TURN or SFU is configured. Some networks will fail; peers may see network addresses. Microphone starts muted; no audio recording is implemented. Share invitations only with trusted friends. Questions are optional. Public launch requires further abuse prevention and privacy review.

## Release checklist
- Run automated tests and build (CI workflow included).
- Test HTTPS, private room entry, shuffle, pass, chat, mute and host removal across devices.
- Test voice permission denial, mute, leave, and 7–8 player calls on different networks.
- Check mobile layout, WebGL rendering and reduced motion on real devices.
- Verify room isolation and rate limits; review reporting and moderation before wider release.
- Add actual screenshots and demo link after deployment.

No live deployment or real-device QA is claimed. AI-assisted development. See LICENSE.
