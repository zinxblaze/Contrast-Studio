(function () {
  "use strict";
// Reveal once, including rows inserted after the initial render.
function reveal(scope = document) {
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const observer = new IntersectionObserver(entries => {
    let order = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const el = entry.target;
      el.style.setProperty("--delay", Math.min(3, order++) * 90 + "ms");
      el.classList.add("shown");
      observer.unobserve(el);
    }
  }, { threshold: [0, .12], rootMargin: "0px 0px -3% 0px" });
  scope.querySelectorAll("[data-rise]:not(.rise)").forEach(el => {
    el.classList.add("rise");
    observer.observe(el);
  });
}
  const $ = (selector) => document.querySelector(selector);
  const foreground = $("#foreground");
  const background = $("#background");
  const foregroundHex = $("#foreground-hex");
  const backgroundHex = $("#background-hex");
  const sample = $("#sample");
  const ratio = $("#ratio");
  const results = $("#results");
  const status = $("#status");
  const output = $("#css-output");

  function setStatus(message, isError) {
    status.textContent = message;
    status.dataset.state = isError ? "error" : "ok";
  }

  function update() {
    $("#copy-status").textContent="";
    $("#copy-css").disabled=false;
    for(const preset of document.querySelectorAll("[data-preset]")) {
      preset.setAttribute("aria-pressed",preset.dataset.preset===foreground.value+","+background.value);
    }
    foregroundHex.value = foreground.value.toUpperCase();
    backgroundHex.value = background.value.toUpperCase();
    sample.style.color = foreground.value;
    sample.style.backgroundColor = background.value;
    try {
      const report = ContrastStudio.evaluate(foreground.value, background.value);
      ratio.textContent = `${report.ratio.toFixed(2)}:1`;
      $(".scale").style.setProperty("--point", (report.ratio - 1) * 5 + "%");
      results.innerHTML = "";
      const checks = [
        ["AA · normal text", report.aaNormal],
        ["AA · large text", report.aaLarge],
        ["AAA · normal text", report.aaaNormal],
        ["AAA · large text", report.aaaLarge],
      ];
      for (const [index,[label, passed]] of checks.entries()) {
        const item = document.createElement("li");
        const mark = document.createElement("span");
        mark.className = passed ? "pass" : "fail";
        mark.textContent = passed ? "PASS" : "FAIL";
        const text = document.createElement("span");
        text.textContent = label;
        const minimum=document.createElement("small");
        minimum.textContent = [4.5,3,7,4.5][index]+":1";
        item.append(text, minimum, mark);
        results.append(item);
      }
      output.value = `--text-color: ${foreground.value};\n--background-color: ${background.value};\n`;
      setStatus("", false);
    } catch (error) {
      ratio.textContent = "—";
      results.innerHTML = "";
      output.value = "";
      setStatus(error.message, true);
    }
  }

  function syncHex(input, picker, typing=false) {
    const raw = input.value;
    if(typing && !/^#?([a-f0-9]{3}|[a-f0-9]{6})$/i.test(raw)) return;
    try {
      const rgb = ContrastStudio.parseHex(input.value);
      const normalized = `#${rgb.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
      picker.value = normalized;
      input.value = normalized.toUpperCase();
      update();
      if(typing) input.value=raw;
    } catch (error) {
      $("#copy-css").disabled=true;
      setStatus(error.message, true);
    }
  }

  for (const [field,picker] of [[foregroundHex,foreground],[backgroundHex,background]]) {
    field.addEventListener("input",()=>syncHex(field,picker,true));
    field.addEventListener("keydown",event=>{if(event.key==="Enter")field.blur()});
  }
  $("#size").oninput=()=>{
    $("output").textContent=$("#specimen").style.fontSize=$("#size").value+"px";
  };
  $("#enlarge").onclick=()=>{
    const expanded=$(".poster").classList.toggle("expanded");
    $("#enlarge").setAttribute("aria-pressed", expanded);
    $("#enlarge").setAttribute("aria-label", expanded ? "Close preview" : "Expand preview");
    for(const node of document.querySelectorAll("header,.controls,#results-panel,#export,footer")) node.inert=expanded;
  };
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape" && $(".poster").classList.contains("expanded")) $("#enlarge").click();
  });
  $("#edit").onclick=()=>{
    $("#specimen").focus();
    getSelection().selectAllChildren($("#specimen"));
  };
  foreground.addEventListener("input", update);
  background.addEventListener("input", update);
  foregroundHex.addEventListener("change", () => syncHex(foregroundHex, foreground));
  backgroundHex.addEventListener("change", () => syncHex(backgroundHex, background));
  $("#swap").addEventListener("click", () => {
    const previous = foreground.value;
    foreground.value = background.value;
    background.value = previous;
    update();
  });
  $("#copy-css").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(output.value);
      $("#copy-status").textContent="CSS variables copied.";
    } catch (_) {
      output.select();
      $("#copy-status").textContent="Clipboard access was blocked. Copy the selected CSS manually.";
    }
  });
  for (const button of document.querySelectorAll("[data-preset]")) {
    button.addEventListener("click", () => {
      const [fg, bg] = button.dataset.preset.split(",");
      foreground.value = fg;
      background.value = bg;
      update();
    });
  }
  update();
  reveal();
})();
