import { $, choices, path, modal } from "./ui.js";
export function origins() {
  const origins = [
    [
      "Ethiopia",
      38,
      8,
      "Floral · citrus",
      "In the southern highlands, a washed coffee can suggest jasmine tea and fresh lemon.",
    ],
    [
      "Colombia",
      -75,
      5,
      "Caramel · orchard fruit",
      "Across the Andes, a cup can carry both caramel sweetness and the crisp acidity of apple.",
    ],
    [
      "Brazil",
      -46,
      -20,
      "Cocoa · nuts",
      "In Minas Gerais, look for soft acidity, a rounded body and a finish reminiscent of toasted nuts.",
    ],
  ];
  const markers = origins.map(([name, x, y], i) => {
    let b = document.createElement("button");
    b.setAttribute("aria-label", name);
    b.style.left = 50 + x / 3.6 + "%";
    b.style.top = 50 - y / 1.8 + "%";
    b.onclick = () => selectPlace(i);
    $(".map").append(b);
    return b;
  });
  const selectPlace = choices("#places", origins, ([, , , taste, story], i) => {
    markers.forEach((b, j) => b.setAttribute("aria-pressed", j === i));
    $("#place").innerHTML = "<em>" + taste + "</em><p>" + story + "</p>";

    const [region, detail, src] = [
      [
        "Worka Chelichele, Gedeb",
        "1,900–2,200 m · Fully washed",
        "emea/offerings/yirgacheffe-gedeb-chelichele-gr-1-fully-washed",
      ],
      [
        "San Agustín, Huila",
        "1,650–1,900 m · Fully washed",
        "na/offerings/san-agustin-huila-fw",
      ],
      [
        "Mantiqueira, Minas Gerais",
        "1,100–1,400 m · Natural",
        "na/offerings/ondas-da-mantiqueira-natural",
      ],
    ][i];
    $("#place").insertAdjacentHTML(
      "beforeend",
      "<strong>" +
        region +
        "</strong><br>" +
        detail +
        '<br><a class="credit" href="https://sucafina.com/' +
        src +
        '">Example lot · Sucafina ↗</a>',
    );
  });
}
export function sensory() {
  const flavors = [
    ["Floral", "Jasmine · rose"],
    ["Fruit", "Peach · cherry"],
    ["Citrus", "Orange · lemon"],
    ["Sweet", "Honey · caramel"],
    ["Nutty", "Almond · walnut"],
    ["Roasted", "Cocoa · toast"],
  ];
  const wheel = $("#flavors");
  flavors.forEach(([name], i) =>
    wheel.insertAdjacentHTML(
      "beforeend",
      '<g role="button" tabindex="0" aria-label="' +
        name +
        '" transform="rotate(' +
        i * 60 +
        ')"><path d="M-75 -132 A152 152 0 0 1 75 -132 L41 -73 A84 84 0 0 0 -41 -73 Z" fill="' +
        ["#874d4b", "#8a392c", "#995223", "#835020", "#65432d", "#50322b"][i] +
        '" stroke="#deb882"/><text y="-114" text-anchor="middle" transform="rotate(' +
        (i > 1 && i < 5 ? 180 : 0) +
        ' 0 -118)">' +
        name +
        "</text></g>",
    ),
  );
  const slices = [...wheel.querySelectorAll("g")];
  slices.forEach((s, i) => {
    const activate = () => {
      slices.forEach((t) => t.setAttribute("aria-pressed", s === t));
      $("#note").innerHTML = "<em>" + flavors[i][0] + "</em>" + flavors[i][1];
    };
    s.onclick = activate;
    s.onmouseenter = activate;
    s.onkeydown = (e) => {
      if ([" ", "Enter"].includes(e.key)) {
        e.preventDefault();
        activate();
      }
    };
  });
  slices[0].onclick();
}
