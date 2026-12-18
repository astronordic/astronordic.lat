export function toast(message: string) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("is-open");
  clearTimeout(Number(el.dataset.timer));
  el.dataset.timer = String(setTimeout(() => el.classList.remove("is-open"), 2600));
}

const swapDur = () =>
  parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--text-swap-dur")) || 150;

/** transitions.dev text states swap: old label exits up, new one enters from below. */
function swapText(el: HTMLElement, next: string) {
  el.classList.add("is-exit");
  setTimeout(() => {
    el.textContent = next;
    el.classList.remove("is-exit");
    el.classList.add("is-enter-start");
    void el.offsetHeight; // reflow so the entrance transitions
    el.classList.remove("is-enter-start");
  }, swapDur());
}

/** Shows "Copiado" on the button's .t-text-swap label, then restores it. */
function confirmOn(btn: HTMLButtonElement) {
  const label = btn.querySelector<HTMLElement>(".t-text-swap");
  if (!label) return;
  label.dataset.label ??= label.textContent ?? "";
  clearTimeout(Number(label.dataset.timer));
  if (label.textContent !== "Copiado") swapText(label, "Copiado");
  label.dataset.timer = String(setTimeout(() => swapText(label, label.dataset.label!), 2000));
}

/** Buttons with [data-copy] copy their value; if the clipboard is blocked the toast still shows the text. */
export function bindCopyButtons() {
  document.querySelectorAll<HTMLButtonElement>("[data-copy]:not([data-bound])").forEach((btn) => {
    btn.dataset.bound = "";
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy!;
      try {
        await navigator.clipboard.writeText(value);
        confirmOn(btn);
        toast(`Usuário “${value}” copiado. Agora é só me adicionar no Discord.`);
      } catch {
        toast(`Meu usuário no Discord: ${value}`);
      }
    });
  });
}
