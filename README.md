# CHAOS CLUB 🌸

*Pretty scenery. Messy answers.*

**🎮 [Play CHAOS CLUB](https://thechaosclub.onrender.com/)**

CHAOS CLUB started with a simple idea — what if a party game could be as visually interesting as the conversations happening inside it?

I wanted to build something that my friends and I could actually enjoy playing together. Not another basic truth-or-dare website, but a game with its own atmosphere, personality and a collection of questions that make people think, laugh, debate and occasionally question their entire friend group.

The result is a browser-based multiplayer party game set in interactive, Japanese-inspired 3D environments.

## What makes it different?

The game combines peaceful scenery with unpredictable conversations. Think cherry blossoms, Japanese streets, sunset riversides and a group of friends trying to answer surprisingly difficult questions.

There's no complicated scoring system or pressure to win. The experience is more about the conversations that happen along the way.

## Live Demo

**[https://thechaosclub.onrender.com/](https://thechaosclub.onrender.com/)**

No installation is required to play. Simply open the website, create a private room and invite your friends.

The application is hosted on Render's free tier, so the initial load may take a little longer after a period of inactivity.

## Features

- Seven interactive, procedurally generated 3D environments inspired by Japan.
- Private multiplayer rooms designed to support up to 15 players.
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
| WebSockets | Real-time multiplayer communication |
| WebRTC | Voice communication |
| Docker | Containerization |
| GitHub Actions | Automated testing |
| Render | Live hosting and deployment |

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

Run the following commands:

```bash
npm test
npm run build
npm start
```

Visit [http://localhost:5173](http://localhost:5173) in your browser.

The local server allows you to explore the game, test changes and work on the project without affecting the live deployment.

## Deployment

CHAOS CLUB is deployed on Render as a Node.js web service.

**Live website:** [thechaosclub.onrender.com](https://thechaosclub.onrender.com/)

- Hosting platform: Render
- Runtime: Node.js
- Build command: `npm install && npm run build`
- Start command: `npm start`
- Health check endpoint: `/healthz`
- Deployment branch: `main`
- Automatic deployment through GitHub

Docker configuration is also included in the repository.

The live application uses HTTPS, which is required for production microphone access.

## Current Status

**Live — Beta**

CHAOS CLUB is an ongoing side project. The core gameplay and multiplayer features have been implemented, and the application is now deployed online.

While the game is available to play, further real-device testing, multiplayer performance testing and improvements are ongoing.

## Privacy and Known Limitations

CHAOS CLUB is designed around private rooms and trusted friend groups.

- Microphone access is optional.
- Voice conversations are not recorded by the application.
- Voice chat uses peer-to-peer WebRTC, so connectivity may vary depending on the network, and peers may see network addresses.
- Room data is temporary and resets when the server restarts.
- The free hosting instance may become inactive when the game is not being used.
- Multiplayer performance with 15 simultaneous players still requires further testing.
- Privacy and moderation features are continuing to evolve.

Share private room invitations only with trusted friends. Players can pass on questions they are uncomfortable answering.

## What's next?

- More Japanese-inspired locations
- Better lighting and environmental details
- Improved mobile experience
- Multiplayer performance improvements
- Improved voice chat reliability
- More question collections
- Additional privacy and moderation features
- Beta testing with friends

## A little about this project

CHAOS CLUB is a personal side project developed out of curiosity, creativity and an interest in building interactive web experiences.

It is also an experiment in AI-assisted development, where I explored how creative ideas could be translated into a functional multiplayer game.

What started as a small idea eventually became a live web application combining 3D graphics, multiplayer systems and real-time communication.

There's still a lot I want to improve, but that's probably my favourite part of building it.

## License

See the [LICENSE](LICENSE) file for details.

---

Made for friends, unexpected conversations and a little chaos. 🌸