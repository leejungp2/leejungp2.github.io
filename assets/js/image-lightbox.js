document.addEventListener("click", (event) => {
  const videoLink = event.target.closest('.publication-button[href^="/"][href$=".mp4"]');
  const link = videoLink || event.target.closest(
    ".project-figure a[href], .project-media-grid a[href], .publication-figure a[href]"
  );
  if (!link || (!videoLink && !/\.(?:png|jpe?g|webp|gif|svg)(?:$|\?)/i.test(link.href))) return;
  if (videoLink && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) return;

  const dialog = document.createElement("dialog");
  if (!dialog.showModal) return;

  event.preventDefault();

  dialog.className = "image-lightbox";
  const previewLabel = videoLink ? "Video preview" : "Image preview";
  dialog.setAttribute("aria-label", previewLabel);

  const media = document.createElement(videoLink ? "video" : "img");
  media.src = link.href;
  if (videoLink) {
    media.controls = true;
    media.autoplay = true;
    media.playsInline = true;
  } else {
    media.alt = link.querySelector("img")?.alt || "Enlarged project image";
  }

  const close = document.createElement("button");
  close.className = "image-lightbox-close";
  close.type = "button";
  close.setAttribute("aria-label", `Close ${previewLabel.toLowerCase()}`);
  close.textContent = "×";
  close.addEventListener("click", () => dialog.close());

  dialog.append(media, close);
  dialog.addEventListener("click", (clickEvent) => {
    if (clickEvent.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    if (videoLink) {
      media.pause();
      media.removeAttribute("src");
      media.load();
    }
    dialog.remove();
  }, { once: true });
  document.body.append(dialog);
  dialog.showModal();
});
