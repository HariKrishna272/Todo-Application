// Progressive enhancement: intercept form submits to keep SPA-like feel.
document.addEventListener("click", (e) => {
  const el = e.target.closest("form.inline button");
  if (!el) return;

  const form = e.target.closest("form");
  if (!form) return;
  e.preventDefault();

  fetch(form.action, {
    method: "POST",
    headers: { "Accept": "application/json" },
  }).then(() => window.location.reload()).catch(() => window.location.reload());
});
