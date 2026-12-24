import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import Project from "./Project";
import { projects } from "./projects";

const slug = window.location.pathname.match(/\/projects\/([^/]+)/)?.[1];
const project = projects.find((p) => p.slug === slug);
if (project) document.title = `${project.name} | Aman Tiwari`;

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>{project ? <Project p={project} /> : <App />}</React.StrictMode>,
);

// The page is drawn after load, so jump to #sections once it exists.
if (window.location.hash) {
  requestAnimationFrame(() => setTimeout(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: "instant" }), 60));
}
