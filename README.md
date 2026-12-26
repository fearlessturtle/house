# Milena's house

A house with curved roofs on a small island of snow, in the middle of a dark frozen lake, made with three.js. Inside are a living room with a kitchen and a bedroom upstairs, a music room with a grand piano, and the study, which is my first site: <https://fearlessturtle.github.io>.

## Open it on your computer

Install [Node.js](https://nodejs.org), then double click `start.bat`. On a Mac or Linux run `node serve.mjs`. The site opens in the browser.

NeuroScope, Sports Manager, Exam Scheduler, The Conscious Machine, their pictures, the CV, the books and the study come from <https://fearlessturtle.github.io>, so they need an internet connection.

## Controls

| | |
| --- | --- |
| Walk or skate | WASD, the arrow keys, or click a place. On a phone, drag on the left side |
| Look around | drag |
| Closer or further | mouse wheel |
| Jump, and an Axel on the ice | space |
| Go in or out | E, the door, or the button at the top left |
| What she can do here | the buttons at the bottom, or the keys 1 to 9 |
| Play the piano | choose a piece, click the keys, or use A S D F G H J K L and W E T Y U O P |

## Things to try

- Take eggs from the fridge, fry them and eat them at the table. Or cook spaghetti.
- Wash the clothes, take them out and put them in the wardrobe upstairs.
- Put on the winter clothes, take the skates from the wardrobe, walk to the lake and lace them up. Then try the jumps, the spins or a program. One program follows the elements of Kamila Valieva's short program "In Memoriam" (2021-22). `Stop` or `Go home` ends it at any moment.
- Sit on the sofa and use the music player, read a book in an armchair, or lie down on the bed.

## Change it

`src/content.js` holds all the text, the projects and the songs.

| File | |
| --- | --- |
| `outside.js` | the house from outside, the island and the ice |
| `dragon.js` | the golden dragons on the roof, the pillars and the stones |
| `tree.js` | the New Year trees |
| `roof.js` | the curved tiled roofs |
| `inside.js` | the living room, the kitchen and the bedroom |
| `piano.js`, `scores.js` | the music room, her hands, and the pieces |
| `life.js`, `food.js` | cooking, washing, clothes, and the things she carries |
| `skate.js` | the figures on the ice |
| `hero.js` | the character and her poses |
| `main.js`, `route.js` | movement, camera, and finding the way |

```
npm run dev      work on it, with live changes
npm run build    write the finished site to docs/
```

## Put it online

The finished site is in `docs/`. In the repository settings open Pages, choose "Deploy from a branch", then `main` and `/docs`.
