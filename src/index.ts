import { banana } from "./banana";

document.addEventListener("DOMContentLoaded", () => {
  document.querySelector("div#content")!.innerHTML = banana();
});
