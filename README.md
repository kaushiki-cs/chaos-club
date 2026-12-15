# CHAOS CLUB 🌸

*Pretty scenery. Messy answers.*

CHAOS CLUB started with a simple idea — what if a party game could be as visually interesting as the conversations happening inside it?

I wanted to build something that my friends and I could actually enjoy playing together. Not another basic truth-or-dare website, but a game with its own atmosphere, personality and a collection of questions that make people think, laugh, debate and occasionally question their entire friend group.

The result is a browser-based multiplayer party game set in interactive, Japanese-inspired 3D environments.

## What makes it different?

The game combines peaceful scenery with unpredictable conversations. Think cherry blossoms, Japanese streets, sunset riversides and a group of friends trying to answer surprisingly difficult questions.

There's no complicated scoring system or pressure to win. The experience is more about the conversations that happen along the way.

## Features

- Seven interactive, procedurally generated 3D environments inspired by Japan.
- Private multiplayer rooms supporting up to 15 players.
- **Founder's Choice** — a curated collection of my favourite questions, covering friendships, relationships, controversial opinions and unexpected dilemmas.
- Randomized player selection through Sakura Roulette.
- Special Chaos Cards that introduce unexpected twists during gameplay.
- One question shuffle per turn, with the option to pass.
- Real-time text and optional voice chat inside private rooms.
- Customizable player avatars.
- Questions available in English, Hindi and Hinglish.
- Four graphics quality settings for different devices.

## Tech Stack

| Technology | Used for |
|---|---|
| Vanilla JavaScript | Game logic and interactivity |
| WebGL 2.0 | Real-time 3D environments |
| HTML5 & CSS3 | Interface and visual design |
| Node.js | Multiplayer backend |
| WebRTC | Voice communication |
| Docker | Deployment |
| GitHub Actions | Automated testing |

The project uses no frontend framework or external npm dependencies.

## Building CHAOS CLUB

One of the most interesting parts of building this project was figuring out how to bring together 3D graphics, multiplayer gameplay and real-time communication without making the experience unnecessarily complicated.

Some of the technical areas explored during development include:

- Procedural 3D environment generation
- Lighting, particles and camera animations
- Multiplayer state synchronization
- Question randomization and repetition prevention
- Room management and player interactions
- Peer-to-peer voice communication
- Rendering performance optimization

The project went through several iterations, from a simple question-based game to a more immersive multiplayer experience.

## Running the project locally

Make sure you have Node.js 22 or newer installed.

Clone or download this repository and open the project directory in your terminal.

```bash
npm test
npm run build
npm start
```

Visit [http://localhost:5173](http://localhost:5173) in your browser.

## Deployment

The game requires a Node.js server for online multiplayer features.

- Build command: `npm run build`
- Start command: `npm start`
- Health check: `/healthz`

Docker configuration is included in the repository. HTTPS is required for production microphone access.

## Current Status

**Version 0.9 — Launch Candidate**

CHAOS CLUB is an ongoing side project. The core gameplay and multiplayer features have been implemented, but there is still room for improvement.

Voice chat currently uses peer-to-peer WebRTC, so connectivity may vary depending on the network and peers may see network addresses. Room data is temporary and resets when the server restarts. Microphone access is optional, and voice is not recorded by the application. Share private invitations only with trusted friends.

Live deployment, real-device testing and further privacy and moderation improvements are still pending.

## What's next?

- More Japanese-inspired locations
- Better lighting and environmental details
- Improved mobile experience
- Multiplayer performance improvements
- More question collections
- Beta testing with friends

## A little about this project

CHAOS CLUB is a personal side project developed out of curiosity, creativity and an interest in building interactive web experiences.

It is also an experiment in AI-assisted development, where I explored how creative ideas could be translated into a functional multiplayer game.

There's still a lot I want to improve, but that's probably my favourite part of building it.

## License

See the LICENSE file for details.

---

Made for friends, unexpected conversations and a little chaos. 🌸
