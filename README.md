Task-for-project-5

1-I added each part of the html into separate files into components, for easy reading and editing.

2-Added the CSS file into the index.css, idk if i should turn it into tailwind or not.

3-added the fonts from the html file - **Google Fonts** (`Lato` loaded in `index.html`).

4-The original static HTML was split into focused, reusable components for readability and easier maintenance:

- `src/App.jsx` — Holds shared state (`recipes`, `loading`, `error`, `search`), handles the API fetch, and derives `filteredRecipes`.
- `src/components/Header/Header.jsx` — Top navigation bar with the Tastebook logo and tagline.
- `src/components/Header/Search.jsx` — Controlled search input (case-insensitive client-side filtering) and live recipe count.
- `src/components/Header/List.jsx` — Responsive grid rendering recipe cards with image, cuisine badge, total time, calories, rating, and difficulty.
- `src/components/States.jsx` — Conditional UI for the Loading spinner, Error alert (with **Try again** button), and Empty search state.

5-imported - **Axios** for API requests (`https://dummyjson.com/recipes?limit=0`)



Lastly editing the Readme.md file.