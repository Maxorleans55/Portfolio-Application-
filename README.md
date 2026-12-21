<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=7a4ff0&height=200&section=header&text=Max's%20Portfolio&fontSize=60&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=Frontend%20Developer%20%7C%20CS%20Student%20%7C%20Ghana&descAlignY=60&descAlign=50" width="100%"/>
</p>

<p align="center">
  <a href="https://max-port-jet.vercel.app"><img src="https://img.shields.io/badge/Live%20Demo-Visit%20Portfolio-2ad0b0?style=for-the-badge" alt="Live Demo"/></a>
  &nbsp;<img src="https://img.shields.io/badge/Status-Active-brightgreen?style=for-the-badge" alt="Status"/>
  &nbsp;<img src="https://img.shields.io/badge/Made%20in-Ghana-gold?style=for-the-badge" alt="Made in Ghana"/>
</p>

## About

My portfolio is one full-screen 3D scene. Glass cards spiral around a quantum-computer core inside a glowing network, and the camera travels down the core as you scroll. Every part of the portfolio is a card: about me, my tech stack, 16 projects, education and contact. Whichever card is at the front, its details slide in beside it.

<p align="center"><img src="docs/preview.png" alt="Portfolio preview" width="760"/></p>

## Features

| Feature | Description |
|--------|-------------|
| **Everything is a spin card** | About, Tech Stack, each project, Education and Contact are glass cards on one spiral |
| **Slide-in detail panel** | The front card's details slide in line by line: bio and socials, language breakdown and stack, project description and links, timeline, contact form |
| **Quantum core** | A code-built quantum-computer core (tiered plates, chips, glass core, spiralling fibre cables) in place of the template's spine model |
| **Network particles** | A glowing plexus network that links up and lights near your pointer |
| **Many ways to move** | Scroll, drag, arrow keys, the << >> buttons, the category list, the index ticks along the bottom, or the WORK / CONTACT nav |
| **Working contact form** | EmailJS, with copy-to-clipboard email |
| **Phones** | Cards above, details below; vertical swipe to spin |
| **No-WebGL fallback** | The same content as a plain readable page |

## Built with

<p align="left">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white"/>
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white"/>
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black"/>
  <img src="https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=threedotjs&logoColor=white"/>
  <img src="https://img.shields.io/badge/GLSL-5586A4?style=for-the-badge&logo=opengl&logoColor=white"/>
  <img src="https://img.shields.io/badge/EmailJS-FF5733?style=for-the-badge"/>
</p>

No build step: open `index.html` in Chrome.

## Editing

All content is in **`content.js`**. Each entry in `cards` is one card on the spiral, in order; its `type` (`about`, `stack`, `project`, `education`, `contact`) decides what the detail panel shows. Profile, socials, stack and education data sit above the cards.

To give a card a picture, put it in `images/`, run `python3 pack.py`, and set the card's `image` to the file name.

## Project structure

```
index.html     3D engine (three.js), quantum core, network, glass cards
content.js     all the content
panel.js       detail panel layouts, contact form, index ticks, no-WebGL fallback
panel.css      panel styles
images/        card pictures; images.js is generated from them by pack.py
vendor/        three.js r149
fonts/         Oxanium
docs/          README images
```

## Credits

- Built on [spine-portfolio](https://github.com/qinxinyu0408/spine-portfolio) by qinxinyu0408 (MIT, see `LICENSE-spine-portfolio`). The original spine model was replaced with a procedural quantum core, and the dust clouds with a plexus network.
- three.js (MIT), Oxanium font (SIL OFL 1.1).

## Collaborators

<table><tr>
<td align="center"><a href="https://github.com/Maxorleans55"><img src="https://github.com/Maxorleans55.png" width="100px;" style="border-radius:50%"/><br/><sub><b>Maxwell Agyakwa-Otsiwa</b></sub></a><br/><sub>Author & Lead Developer</sub></td>
<td align="center"><a href="https://github.com/Essential232"><img src="https://github.com/Essential232.png" width="100px;" style="border-radius:50%"/><br/><sub><b>Solomon</b></sub></a><br/><sub>Code & Development Collaborator</sub></td>
</tr></table>

## Contact

<p align="left">
  <a href="https://www.linkedin.com/in/maxwell-agyakwa-otsiwa-01643a3b2"><img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white"/></a>
  <a href="https://github.com/Maxorleans55"><img src="https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white"/></a>
  <a href="https://www.instagram.com/orleans9405"><img src="https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white"/></a>
  <a href="mailto:MaxwellOtsiwa61@gmail.com"><img src="https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white"/></a>
</p>

<p align="center"><img src="https://capsule-render.vercel.app/api?type=waving&color=7a4ff0&height=120&section=footer&animation=fadeIn" width="100%"/></p>
