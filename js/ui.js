export const $ = (s) => document.querySelector(s),
  path = (id) => "assets/images/" + id + ".webp";
let smooth;
const dialog = $("dialog");
export function setup(instance) {
  smooth = instance;
  dialog.onclose = () => smooth?.start();
  $("#close").onclick = () => dialog.close();
  dialog.onclick = (e) => {
    if (e.target === dialog) dialog.close();
  };
}
export function modal(html, photos) {
  $("#content").innerHTML = html;
  $("dialog .controls").hidden = !photos;
  if (!dialog.open) {
    dialog.showModal();
    smooth?.stop();
  }
}
export function choices(container, data, callback) {
  const list = data.map(([name], i) => {
    const b = document.createElement("button");
    b.textContent = name;
    b.onclick = () => select(i);
    $(container).append(b);
    return b;
  });
  function select(i) {
    list.forEach((b, j) => b.setAttribute("aria-pressed", j === i));
    callback(data[i], i);
  }
  select(0);
  return select;
}
