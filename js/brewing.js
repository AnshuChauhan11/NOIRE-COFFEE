import { $, choices, path, modal } from "./ui.js";
export function brewing() {
  const recipes = [
    [
      "Espresso",
      18,
      "60 ml through group · aim for 36 g out",
      93,
      28,
      [
        "Grind finely and distribute evenly.",
        "Tamp level and lock the basket in place.",
        "Start the pump and timer together. Stop at the target yield.",
      ],
    ],
    [
      "Pour Over",
      20,
      "320 ml",
      94,
      180,
      [
        "Rinse the filter. Add medium ground coffee.",
        "Start the timer and pour 60 ml. Let it bloom for 40 seconds.",
        "Pour slowly to 320 ml and let the bed drain.",
      ],
    ],
    [
      "French Press",
      30,
      "500 ml",
      95,
      240,
      [
        "Add coarse grounds to the press.",
        "Start the timer, add water and stir gently.",
        "When the timer ends, press slowly and pour immediately.",
      ],
    ],
  ];
  let duration, left, end, tick;
  const start = $("#start"),
    status = $("#status");
  function show() {
    let t = Math.ceil(left / 1000);
    $("time").textContent = [Math.floor(t / 60), t % 60]
      .map((n) => String(n).padStart(2, "0"))
      .join(":");
  }
  function stop() {
    clearInterval(tick);
    tick = null;
    start.textContent = "Start";
  }
  function reset() {
    stop();
    left = duration;
    status.textContent = "";
    show();
  }
  function update() {
    left = Math.max(0, end - Date.now());
    show();
    if (!left) {
      stop();
      status.textContent = "Time’s up. Enjoy your coffee.";
    }
  }
  start.onclick = () => {
    if (tick) {
      update();
      stop();
      if (left) start.textContent = "Resume";
      return;
    }
    if (!left) reset();
    end = Date.now() + left;
    start.textContent = "Pause";
    tick = setInterval(update, 150);
  };
  $("#reset").onclick = reset;

  const dose = $("#dose"),
    ratio = $("#ratio");
  const choose = choices(
    "#methods",
    recipes,
    ([, coffee, , temp, seconds, steps], i) => {
      duration = seconds * 1000;
      reset();
      dose.value = coffee;
      ratio.value = [2, 16, 16.7][i];
      ratio.min = i ? 10 : 1;
      ratio.max = i ? 22 : 4;
      $("#ratioTitle").textContent = i
        ? "Water ratio · 1 :"
        : "Yield ratio · 1 :";
      function calculate() {
        const target = $("#recipe");
        if (!dose.checkValidity() || !ratio.checkValidity()) {
          target.textContent =
            "Use 1–250 g of coffee and a ratio between " +
            ratio.min +
            " and " +
            ratio.max +
            ".";
          return;
        }
        const grams = +dose.value,
          amount = Math.round(grams * ratio.value * 10) / 10;
        const result = i
          ? amount + " ml water"
          : amount +
            " g espresso out · allow about " +
            Math.round(amount + grams * 1.3) +
            " ml water";
        const list = steps.map((s) =>
          s
            .replace("60 ml", Math.round(grams * 3) + " ml")
            .replace("320 ml", amount + " ml"),
        );
        target.innerHTML =
          "<strong>" +
          grams +
          " g coffee · " +
          result +
          " · " +
          temp +
          "°C</strong><ol>" +
          list.map((s) => "<li>" + s + "</li>").join("") +
          "</ol><p>Equipment · " +
          [
            "Espresso machine, basket and tamper",
            "Dripper, paper filter and kettle",
            "Press and kettle",
          ][i] +
          ", grinder and scale.</p>";
      }
      dose.oninput = ratio.oninput = calculate;
      calculate();
    },
  );
  const id = new URLSearchParams(location.search).get("method");
  if (["1", "2"].includes(id)) choose(+id);
}
