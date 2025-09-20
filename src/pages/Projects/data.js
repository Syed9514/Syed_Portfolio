// src/pages/Projects/data.js

// in data.js
// import sldImg from '../../../public/assets/projects/SLDpic.jpg'; // adjust path from data.js file



export const projects = [
  {
    id: 'ecommerce',
    title: 'E‑Commerce Website',
    cover: '/assets/projects/ecommerce.png',   // put an image there
    intro:
      'React remake of my old store with Redux cart & modern UI.',
    paragraphs: [
      `This project began as a refactor of my vanilla‑JS storefront. 
       React and Redux gave me predictable state, reusable components, and routing.`,
      `Key features: **Redux Toolkit** slices for cart & theme, 
       **React Router v6** nested routes, and a fully responsive grid.`,
      `The legacy HTML/CSS version is still available on a separate branch
       for comparison.`,
    ],
    tech: ['React', 'Redux', 'React‑Router'],
    repo: '',   // fill later
    live: '',   // optional
    date: '2025‑07‑15',
  },
  // ⬇︎ add more objects the same way
  {
  id: 'sign-language',
  title: 'Sign Language Detection',
  cover: '/assets/projects/SLDpic.jpg',  // ✅ correct path
  intro:
    'Real‑time gesture‑to‑text app using MediaPipe and CNN for accessible communication.',
  paragraphs: [
    `This project captures webcam frames, isolates hand landmarks via **MediaPipe Hands**, and sends them to a custom‑trained CNN classifier.`,
    `Each classified gesture converts to text on screen and can be spoken aloud using the Web Speech API. The goal is to bridge communication for deaf or mute users.`,
    `Key tech: TensorFlow/Keras model exported to a lightweight .h5, live video handled with React hooks and OpenCV.js.`,
  ],
  tech: ['React', 'Python', 'MediaPipe', 'OpenCV', 'TensorFlow', 'Flask'],
  repo: '',     // fill later
  live: '',     // optional
  date: '2025‑07‑18',
  },


];
