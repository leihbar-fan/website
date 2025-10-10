import confetti from "canvas-confetti";
import { isReducedMotion } from "./media";

if (!isReducedMotion) {
  const elms = Array.from(
    document.querySelectorAll("[data-click=confetti]")
  ) as HTMLElement[];
  console.log(elms);
  elms.forEach((elm) => {
    elm.addEventListener("click", () => {
      console.log("click");
      const rect = elm.getBoundingClientRect();
      confetti({
        particleCount: 50,
        spread: 50,
        origin: {
          x: (rect.left + rect.width / 2) / window.innerWidth,
          y: (rect.top + rect.height / 2) / window.innerHeight,
        },
      });
    });
  });
}
