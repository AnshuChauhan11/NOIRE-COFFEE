import { $, choices, path, modal } from "./ui.js";
export function collectionView(motion, smooth) {
  const dialog = $("dialog");
  const products = [
    [
      "Midnight Reserve",
      "Dark",
      "Dark chocolate, smoked caramel and toasted walnut.",
      "A weighty cup with a long, bittersweet finish.",
      "Brazil",
      "French Press",
      "#24150f",
    ],
    [
      "Golden Hour",
      "Medium",
      "Honey, almond and golden citrus.",
      "A rounded sweetness gives way to a bright citrus finish.",
      "Colombia",
      "Espresso",
      "#573015",
    ],
    [
      "First Light",
      "Light",
      "Jasmine, stone fruit and delicate florals.",
      "A fragrant, tea-like cup with a soft peach finish.",
      "Ethiopia",
      "Pour Over",
      "#393b26",
    ],
  ];
  const collection = $("#collection"),
    pack = $(".pack img"),
    profile = $("#profile");
  let current = 0,
    slide = 0;
  function product(i, animate = true) {
    current = (i + 3) % 3;
    let [name, level, notes, desc, , , color] = products[current];
    collection.style.background = color;
    pack.srcset = path(current + "-sm") + " 400w, " + path(current) + " 512w";
    pack.src = path(current);
    pack.alt = name + " coffee pouch";
    profile.innerHTML =
      "<h2>" +
      name.split(" ").join("<br>") +
      "</h2><small>" +
      level +
      ' roast &nbsp; <span aria-hidden="true">' +
      "●".repeat(5 - current * 2) +
      "○".repeat(current * 2) +
      "</span></small><em>" +
      notes +
      "</em><p>" +
      desc +
      "</p>";
    $("#count").textContent = "0" + (current + 1) + " / 03";
    if (motion && animate)
      gsap.fromTo(
        [pack, ...profile.children],
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, stagger: 0.055, duration: 0.45, overwrite: true },
      );
  }
  product(0, false);
  let x, initialY;
  collection.ontouchstart = (e) => {
    x = e.touches[0].clientX;
    initialY = e.touches[0].clientY;
  };
  collection.ontouchend = (e) => {
    let d = e.changedTouches[0].clientX - x;
    if (
      Math.abs(d) > 60 &&
      Math.abs(d) > Math.abs(e.changedTouches[0].clientY - initialY)
    )
      step(-Math.sign(d));
  };
  $("#details").onclick = () => {
    const [name, level, notes, desc, origin, method] = products[current];
    modal(
      "<small>" +
        level +
        ' roast</small><h3 id="title">' +
        name +
        "</h3><p>" +
        notes +
        " " +
        desc +
        "</p><p>Origin inspiration · " +
        origin +
        "<br>Recommended method · " +
        method +
        '</p><a class="link" href="#brew">Open brewing guide →</a>',
      false,
    );
    const a = $("#content a");
    a.href = "ritual.html?method=" + [2, 0, 1][current] + "#brew";
    const related = document.createElement("button");
    related.className = "link more";
    related.textContent = "Also try " + products[(current + 1) % 3][0] + " →";
    related.onclick = () => {
      dialog.close();
      if (filter) filter(0);
      step(1);
      $("#details").focus();
    };
    $("#content").append(document.createElement("br"), related);
  };
  let filter;
  function step(d) {
    if (collection.querySelector(".controls").hidden) return;
    product(current + d);
  }
  if ($("#roasts"))
    filter = choices(
      "#roasts",
      [["All"], ["Dark"], ["Medium"], ["Light"]],
      (_, i) => {
        collection.querySelector(".controls").hidden = !!i;
        if (i) product(i - 1);
      },
    );
  collection.querySelector(".prev").onclick = () => step(-1);
  collection.querySelector(".next").onclick = () => step(1);
  document.addEventListener("keydown", (e) => {
    if (
      dialog.open ||
      e.target.closest("input,textarea,#webgl,select") ||
      collection.querySelector(".controls").hidden
    )
      return;
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    if (
      collection.contains(document.activeElement) ||
      document
        .elementFromPoint(innerWidth / 2, innerHeight / 2)
        ?.closest("#collection")
    )
      step(d);
  });
}
