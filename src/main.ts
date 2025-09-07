import "./style.css";
import { renderHome } from "./components/home.ts";
import { renderQuiz } from "./components/quiz.ts";

interface quizType {
  title: string;
  icon: string;
  questions: {
    question: string;
    options: string[];
    answer: string;
  }[];
}

let quizzes: quizType[];

async function loadData() {
  try {
    const res = await fetch("/data.json");
    if (!res.ok) throw new Error("Oops! Something went wrong.");
    const data = await res.json();
    quizzes = data.quizzes;
    router();
  } catch (error) {
    console.error(error);
  }
}

function handleLogo(name: string) {
  const logoBg = document.getElementById("logoBg") as HTMLElement;
  const logo = document.getElementById("logoImg") as HTMLImageElement;
  const logoText = document.getElementById("logoText") as HTMLParagraphElement;
  logo.classList.remove("hidden");
  if (name === "html") {
    logo.src = "/images/icon-html.svg";
    logoText.innerText = "HTML";
    logoBg.classList.add("bg-orange-50");
  } else if (name === "css") {
    logo.src = "/images/icon-css.svg";
    logoText.innerText = "CSS";
    logoBg.classList.add("bg-green-100");
  } else if (name === "javascript") {
    logo.src = "/images/icon-js.svg";
    logoText.innerText = "Javascript";
    logoBg.classList.add("bg-blue-50");
  } else if (name === "accessibility") {
    logo.src = "/images/icon-accessibility.svg";
    logoText.innerText = "accessibility";
    logoBg.classList.add("bg-purple-100");
  }
}

function router() {
  const logo = document.getElementById("logoImg") as HTMLImageElement;
  const logoBg = document.getElementById("logoBg") as HTMLElement;
  const logoText = document.getElementById("logoText") as HTMLParagraphElement;

  const app = document.getElementById("app") as HTMLElement;
  const route = location.hash.slice(1) || "home";

  if (route === "home") {
    logo.classList.add("hidden");
    logoText.innerText = "";
    logoBg.classList.remove(
      "bg-orange-50",
      "bg-green-100",
      "bg-blue-50",
      "bg-purple-100"
    );
    renderHome(app);
  } else if (route.startsWith("quiz/")) {
    const key: string = route.split("/")[1];
    const value: {
      html: number;
      css: number;
      javascript: number;
      accessibility: number;
    } = {
      html: 0,
      css: 1,
      javascript: 2,
      accessibility: 3,
    };

    handleLogo(key);

    renderQuiz(app, quizzes[value[key as keyof typeof value]]);
  }
}

const theme = document.getElementById("theme") as HTMLInputElement;

theme.addEventListener("change", (e: Event) => {
  const htmlTag = document.documentElement;
  const target = e.target as HTMLInputElement;
  console.log(target.checked);
  if (!target.checked) {
    htmlTag.classList.remove("dark");
  } else {
    htmlTag.classList.add("dark");
  }

  // if (!checked) {
  // }
});

window.addEventListener("hashchange", router);
window.addEventListener("load", loadData);
