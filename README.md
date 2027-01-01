# **My Portfolio**

This is my personal portfolio website where I showcase my skills, projects, and experiences as a **Full Stack Developer**. It's built using **React**, **Tailwind CSS**, and **Framer Motion**.

**Live site:** [mehboobali.netlify.app](https://mehboobali.netlify.app/)

---

## **Table of Contents**

- [Features](#features)
- [Technologies](#technologies)
- [Installation](#installation)
- [Scripts](#scripts)
- [Adding a Project](#adding-a-project)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)
- [Contact](#contact)

---

## **Features**

- **Single-page Home**: Introduction, About, featured Projects, Resume with skills, Experience, and Contact.
- **All Projects Page**: Filter projects by status (Active or Working) and type (Live or GitHub).
- **Project Detail Pages**: Description, tech stack, and links to the source code and live site.
- **Dark/Light Mode**: Switch between light and dark themes; your choice is remembered.
- **Responsive Design**: Works on mobile, tablet, and desktop.
- **Lightweight Animations**: Framer Motion and CSS animations, with looping effects turned off for visitors who prefer reduced motion.
- **404 Page**: Shown for unknown addresses.

---

## **Technologies**

- **Frontend**: React 19, React Router 7, Tailwind CSS 4
- **Animation**: Framer Motion
- **Icons**: Lucide, React Icons
- **Build Tool**: Vite
- **Linting**: ESLint
- **Hosting**: Netlify

---

## **Installation**

1. Clone the repository:
   ```bash
   git clone https://github.com/meali029/Portfolio.git
   ```

2. Navigate to the project directory:
   ```bash
   cd Portfolio
   ```

3. Install the dependencies:
   ```bash
   npm install
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open `http://localhost:5173` in your browser.

---

## **Scripts**

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Check the code with ESLint |

---

## **Adding a Project**

Projects are listed in `src/components/Project/project.json`. The first four entries appear on the home page.

```json
{
  "id": "my-project",
  "title": "My Project",
  "description": "A short summary of the project.",
  "status": "Active",
  "tech": ["React", "Node.js"],
  "website": "https://example.com/",
  "source": "https://github.com/username/my-project",
  "thumbnail": "/projects/my-project.webp"
}
```

- `id` is used in the page address (`/projects/my-project`).
- `status` is `Active` or `Working`.
- Leave out `website` if the project has no live site.
- Put the screenshot in `public/projects/`. Without a `thumbnail`, GitHub's repository card is shown.
- Optional fields for the detail page: `longDescription`, `features` (list), `challenges`, and `images` (list, shown for live projects).

---

## **Deployment**

The site is hosted on Netlify. Build with `npm run build` and publish the `dist/` folder. The `public/_redirects` file lets page addresses such as `/projects` load directly.

---

## **Contributing**

If you'd like to contribute to my portfolio, follow these steps:

1. Fork the repository.
2. Create a new branch (`git checkout -b feature/your-feature`).
3. Make your changes and commit them (`git commit -am 'Add new feature'`).
4. Push to the branch (`git push origin feature/your-feature`).
5. Create a new pull request.

---

## **License**

This project is licensed under the MIT License.

---

## **Contact**

You can reach out to me via email or LinkedIn.

- **Email**: mehboobaliali150@gmail.com
- **LinkedIn**: [Mehboob Ali](https://www.linkedin.com/in/mehboob-ali2004)
- **GitHub**: [meali029](https://github.com/meali029)
