// The dialog itself receives initial focus, leaving Tab navigation intact.
export function openPanel(panel: HTMLDialogElement | null) {
  if (!panel) return;
  panel.setAttribute("autofocus", "");
  panel.showModal();
  panel.focus({ preventScroll: true });
  panel.scrollTo(0, 0);
}
