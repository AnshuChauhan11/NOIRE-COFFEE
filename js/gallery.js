import { $, path, modal, choices } from "./ui.js";
export function gallery() {
  const images = [
    ["0", "Midnight Reserve", "Packaging"],
    ["beans", "Inside the roast", "Macro"],
    ["shot", "The extraction", "Brewing"],
    ["clay", "Shaping the cup", "Craft"],
    ["farm", "Minas Gerais, Brazil", "Land"],
    ["pour", "The morning pour", "Brewing"],
    ["1", "Golden Hour", "Packaging"],
    ["hero", "Gold and ceramic", "Craft"],
    ["2", "First Light", "Packaging"],
  ];
  let active, index, x;
  const dialog = $("dialog");
  function lightbox(i) {
    index = (i + active.length) % active.length;
    const [id, name] = active[index];
    dialog.classList.add("lightbox");
    modal(
      '<img src="' +
        path(id) +
        '" alt="' +
        name +
        '"><h3 id="title" aria-live="polite">' +
        name +
        "</h3>",
      active.length > 1,
    );
  }
  dialog.addEventListener("close", () => dialog.classList.remove("lightbox"));
  function render([category]) {
    active = $("#filters")
      ? images.filter((item) => category === "All" || category === item[2])
      : images.slice(0, 6);
    $("#grid").replaceChildren(
      ...active.map(([id, name, group], i) => {
        const b = document.createElement("button");
        b.className = group === "Packaging" ? "bag" : "";
        b.innerHTML =
          '<figure><img loading="lazy" src="' +
          path(id) +
          '" srcset="' +
          path(id + "-sm") +
          " 400w, " +
          path(id) +
          " " +
          ({ hero: 1586, farm: 1800 }[id] ||
            (group === "Packaging" ? 512 : 627)) +
          'w" sizes="(max-width:650px) 90vw, 50vw" alt=""></figure><figcaption>0' +
          (i + 1) +
          " / " +
          name +
          "</figcaption>";
        b.onclick = () => lightbox(i);
        return b;
      }),
    );
    ScrollTrigger.refresh();
  }
  if ($("#filters"))
    choices(
      "#filters",
      [["All"], ...Array.from(new Set(images.map((i) => i[2])), (c) => [c])],
      render,
    );
  else render(["All"]);
  $("dialog .next").onclick = () => lightbox(index + 1);
  $("dialog .prev").onclick = () => lightbox(index - 1);
  dialog.addEventListener("keydown", (e) => {
    if (!dialog.classList.contains("lightbox")) return;
    if (e.key === "ArrowRight") lightbox(index + 1);
    if (e.key === "ArrowLeft") lightbox(index - 1);
  });
  dialog.ontouchstart = (e) => (x = e.touches[0].clientX);
  dialog.ontouchend = (e) => {
    const dx = x - e.changedTouches[0].clientX;
    if (dialog.classList.contains("lightbox") && Math.abs(dx) > 55)
      lightbox(index + Math.sign(dx));
  };
}
