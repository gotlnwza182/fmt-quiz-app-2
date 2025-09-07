export function renderHome(root: HTMLElement) {
  root.innerHTML = `<main
      class="px-6 py-8 mx-auto grid grid-cols-1 gap-10 xl:grid-cols-2 md:gap-16 xl:gap-32 md:max-w-5/6 xl:max-w-4/5 "
    >
      <div class="text-blue-900 dark:text-white">
        <h2 class="text-preset-2 font-light ">Welcome to the</h2>
        <h1 class="text-preset-2">Frontend Quiz!</h1>
        <p class="text-grey-500 text-preset-5 mt-2 dark:text-blue-300">
          Pick a subject to get started.s
        </p>
      </div>
      <div class="flex flex-col gap-4 md:gap-6 xl:gap-4">
        <label
          for="html"
          class="flex items-center p-4 bg-white rounded-xl xl:p-6 hover:outline-2 hover:outline-orange-400 active:outline-2 active:outline-orange-400 cursor-pointer dark:bg-blue-850"
        >
          <input onclick="location.hash='quiz/html'" id="html" name="html" value="html" hidden />
          <div
            class="w-10 h-10 md:w-14 md:h-14 bg-orange-50 flex items-center justify-center rounded-[6px]"
          >
            <img
              src="/images/icon-html.svg"
              alt="icon-html"
              class="w-[28.57px] h-[28.57px] md:w-10 md:h-10"
            />
          </div>
          <h4 class="text-grey-900 text-preset-4 ml-4 uppercase">HTML</h4>
        </label>

        <label
          for="css"
          class="flex items-center p-4 bg-white rounded-xl xl:p-6 hover:outline-2 hover:outline-green-500 active:outline-2 active:outline-green-500 cursor-pointer dark:bg-blue-850"
        >
          <input onclick="location.hash='quiz/css'" id="css" name="css" type="button" value="css" hidden />
          <div
            class="w-10 h-10 md:w-14 md:h-14 bg-green-100 flex items-center justify-center rounded-[6px]"
          >
            <img
              src="/images/icon-css.svg"
              alt="icon-css"
              class="w-[28.57px] h-[28.57px] md:w-10 md:h-10"
            />
          </div>
          <h4 class="text-grey-900 text-preset-4 ml-4 uppercase">CSS</h4>
        </label>

        <label
          for="javascript"
          class="flex items-center p-4 bg-white rounded-xl xl:p-6 hover:outline-2 hover:outline-blue-500 active:outline-2 active:outline-blue-500 cursor-pointer dark:bg-blue-850"
        >
          <input
          onclick="location.hash='quiz/javascript'"
            id="javascript"
            name="javascript"
            type="button"
            value="javascript"
            hidden
          />
          <div
            class="w-10 h-10 md:w-14 md:h-14 bg-blue-50 flex items-center justify-center rounded-[6px]"
          >
            <img
              src="/images/icon-js.svg"
              alt="icon-javascript"
              class="w-[28.57px] h-[28.57px] md:w-10 md:h-10"
            />
          </div>
          <h4 class="text-grey-900 text-preset-4 ml-4 uppercase">javascript</h4>
        </label>

        <label
          for="accessibility"
          class="flex items-center p-4 bg-white rounded-xl xl:p-6 hover:outline-2 hover:outline-purple-600 active:outline-2 active:outline-purple-600 cursor-pointer dark:bg-blue-850"
        >
          <input
          onclick="location.hash='quiz/accessibility'"
            id="accessibility"
            name="accessibility"
            type="button"
            value="accessibility"
            hidden
          />
          <div
            class="w-10 h-10 md:w-14 md:h-14 bg-purple-100 flex items-center justify-center rounded-[6px]"
          >
            <img
              src="/images/icon-accessibility.svg"
              alt="icon-accessibility"
              class="w-[28.57px] h-[28.57px] md:w-10 md:h-10"
            />
          </div>
          <h4 class="text-grey-900 text-preset-4 ml-4 uppercase">
            accessibility
          </h4>
        </label>
      </div>
    </main>`;
}
