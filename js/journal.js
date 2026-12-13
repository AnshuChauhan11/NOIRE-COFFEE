import { $, choices } from "./ui.js";
const texts = [
  [
    "Put two roasted beans on a white plate. One is the color of a hazelnut. The other looks nearly black. Before you taste either coffee, break a bean open and smell the inside. Which one reminds you of fruit? Which makes you think of toast?",
    "As the seed takes on heat, its sugars and amino acids react. The smell of green grain gives way to bread crust, nuts and caramel. Take the roast further and those impressions can deepen into cocoa, smoke and a dry bitterness. A bean’s color alone cannot tell you how sweet the cup will be.",
    "For a useful comparison, choose two roasts of the same coffee. Weigh equal doses, use the same water and brew them side by side. Taste each twice, first while warm and again after five minutes. Write a word for the finish. Often that last impression tells you more about your preference than the first sip.",
  ],
  [
    "Start with twenty grams of freshly ground coffee. Level the bed in a rinsed filter and slowly add sixty grams of water. Put the kettle down. For the next forty seconds, watch the surface.",
    "The little domes that rise through the grounds are pockets of gas escaping. Roasting leaves carbon dioxide in the bean. Water helps it find a way out. This first wetting is known as the bloom. Its most practical purpose is to give every part of the bed a chance to get wet.",
    "Look for pale, dry islands along the edge. A gentle swirl can bring them into contact with water. Resume pouring in small circles until the scale reads 320 grams. Let the last water drain. If you repeat the brew tomorrow, keep the grind and dose the same and change the length of that first pause. Taste the difference before you decide which version to keep.",
  ],
  [
    "There is a shelf of cups in the kitchen, yet one of them is always in the drying rack. Its glaze is faintly crazed. A thumb fits neatly into the small hollow at the top of its handle.",
    "A potter makes dozens of decisions before a cup reaches that shelf. How far should the lip turn out? Where should a finger rest? A thick base gives the vessel weight. A fine rim changes the way a small sip meets the tongue. Even the sound of the cup settling on a table becomes familiar.",
    "Pour the same brew into two very different vessels. Try a wide bowl first, then a narrow cup. Notice where your nose sits, how quickly the surface cools and whether you lift it with one hand or two. The coffee came from one pot. The gestures belong to the cups.",
  ],
  [
    "There is a small scale under the espresso cup and a timer beside the machine. Together they describe a shot in three numbers. Start with 18 grams of dry coffee, aim for 36 grams in the cup and note how many seconds it takes.",
    "Stir the espresso before tasting. The first liquid through the basket tastes very different from the last, and a spoon brings those layers together. If the shot tastes thin and sharply sour and runs very quickly, try grinding a little finer. If it drips slowly and leaves a dry finish, try a coarser setting.",
    "Keep the dose and final weight fixed for the next attempt. Stop the shot at the target weight even if the clock disagrees. A time around 28 seconds is a place to begin. The better shot is the one you want to finish.",
  ],
  [
    "A country name tells you where to begin looking. A coffee label that also names a town, a washing station and a harvest gives you a much smaller place to imagine.",
    "Read the processing line. In a natural process the fruit dries around the seed. In a washed process most fruit is removed before the seed dries. Two nearby farms may choose different methods. Two lots from one farm may taste different after a change in weather or picking date.",
    "On your next bag, look for one detail that can be checked. Is the elevation attached to a particular growing area? Does the label credit the people who processed the fruit? Keep the label beside your tasting notes. Over time, those scraps of paper turn a shelf of familiar names into a map of your own preferences.",
  ],
];
export function journal() {
  const links = [...document.querySelectorAll("#library .story")],
    search = $("#search"),
    param = new URLSearchParams(location.search).get("read");
  if (param !== null && /^[0-4]$/.test(param)) {
    const id = +param,
      story = links[id],
      reader = $("#reader"),
      name = story.querySelector("h3").textContent;
    $("#library").hidden = true;
    reader.hidden = false;
    document.title = name + " — NOIRÉ Journal";
    reader.innerHTML =
      '<a class="link" href="journal.html">← Journal</a><h1>' +
      name +
      "</h1>" +
      story.querySelector("figure").outerHTML +
      '<div class="prose">' +
      texts[id].map((t) => "<p>" + t + "</p>").join("") +
      "<h2>Read next</h2>" +
      [1, 2].map((n) => links[(id + n) % links.length].outerHTML).join("") +
      "</div>";
    return;
  }
  let current;
  function filter() {
    const q = search.value.trim().toLowerCase();
    let count = 0;
    links.forEach((link, i) => {
      link.hidden =
        !(current === "All" || link.dataset.cat === current) ||
        !(link.textContent + " " + texts[i].join(" "))
          .toLowerCase()
          .includes(q);
      if (!link.hidden) count++;
    });
    $("#matches").textContent = count
      ? count === 1
        ? "1 essay"
        : count + " essays"
      : "No essays found. Try a different topic or search term.";
    ScrollTrigger.refresh();
  }
  choices(
    "#topics",
    [["All"], ["Education"], ["Technique"], ["Culture"], ["Roast profiles"]],
    ([category]) => {
      current = category;
      filter();
    },
  );
  search.oninput = filter;
}
