import type { JourneyStepData } from "../types/step";

export const STEPS: JourneyStepData[] = [
  { id: "basics", icon: "🌱", title: "Programming basics & OOP", text: "Started with the fundamentals: logic, problem solving and object-oriented programming." },
  { id: "flutter", icon: "📱", title: "Dart & Flutter", text: "Moved to mobile development, learned Dart and Flutter, and have been building with it for 3 years." },
  { id: "backend", icon: "🔌", title: "Connecting to backends", text: "Learned how apps talk to servers and how to connect a frontend to a backend through REST APIs." },
  { id: "sanad", icon: "🎓", title: "Sanad training, 120 hours", text: "Joined Sanad's training to learn web development, project management and Agile methodologies while working with a team." },
  { id: "git", icon: "🔀", title: "Git & GitHub", text: "Learned version control and how to collaborate on shared code with Git and GitHub." },
  { id: "figma", icon: "🎨", title: "Figma to code", text: "Learned to turn ready-made Figma designs into clean, responsive interfaces." },
  { id: "learning", icon: "💻", title: "Still learning", text: "Always curious, always improving. The next step is already loading", blink: true },
];
