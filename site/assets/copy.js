// A Copy button on each command block. Without this script, or without the
// clipboard (a page not served over HTTPS), the blocks stay as they are.
if (navigator.clipboard) {
  // Says the result to a screen reader, which does not read a button's new text.
  const status = document.createElement("div");
  status.className = "visually-hidden";
  status.setAttribute("role", "status");
  document.body.append(status);

  for (const pre of document.querySelectorAll("pre")) {
    const block = document.createElement("div");
    block.className = "command";
    pre.replaceWith(block);
    block.append(pre);

    const command = pre.textContent.trim();
    const button = document.createElement("button");
    button.type = "button";
    button.className = "copy";
    button.textContent = "Copy";
    button.setAttribute("aria-label", `Copy: ${command.replace(/\s+/g, " ")}`);
    let timer;
    button.addEventListener("click", async () => {
      clearTimeout(timer);
      status.textContent = "";
      try {
        await navigator.clipboard.writeText(command);
        button.textContent = "Copied";
      } catch {
        button.textContent = "Not copied";
      }
      status.textContent = button.textContent;
      clearTimeout(timer);
      timer = setTimeout(() => {
        button.textContent = "Copy";
      }, 2000);
    });
    block.append(button);
  }
}
