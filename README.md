# CPIT-405 Lab 9: Working with APIs in React.js

A React app to search recipes and view their details with the Spoonacular API.

## Features

- Search recipes (`recipes/complexSearch`) with `fetch` + `useState` when the form is submitted.
- Recipe page (`recipes/{id}/information`) loaded with `fetch` + `useEffect`: image, ingredients, instructions.
- React Router pages: Search, Recipe details, About.

## Setup

Put your Spoonacular API key in `src/config.js`, then:

```sh
npm install
npm run dev
```

`npm run build` writes the site to `docs/`, which GitHub Pages serves.

## GitHub Pages

[View the app](https://alijudah.github.io/cpit-405-lab-9/)
