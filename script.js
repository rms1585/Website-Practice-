{
  const $ = (id) => document.getElementById(id);

  // Product breakdown. Each part has two points: where its number sits (beside the
  // device, never on it) and where its line ends. Both are in pixels of the photo,
  // which sits 130 below the top of a 1040 x 910 frame.
  const parts = [
    ["Headphones", "3.5mm stereo, drives 16Ω headphones", [112, 58], [152, 178]],
    ["Output", "6.35mm TS mono, 100Ω", [246, 24], [262, 134]],
    ["Input", "6.35mm TS mono, 1MΩ, with its own gain", [398, -12], [411, 100]],
    ["Display", "320×240, with themes you can swap", [620, 716], [566, 578]],
    ["USB-C", "Charging, data and driverless recording", [556, -48], [592, 84]],
    ["Power", "1300mAh battery, about 9-10 hours", [694, -76], [681, 46]],
    ["Master", "Upper knob", [986, 205], [896, 205]],
    ["Selector", "Lower knob", [986, 455], [874, 455]],
  ];
  const color = (i) => `--c:var(--${i < 4 ? "pink" : "green"})`;
  const item = ([name, text], i) =>
    `<li><button type="button" class="part" data-part="${i}" style="${color(i)}"><b>${i + 1} ${name}</b><span>${text}</span></button></li>`;
  $("parts-left").innerHTML = parts.slice(0, 4).map(item).join("");
  $("parts-right").innerHTML = parts.slice(4).map((p, i) => item(p, i + 4)).join("");
  $("lines").innerHTML = parts
    .map(([, , from, to], i) => {
      const line = `<path d="M${from} L${to}"/>`;
      return `<g data-part="${i}" style="${color(i)}">${line}${line}<rect x="${to[0] - 6}" y="${to[1] - 6}" width="12" height="12"/></g>`;
    })
    .join("");
  $("pins").innerHTML = parts
    .map(([name, , [x, y]], i) =>
      `<button type="button" class="pin" data-part="${i}" aria-label="${name}" style="${color(i)};left:${(x / 1040) * 100}%;top:${((y + 130) / 910) * 100}%"><i>${i + 1}</i></button>`)
    .join("");
  const partButtons = document.querySelectorAll("[data-part]");
  const showPart = (n) => partButtons.forEach((b) => b.classList.toggle("on", b.dataset.part === n));
  partButtons.forEach((b) => {
    for (const type of ["pointerenter", "focus", "click"]) b.addEventListener(type, () => showPart(b.dataset.part));
  });

  // Effects
  const effects = [
    ["FX1", "Dynamics", "Stabilizes input dynamics and controls stage noise.", "Noise Gate, Auto Gate, Compressor + Gate, Compressor"],
    ["FX2", "Drive & Filter", "Everything from boost to character-heavy front-end shaping.", "Classic stomp, Exciter, Pitch shift, Dynamic wah, Auto-filter wah"],
    ["AMP", "Amp Models", "30 slots, and each one can load a RESONA tone capture file.", "25 guitar amps, 5 bass amps"],
    ["CAB", "Cab Models", "30 slots with built-in cabinets, plus third-party IR import.", "Guitar cabinets, Bass cabinets, Your own IRs"],
    ["DEL", "Delay", "Rhythmic space and experimental atmosphere.", "BBD, Digital, Duck, Ice, Reverse, Lofi, Smear, Mod"],
    ["MOD", "Modulation", "Movement for clean parts, leads and background textures.", "Chorus, Phaser, Flanger, Tremolo, Vibrato"],
    ["REV", "Reverb", "From natural spaces to atmospheric layers.", "Room, Plate, Hall, Concert, Spring, Shimmer, Cloud"],
    ["EQ", "EQ", "Three band layouts for fast tone shaping and finer live correction.", "EQ3, EQ6, EQ8"],
  ];
  $("sprites").innerHTML = effects
    .map(([code, name]) => `<button type="button"><img src="img/fx-${code.toLowerCase()}.webp" width="416" height="332" alt="${code}, ${name}"></button>`)
    .join("");
  const press = (box, n) => [...box.children].forEach((b, i) => b.setAttribute("aria-pressed", i === n));
  const showEffect = (n) => {
    const [code, name, text, types] = effects[n];
    press($("sprites"), n);
    $("fx-code").textContent = code;
    $("fx-name").textContent = name;
    $("fx-text").textContent = text;
    $("fx-types").innerHTML = types.split(", ").map((t) => `<li>${t}</li>`).join("");
  };
  [...$("sprites").children].forEach((b, i) => b.addEventListener("click", () => showEffect(i)));
  showEffect(2);

  // Screen themes
  const themes = [["Candy UI", "candy"], ["Studio Wood", "wood"], ["Desert Sky", "desert"], ["Neon Night", "neon"]];
  $("picks").innerHTML = themes.map(([name]) => `<button type="button">${name}</button>`).join("");
  const showTheme = (n) => {
    press($("picks"), n);
    $("screen").src = `img/screen-${themes[n][1]}.webp`;
  };
  [...$("picks").children].forEach((b, i) => b.addEventListener("click", () => showTheme(i)));
  showTheme(3);

  // 25 guitar + 5 bass models
  document.querySelectorAll("[data-bits]").forEach((box) => {
    box.innerHTML = Array.from({ length: 30 }, (_, i) => `<i${i > 24 ? ' class="bass"' : ""}></i>`).join("");
  });

  // Gallery
  const slides = $("slides");
  const photos = [...slides.children];
  const go = (n) => slides.scrollTo({ left: n * slides.clientWidth });
  const current = () => Math.round(slides.scrollLeft / slides.clientWidth);
  $("thumbs").innerHTML = photos.map((p) => `<button type="button"><img src="${p.getAttribute("src")}" alt="${p.alt}"></button>`).join("");
  [...$("thumbs").children].forEach((b, i) => b.addEventListener("click", () => go(i)));
  slides.addEventListener("scroll", () => press($("thumbs"), current()));
  slides.addEventListener("keydown", (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    go(Math.min(photos.length - 1, Math.max(0, current() + step)));
  });
  press($("thumbs"), 0);
}
