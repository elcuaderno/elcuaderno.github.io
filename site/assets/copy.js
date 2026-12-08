// A Copy button on each command block. Without this script, or without the
// clipboard (a page not served over HTTPS), the blocks stay as they are.
if (navigator.clipboard) {
  for (const pre of document.querySelectorAll("pre")) {
    const block = document.createElement("div");
    block.className = "command";
    pre.replaceWith(block);
    block.append(pre);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "copy";
    button.textContent = "Copy";
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(pre.textContent.trim());
        button.textContent = "Copied";
      } catch {
        button.textContent = "Not copied";
      }
      setTimeout(() => {
        button.textContent = "Copy";
      }, 2000);
    });
    block.append(button);
  }
}
