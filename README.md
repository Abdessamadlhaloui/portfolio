<div align="center">
  <img alt="Logo" src="https://raw.githubusercontent.com/bchiang7/v4/main/src/images/logo.png" width="100" />
</div>

<h1 align="center">
  abdessamadlahlaoui.dev — Personal Portfolio
</h1>

<p align="center">
  Personal portfolio of <a href="https://github.com/Abdessamadlhaloui" target="_blank">Abdessamad Lahlaoui</a>, AI & Data Science Engineering student at ENSA Agadir, Morocco.<br/>
  Built with <a href="https://www.gatsbyjs.org/" target="_blank">Gatsby</a> and deployed with <a href="https://www.netlify.com/" target="_blank">Netlify</a>.
</p>

---

## 🚨 Forking & Attribution

This portfolio is built on top of [Brittany Chiang's v4 portfolio](https://github.com/bchiang7/v4), which she has generously kept open source. If you use this code (or Brittany's original), **please give credit to both Brittany Chiang and Abdessamad Lahlaoui**.

Plagiarism is bad. Brittany spent significant effort building the original design — please respect her work by not claiming it as your own.

---

## 🧑‍💻 About This Portfolio

This is the personal portfolio of **Abdessamad Lahlaoui**, a final-year AI & Data Science Engineering student at ENSA Agadir, Morocco. The site showcases:

- 🤖 AI, ML, and NLP projects (RAG systems, LLM engineering, semantic search)
- 📊 Data Engineering work (Spark, Kafka, Airflow pipelines)
- 💼 Internship experience and academic background
- 📬 Contact info for 2027 PFE internship opportunities

---

## 🛠 Tech Stack

| Layer      | Technology                                                  |
| ---------- | ----------------------------------------------------------- |
| Framework  | [Gatsby v3](https://www.gatsbyjs.org/)                      |
| UI         | React + [Styled Components](https://styled-components.com/) |
| Animations | [ScrollReveal](https://scrollrevealjs.org/)                 |
| Typography | Calibre + SF Mono (self-hosted)                             |
| Content    | Markdown files in `content/`                                |
| Hosting    | Netlify                                                     |
| Build      | Node 18+ recommended                                        |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** — v18 LTS recommended (v20/v22 also supported; v24 may need extra flags)
- **npm** — v9 or higher

### Install dependencies

```bash
cd v4
npm install --legacy-peer-deps
```

> `--legacy-peer-deps` is needed due to some peer dependency conflicts with Gatsby 3 packages.

---

## 💻 Local Development

```bash
npm run develop
```

The site will be available at **http://localhost:8000**

> If you're on Node v24, the scripts already handle the OpenSSL compatibility flag via `cross-env NODE_OPTIONS=--openssl-legacy-provider`. No extra setup needed.

---

## 🏗 Production Build

```bash
npm run build
```

The built site will be output to the `public/` directory.

To preview the production build locally:

```bash
npm run serve
```

Then open **http://localhost:9000**

---

## ☁️ Netlify Deployment

A `netlify.toml` is included at the root of this repo. To deploy:

1. Push this repository to GitHub (or GitLab/Bitbucket).
2. Connect the repo to your Netlify account.
3. Netlify will auto-detect the build settings from `netlify.toml`.
4. Done — the site deploys automatically on every push.

The `netlify.toml` sets:

- **Build command**: `npm run build`
- **Publish directory**: `public`
- **Node version**: 18 (for compatibility)

---

## 📂 Project Structure

```
v4/
├── content/
│   ├── featured/        # Featured projects (Markdown)
│   ├── jobs/            # Work experience (Markdown)
│   ├── projects/        # Other project cards (Markdown)
│   └── posts/           # Blog posts (Markdown)
├── src/
│   ├── components/
│   │   └── sections/    # Hero, About, Experience, Projects, Skills, Education, Contact
│   ├── config.js        # Nav links, social links, email
│   ├── images/
│   │   └── me.jpg       # Profile photo — replace with your own!
│   └── styles/          # Global CSS variables and theme
├── static/
│   └── resume.pdf       # CV — replace with your own!
├── gatsby-config.js     # Site metadata
├── gatsby-node.js       # Schema customization
├── netlify.toml         # Netlify deployment config
└── package.json
```

---

## ✏️ Updating Content

All content lives in Markdown files — no code changes needed for most updates.

| What to update      | Where                                          |
| ------------------- | ---------------------------------------------- |
| Personal info & nav | `src/config.js`                                |
| Hero / About text   | `src/components/sections/hero.js` / `about.js` |
| Work experience     | `content/jobs/<Company>/index.md`              |
| Featured projects   | `content/featured/<Project>/index.md`          |
| Other projects      | `content/projects/<ProjectName>.md`            |
| Blog posts          | `content/posts/<slug>/index.md`                |
| Skills section      | `src/components/sections/skills.js`            |
| Education section   | `src/components/sections/education.js`         |
| Site metadata (SEO) | `gatsby-config.js`                             |
| Profile photo       | Replace `src/images/me.jpg`                    |
| Resume/CV PDF       | Replace `static/resume.pdf`                    |

---

## 🎨 Color Palette

| Variable           | Value     | Usage                   |
| ------------------ | --------- | ----------------------- |
| `--navy`           | `#0a192f` | Main background         |
| `--light-navy`     | `#112240` | Secondary background    |
| `--lightest-navy`  | `#172a45` | Card backgrounds        |
| `--slate`          | `#8892b0` | Secondary text          |
| `--light-slate`    | `#a8b2d8` | Body text               |
| `--lightest-slate` | `#ccd6f6` | Primary text / headings |
| `--white`          | `#e6f1ff` | Highlights              |
| `--green`          | `#64ffda` | Accent color            |

---

## 📋 Missing / To Replace

Before deploying as your own, update these:

- [ ] **Profile photo** — Replace `src/images/me.jpg` with your actual photo (600×600px JPG recommended)
- [ ] **Resume PDF** — Replace `static/resume.pdf` with your actual CV
- [ ] **Project GitHub URLs** — Update the `github:` field in each `content/featured/*.md` and `content/projects/*.md` file with real repo URLs
- [ ] **Site URL** — Update `siteUrl` in `gatsby-config.js` with your actual domain
- [ ] **OG image** — Add an `og-image.png` to `src/images/` for social sharing previews

---

## 🙏 Credits

- **Original design & implementation**: [Brittany Chiang](https://brittanychiang.com) — [github.com/bchiang7/v4](https://github.com/bchiang7/v4)
- **Portfolio customization**: Abdessamad Lahlaoui — [github.com/Abdessamadlhaloui](https://github.com/Abdessamadlhaloui)
- **Fonts**: Calibre & SF Mono by Klim Type Foundry / Apple
- **Icons**: Feather Icons

---

<p align="center">
  Designed by <a href="https://brittanychiang.com">Brittany Chiang</a> · Customized by <a href="https://github.com/Abdessamadlhaloui">Abdessamad Lahlaoui</a>
</p>
