/* Copy the displayed citation; no external bibliographic service is required. */
document.addEventListener("click", async (event) => {
  const button = event.target.closest(".citation-button");
  if (!button) return;
  const row = button.closest(".paper");
  const status = row.querySelector(".citation-status");
  const citation = [row.querySelector(".authors").textContent.replace(/†/g, ""), row.querySelector("h3").textContent, row.querySelector(".venue").textContent].join(". ") + ".";
  try {
    if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(citation);
    else {
      const field = document.createElement("textarea"); field.value = citation;
      field.style.position = "fixed"; field.style.opacity = "0"; document.body.appendChild(field);
      field.select(); const ok = document.execCommand("copy"); field.remove(); button.focus();
      if (!ok) throw new Error("Copy unavailable");
    }
    status.textContent = "Copied";
  } catch (error) {
    status.textContent = "Copy unavailable. Select the citation text manually.";
  }
});
