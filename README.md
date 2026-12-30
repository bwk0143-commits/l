# A Little Surprise ❤️

A small romantic interactive website built with HTML, CSS and JavaScript.

## Files
- `index.html` — page structure
- `style.css` — colours, layout and animations
- `script.js` — question, YES/NO actions, letter text and typing effect

## Run locally
1. Run `npm install` in this folder.
2. Run `npm run dev`.
3. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Personalize the website
Open `script.js` and edit the `content` object near the top:
- `question`: the opening question
- `yesMessage`: what appears after YES
- `letterHeading`: the heading above the letter
- `noLetter`: the letter typed after NO
- `typingSpeed`: milliseconds per character (lower is faster)

Keep the backticks around the multi-line messages.

## Publish with GitHub Pages
1. Push the project to the `main` branch of a GitHub repository.
2. Open repository Settings → Pages.
3. Under Build and deployment, choose “Deploy from a branch”.
4. Select branch `main` and folder `/ (root)`, then save.
5. After the first successful deployment, the site will be available at:
   `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`

GitHub Pages sites are public. Anyone with the link can view the website and its source code. The YES/NO choice is handled in the visitor's browser and is not sent back to the site owner.
