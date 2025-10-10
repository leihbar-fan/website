import { isReducedMotion } from "../scripts/media";

const MAX_X = 3;
const MAX_Y = 10;
const RANGE_X = 700;
const RANGE_Y = 500;

if (!isReducedMotion) {
  const followMouse = Array.from(
    document.querySelectorAll("[data-rotate=follow-mouse]")
  ) as HTMLElement[];

  document.addEventListener("mousemove", (e) => {
    followMouse.forEach((elm) => {
      const rect = elm.getBoundingClientRect();
      const center = {
        left: rect.left + rect.width / 2,
        top: rect.top + rect.height / 2,
      };
      elm.style.transform = `rotateX(${Math.round(
        (Math.min(center.top - e.clientY, RANGE_Y) / RANGE_Y) * MAX_X
      )}deg) rotateY(${Math.round(
        (Math.min(center.left - e.clientX, RANGE_X) / RANGE_X) * MAX_Y * -1
      )}deg)`;
    });
  });
}
