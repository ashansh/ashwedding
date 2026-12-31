# Ashwini & Ashansh

[Wedding website](https://ashwiniandashansh.vercel.app/)

## Local development

Use Node.js 24 and npm. Run `npm ci`, then `npm start` and open
http://localhost:4200/.

Edit the invitation in `src/main.ts` and the layout in `src/styles.css`.
The illustrations are in `src/lake.svg` and `src/stars.svg`.

## Production

Run `npm run build` to generate the static site in `dist/wedding/browser`.
Vercel builds the site from the GitHub repository when changes reach `main`.
