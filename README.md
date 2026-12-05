# Jebickson Developer Lab

Open this folder in VS Code. With Node.js 20 or later, run `npm run dev` and open the printed local address. No package installation is needed. You can also open the built `dist/index.html` directly.

The hero, project showcase and profile are defined in `hero.js`, `work.js` and `profile.js`. Project data is in `dist/content.js`. Run `npm run build` after editing the templates. Import the folder as a new project on Vercel. The included configuration builds the website and serves `dist`.

The design adapts ChainGPT’s dark palette, outlined elements and numbered solutions to Jebickson’s developer portfolio. The opening uses a generated studio portrait based on his supplied photograph, with a subtle pointer-driven tilt. The eight project entries use his existing project descriptions. Sportz WebSocket and PDF Question Answering use original illustrations because screenshots were unavailable. Contact opens the visitor’s email app.

The opening transitions into an original 3D robot head as the visitor scrolls. Its helmet, visor, eyes and neck are built locally in `dist/robot-model.js`; `dist/robot.js` handles camera movement and lighting. With reduced motion, the robot appears in a separate, stationary section. A local WebP rendering supplies the image when WebGL is unavailable.
