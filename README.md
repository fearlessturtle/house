# Milena's house

A two storey house at night in three.js: neon signs, a frozen lake you can skate on, and a loft with a kitchen, a desk and a bed behind the door.

## Open it on your computer

Install [Node.js](https://nodejs.org), then double click `start.bat`. On a Mac or Linux run `node serve.mjs`. The site opens in the browser.

NeuroScope, Sports Manager, Exam Scheduler, their pictures and the CV come from <https://fearlessturtle.github.io>, so they need an internet connection.

## Controls

| | |
| --- | --- |
| Walk or skate | WASD, the arrow keys, or click a place. On a phone, drag on the left side |
| Look around | drag |
| Closer or further | mouse wheel |
| Jump, and spin on the ice | space |
| Go in or out | E, the door, or the button at the top left |

Indoors, click the bed, the sofa, the stove, the fridge, the tap, the washing machine, the cat or the computer.

## Change it

`src/content.js` holds all the text and the projects. `src/outside.js` is the street and the lake, `src/inside.js` the rooms, `src/hero.js` the character, `src/main.js` the movement and the camera.

```
npm run dev      work on it, with live changes
npm run build    write the finished site to docs/
```

## Put it online

The finished site is in `docs/`. In the repository settings open Pages, choose "Deploy from a branch", then `main` and `/docs`.
