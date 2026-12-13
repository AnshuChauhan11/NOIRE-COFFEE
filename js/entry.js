// ES modules require a server. A local bundle also supports opening the extracted HTML directly.
if (location.protocol === "file:") {
  const script = document.createElement("script");
  script.src = "assets/vendor/noire.local.js";
  document.head.append(script);
} else import("./main.js");
