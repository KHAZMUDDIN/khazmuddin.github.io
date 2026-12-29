# Abdul Khazmuddin: Portfolio

React, Vite, Tailwind CSS, Framer Motion and Lucide. A static site with no backend.

## Install and run
Needs Node.js 20.19+ or 22.12+.

    npm install
    npm run dev       # local development
    npm run build     # production build in dist/
    npm run preview   # check the build

## Before publishing
- [ ] Add your portrait to `public/images/` and set `portrait` in `src/data/profile.js`
- [ ] Add your links in `src/data/socialLinks.js` (empty ones stay hidden, including the contact buttons)
- [ ] Optional: add institution logos to `public/logos/` and set `logo` in `src/data/education.js`
- [ ] Add project GitHub/demo links and check the technology tags in `src/data/projects.js`

## Customising
| What | File |
|---|---|
| Name, intro, quote, about, contact text, portrait | `src/data/profile.js` |
| Education | `src/data/education.js` |
| Expertise cards | `src/data/skills.js` |
| Experience | `src/data/experience.js` |
| Projects | `src/data/projects.js` |
| Social links | `src/data/socialLinks.js` |
| Colours and fonts | `src/index.css` |

The page title and meta description are in `index.html`. Do not add grades or scores; no field displays them.

## Managing projects
Everything is in `src/data/projects.js`. Add an object to add a project, delete it to remove one.

    {
      title: 'My project',
      description: 'One or two sentences.',
      category: 'NLP | RAG',
      tags: ['Python', 'FAISS'],
      thumbnail: 'projects/my-project.jpg', // file in public/projects/, or ''
      github: 'https://github.com/...',     // or ''
      demo: '',
      featured: false,                      // true lists it first, with larger text
    }

Titles must be unique.

## Deployment
**Vercel:** import the Git repository, choose the Vite preset (build `npm run build`, output `dist`).

**Netlify:** import the repository; `netlify.toml` has the settings. Or drag `dist/` onto Netlify Drop.

**GitHub Pages:** push to the `main` branch (include `package-lock.json`), then set
Settings → Pages → Source to **GitHub Actions**. The included workflow builds and deploys.
