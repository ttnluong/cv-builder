# CV Builder

A CV builder made with React and Vite, as part of [The Odin Project](https://www.theodinproject.com/lessons/node-path-react-new-cv-application) curriculum. Fill in your details on the left and watch an A4-style CV update live on the right.

**Live demo:** (https://cv-builder.ttnluong.workders.dev)

## Features

- Live preview that updates while you type
- Three sections: general info, education and practical experience
- Add as many education and experience entries as you need
- Submit an entry to see it as a summary, then edit it again with all values kept
- Delete an entry with an inline confirmation
- Responsibilities are shown as bullet points, one per line
- Example CV prefilled on first load

## Built with

- React (hooks, controlled components, lifting state up)
- Vite
- Plain CSS with custom properties

## Project structure

```
src/
  components/   PersonalSection, ExperienceSection, EducationSection,
                FormSection, FormElement, CVPreview
  styles/       one CSS file per component, plus App.css
  App.jsx       holds all state and handlers
  index.css     global styles and :root variables
```

## What I learned

- Keeping all state in one parent and passing data and handlers down as props
- Updating objects and lists in state without mutating them
- Rendering lists with keys and conditional rendering with `&&`
- Layout with CSS grid, including keeping an A4 aspect ratio
