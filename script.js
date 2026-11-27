// Mobile navigation: open/close the menu and keep aria-expanded in sync.
(function () {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;

  function setOpen(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
  }

  toggle.addEventListener("click", function () {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });
  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
})();

// Price calculator: car class multiplier x selected services, plus a prefilled WhatsApp message.
(function () {
  const form = document.getElementById("calc-form");
  const sum = document.getElementById("calc-sum");
  const link = document.getElementById("calc-whatsapp");
  if (!form || !sum || !link) return;

  const PHONE = "77000000000";
  const services = Array.from(form.querySelectorAll('input[name="service"]'));

  function formatPrice(value) {
    return value.toLocaleString("ru-RU") + " ₸";
  }

  function update() {
    const carClass = form.querySelector('input[name="carClass"]:checked');
    const multiplier = carClass ? parseFloat(carClass.value) : 1;
    let total = 0;
    const chosen = [];

    services.forEach(function (input) {
      // Round to the nearest 1 000 ₸ so prices look like a real price list.
      const price = Math.round((Number(input.dataset.price) * multiplier) / 1000) * 1000;
      const priceLabel = input.closest(".option").querySelector(".option-price");
      if (priceLabel) priceLabel.textContent = formatPrice(price);
      if (input.checked) {
        total += price;
        chosen.push(input.dataset.name);
      }
    });

    if (total === 0) {
      sum.textContent = "Выберите услугу";
      link.setAttribute("aria-disabled", "true");
      link.setAttribute("tabindex", "-1");
      link.href = "https://wa.me/" + PHONE;
      return;
    }

    sum.textContent = formatPrice(total);
    link.removeAttribute("aria-disabled");
    link.removeAttribute("tabindex");
    const message =
      "Здравствуйте! Хочу записаться в QARA Detailing.\n" +
      "Автомобиль: " + (carClass ? carClass.dataset.label : "") + "\n" +
      "Услуги: " + chosen.join(", ") + "\n" +
      "Расчёт на сайте: " + formatPrice(total);
    link.href = "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(message);
  }

  form.addEventListener("change", update);
  form.addEventListener("submit", function (event) { event.preventDefault(); });
  update();
})();

// Before / after slider: the range input drives the --pos custom property.
(function () {
  const box = document.getElementById("ba");
  const range = document.getElementById("ba-range");
  if (!box || !range) return;

  function update() {
    box.style.setProperty("--pos", range.value + "%");
  }
  range.addEventListener("input", update);
  update();
})();

// Current year in the footer.
(function () {
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
