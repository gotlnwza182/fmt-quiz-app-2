interface questionType {
  question: string;
  options: string[];
  answer: string;
}

interface quizType {
  title: string;
  icon: string;
  questions: questionType[];
}

export function renderQuiz(root: HTMLElement, quiz: quizType) {
  console.log(quiz);
  let num: number = 0;
  let score: number = 0;

  function escapeHTML(str: string): string {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function showQuestion() {
    const q: questionType = quiz.questions[num];
    const val: number = ((num + 1) / quiz.questions.length) * 100;

    root.innerHTML = `<main
      class="px-6 py-8 mx-auto grid grid-cols-1 gap-10 xl:grid-cols-2 md:gap-16 xl:gap-32 md:max-w-5/6 xl:max-w-289.5"
    >
      <div class="text-blue-900 relative dark:text-white">
        <h2 id="quizStatus" class="text-preset-6 text-grey-500 dark:text-blue-300">Question ${
          num + 1
        } of ${quiz.questions.length}</h2>
        <h1 id="questionScore" class="text-preset-3 mt-4 mb-6">
          ${q.question}
        </h1>
        <div 
          class="w-full h-4 rounded-full bg-white p-1 xl:absolute xl:bottom-25 dark:bg-blue-850"
        ><div id="progressBar" class=" h-2  w-full rounded-full bg-purple-600"></div></div>
      </div>

      <form id="quizForm" class="flex flex-col gap-4 md:gap-6 xl:gap-4">

      ${q.options
        .map(
          (opt, i) => `<label
          class="flex items-center justify-between p-4 bg-white rounded-3xl xl:p-6 hover:outline-2 hover:outline-purple-600 has-[:checked]:outline-2 has-[:checked]:outline-purple-600 cursor-pointer hover:[&>div]:[&>div]:bg-purple-600 hover:[&>div]:[&>div]:[&>span]:text-white dark:bg-blue-850"
        >
          <div class="flex items-center ">
            <input
              name="answer"
              type="radio"
              value="${opt}"
              class="peer hidden"
            />
            <div
              class="w-10 h-10 md:w-14 md:h-14 bg-grey-50 flex items-center justify-center rounded-xl peer-checked:bg-purple-600 peer-checked:[&>span]:text-white"
            >
              <span class="uppercase text-preset-4 text-grey-500">${String.fromCharCode(
                97 + i
              )}</span>
            </div>
            <h4 class="text-grey-900 text-preset-4 ml-4  ">${escapeHTML(
              opt
            )}</h4>
          </div>
          <span id="statusIcon" ></span>
        </label>`
        )
        .join("")}


        <button
        id="submitBtn"
          type="submit"
          
          class="text-preset-4 text-white bg-purple-600 rounded-3xl p-4 hover:scale-105 duration-300 hover:cursor-pointer md:mt-2 disabled:bg-purple-300"
        >
          Submit Answer
        </button>
        <span id="noSelectedError" class=" items-center gap-2 justify-center text-preset-5 text-red-500 hidden dark:text-grey-50"><img src="/images/icon-error.svg" alt="icon-error" />Please select an answer</span>
      </form>
      </main>`;

    const form = document.getElementById("quizForm") as HTMLFormElement;
    const submitBtn = document.getElementById("submitBtn") as HTMLButtonElement;
    const labels = form.querySelectorAll("label");
    const progressBar = document.getElementById("progressBar") as HTMLElement;

    progressBar.style.width = `${val}%`;
    console.log(val);

    labels.forEach((label) => {
      const input = label.querySelector("input") as HTMLInputElement;

      input.addEventListener("change", () => {
        submitBtn.disabled = false;
        const noSelectedError = document.getElementById(
          "noSelectedError"
        ) as HTMLSpanElement;

        noSelectedError.classList.add("hidden");
        noSelectedError.classList.remove("flex");
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const checked = form.querySelector<HTMLInputElement>(
        "input[name='answer']:checked"
      );

      if (!checked) {
        submitBtn.disabled = true;
        const noSelectedError = document.getElementById(
          "noSelectedError"
        ) as HTMLSpanElement;

        noSelectedError.classList.remove("hidden");
        noSelectedError.classList.add("flex");
        return;
      }

      // const labels = form.querySelectorAll("label");

      labels.forEach((label) => {
        const input = label.querySelector("input") as HTMLInputElement;
        const spans = label.querySelectorAll("span");
        const statusIcon = spans[1];

        input.disabled = true;
        if (input.checked && input.value === q.answer) {
          label.classList.remove("has-[:checked]:outline-purple-600");
          label.classList.add(
            "has-[:checked]:outline-green-500",
            "has-[:checked]:[&>div]:[&>div]:bg-green-500"
          );
          statusIcon.innerHTML = `<img src="/images/icon-correct.svg" alt="icon-correct" class="w-6 h-6 md:w-7.5 md:h-7.5"/>`;
        }

        if (input.checked && input.value !== q.answer) {
          label.classList.add(
            "has-[:checked]:outline-red-500",
            "has-[:checked]:[&>div]:[&>div]:bg-red-500"
          );
          statusIcon.innerHTML = `<img src="/images/icon-incorrect.svg" alt="icon-incorrect" class="w-6 h-6 md:w-7.5 md:h-7.5"/>`;

          labels.forEach((label) => {
            const input = label.querySelector("input") as HTMLInputElement;
            const spans = label.querySelectorAll("span");
            const statusIcon = spans[1];
            if (input.value === q.answer) {
              statusIcon.innerHTML = `<img src="/images/icon-correct.svg" alt="icon-correct" class="w-6 h-6 md:w-7.5 md:h-7.5"/>`;
            }
          });
        }
      });

      if (checked.value === q.answer) {
        score++;
      }

      submitBtn.textContent = "Next Question";
      submitBtn.type = "button";

      submitBtn.addEventListener("click", () => {
        num++;

        if (num < quiz.questions.length) {
          showQuestion();
        } else {
          const quizStatus = document.getElementById(
            "quizStatus"
          ) as HTMLHeadingElement;
          const questionScore = document.getElementById(
            "questionScore"
          ) as HTMLHeadingElement;
          quizStatus.textContent = "Quiz completed";
          questionScore.textContent = "You scored...";

          form.innerHTML = `
            <div class="max-w-244">
      <div
        class="bg-white flex flex-col items-center justify-center p-8 rounded-3xl"
      >
        <div class="flex gap-4 items-center">
          <div
            id="resultLogoBg"
            class="w-14 h-14 rounded-lg flex items-center justify-center"
          >
            <img
              src="${quiz.icon}"
              alt="quiz-icon"
              class="w-7 h-7 md:w-10 md:h-10"
            />
          </div>
          <p class="text-prese-4 text-blue-900">${quiz.title}</p>
        </div>
        <h1 class="text-preset-1 text-blue-900 mt-16">${score}</h1>
        <p class="text-preset-5 text-grey-500">out of ${quiz.questions.length}</p>
      </div>
      <button
          onclick="location.hash='home'"
        type="button"
        class="text-preset-4 w-full text-white bg-purple-600 rounded-3xl p-4 mt-4 hover:scale-105 duration-300 hover:cursor-pointer md:mt-8"
      >
        Play Again
      </button>
    </div>
          `;

          function handleLogo() {
            const resultLogoBg = document.getElementById(
              "resultLogoBg"
            ) as HTMLElement;

            if (quiz.title === "HTML") {
              resultLogoBg.classList.add("bg-orange-50");
            } else if (quiz.title === "CSS") {
              resultLogoBg.classList.add("bg-green-100");
            } else if (quiz.title === "JavaScript") {
              resultLogoBg.classList.add("bg-blue-50");
            } else if (quiz.title === "Accessibility") {
              resultLogoBg.classList.add("bg-purple-100");
            }
          }
          handleLogo();
        }
      });
    });
  }
  showQuestion();
}
