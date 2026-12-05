import { writeFileSync, existsSync } from 'node:fs';
import { heroMarkup } from './hero.js';
import { workMarkup } from './work.js';
import { profileMarkup } from './profile.js';

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
  <meta name="theme-color" content="#09090d">
  <meta name="description" content="Jebickson Samuel’s full-stack development portfolio. Explore eight projects in web applications, real-time services and cloud infrastructure.">
  <title>Jebickson Samuel · Developer Lab</title>
  <link rel="icon" href="assets/brand.svg" type="image/svg+xml">
  <link rel="stylesheet" href="style.css">
  <link rel="stylesheet" href="hero.css"><link rel="stylesheet" href="robot.css">
  <link rel="stylesheet" href="work.css">
  <link rel="stylesheet" href="profile.css">
</head>
<body id="top">
  <a class="skip-link" href="#work">Skip to projects</a>
  <header class="topbar">
    <div class="topbar-inner">
      <a class="signature" href="#top" aria-label="Jebickson Samuel home"><img src="assets/brand.svg" width="38" height="38" alt=""><span>Jebickson<b>.</b></span></a>
      <button class="menu-toggle" aria-expanded="false" aria-controls="site-links">Menu</button>
      <nav id="site-links" aria-label="Main navigation">
        <a href="#work">Projects</a><a href="#profile">Profile</a><a href="assets/resume.pdf">Résumé</a>
        <a class="contact-link" href="#contact">Get in touch</a>
      </nav>
    </div>
  </header>
  <main>
    <div class="arrival-sequence">
      <div class="arrival-stage">
        ${heroMarkup()}
        <section class="robot-scene" aria-label="Developer Lab robot">
          <div class="robot-light" aria-hidden="true"></div>
          <div class="robot-display" role="img" aria-label="A metallic robot helmet with luminous eyes turns to face the viewer.">
            <canvas aria-hidden="true"></canvas>
          </div>
          <div class="robot-caption"><span>Jebickson / Developer Lab</span><a href="#work">Explore projects</a></div>
        </section>
      </div>
      <span id="robot" aria-hidden="true"></span>
    </div>
    ${workMarkup()}${profileMarkup()}
  </main>
  <script src="navigation.js" defer></script>
  <script src="hero-ui.js" defer></script>
  <script src="robot-model.js" defer></script><script src="robot.js" defer></script><script src="work-ui.js" defer></script>
</body></html>`;
for (const match of html.matchAll(/(?:href|src)="([^"#][^"]*)"/g)) {
  const path = match[1];
  if (!/^(?:[a-z]+:|\/\/)/i.test(path) && !existsSync('dist/'+path)) throw new Error('Missing local file '+path);
}
writeFileSync('dist/index.html', html);

