# A Little Surprise ❤️

A small romantic interactive website built with HTML, CSS and JavaScript.

## Files
- `index.html` — page structure
- `style.css` — colours, layout and animations
- `script.js` — question, YES/NO actions, letter text and typing effect

## Run locally
1. Open this folder in VS Code.
2. Open `index.html` with the Live Server extension, or open the file directly in a browser.

## Personalize the website
Open `script.js` and edit the `content` object near the top:
- `question`: the opening question
- `yesMessage`: what appears after YES
- `noLetter`: the letter typed after NO
- `typingSpeed`: milliseconds per character (lower is faster)

Keep the backticks around the multi-line messages.

## Publish with GitHub Pages
1. Create a public GitHub repository named `special-surprise`.
2. Upload all three website files (`index.html`, `style.css`, `script.js`) to the repository root.
3. Open repository Settings → Pages.
4. Under Build and deployment, choose “Deploy from a branch”.
5. Select branch `main` and folder `/ (root)`, then Save.
6. After publishing, the site will be available at:
   `https://YOUR-USERNAME.github.io/special-surprise/`

GitHub Pages sites are public. Anyone with the link can view the website and its source code. The YES/NO choice is handled in the visitor's browser and is not sent back to the site owner.
