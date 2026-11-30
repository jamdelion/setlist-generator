# Spanky's Setlist Generator

A tool to generate setlists for my band, [Colonel Spanky's Love Ensemble](https://www.colonelspankys.co.uk).

### Running locally

```bash
npm install
npm run dev      # http://localhost:3000 (Vite prints the exact URL)
npm run build    # production build into dist/
npm run serve    # preview the production build
```

### Done:

- [x] deal with "other" (add input field)
- [x] make default radio button be number of sets: 1
- [x] order the setlist: open and close on bangers, quiet songs / no-vocal tracks spaced through the middle
- [x] use "song length" (plus 30s changeover per song) to fill the gig time
- [x] print setlist button
- [x] drag songs to reorder setlist (or use the arrows)
- [x] summary/count at bottom of approx how long setlist is/how many songs

### Ideas:

- [ ] make "vibe" actually influence song choice
- [ ] song requests that are guaranteed to appear

### Created with:

<img style="margin: 10px" src="https://profilinator.rishav.dev/skills-assets/react-original-wordmark.svg" alt="React" height="50" />  
<img style="margin: 10px" src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fres.cloudinary.com%2Fpracticaldev%2Fimage%2Ffetch%2Fs--bp9HIjTK--%2Fc_limit%252Cf_auto%252Cfl_progressive%252Cq_auto%252Cw_880%2Fhttps%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2F77ripvyhwi6xl0gqkvj9.png&f=1&nofb=1" alt="Vite" height="50" />
<img style="margin: 10px" src="https://seeklogo.com/images/N/netlify-logo-BD8F8A77E2-seeklogo.com.png" alt="Netlify" height="50" />
