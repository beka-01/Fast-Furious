// ===== КНОПКА РЕГИСТРАЦИИ =====
const modal = document.querySelector(".modal");
const openBtn = document.querySelector(".register-btn");
const closeBtn = document.querySelector(".modal_close");

const showModal = () => {
  modal.style.display = "block";
  document.body.style.overflow = "hidden";
};
const closeModal = () => {
  modal.style.display = "none";
  document.body.style.overflow = "";
};

modal.onclick = (event) => {
  if (event.target === modal) {
    closeModal();
  }
};
openBtn.onclick = showModal;
closeBtn.onclick = closeModal;

// document.querySelector(".register-btn")?.addEventListener("click", function () {
//     this.style.transform = "scale(0.85)";
//     setTimeout(() => {
//       this.style.transform = "";
//     }, 200);
//   showModal
// });

// ===== ПЕРЕКЛЮЧЕНИЕ АКТИВНЫХ ССЫЛОК =====
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", function (e) {
    // Если ссылка ведёт на якорь (#) - отменяем переход
    if (this.getAttribute("href") === "#") {
      e.preventDefault();
    }
    // Убираем active у всех, добавляем на кликнутую
    document
      .querySelectorAll(".nav-link")
      .forEach((l) => l.classList.remove("active"));
    this.classList.add("active");
  });
});

// ===== МОДАЛЬНОЕ ОКНО (только для страниц с модалкой) =====
// Проверяем, есть ли на странице элементы модалки
const modalOverlay = document.getElementById("modalOverlay");
const modalCard = document.getElementById("modalCard");
const modalIcon = document.getElementById("modalIcon");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalTag = document.getElementById("modalTag");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const cards = document.querySelectorAll(".content-card.pointer-cursor");
const videoFrame = document.querySelector("#videoFrame");

// Если модалка существует на странице
if (modalOverlay && modalCard) {
  const header = document.getElementById("header");
  const section = document.getElementById("section");
  const footer = document.getElementById("footer");

  // === Функция открытия ===
  function openModal(card) {
    const icon = card.querySelector(".card-icon").textContent;
    const title = card.querySelector(".card-title").textContent;
    const desc = card.querySelector(".card-desc").textContent;
    const tag = card.querySelector(".card-tag").textContent;
    const videoUrl = card.dataset.video;

    modalIcon.textContent = icon;
    modalTitle.textContent = title;
    modalDesc.textContent = desc;
    modalTag.textContent = tag;
    videoFrame.src = videoUrl + "?autoplay=1&rel=0";

    modalOverlay.classList.add("active");
    setTimeout(() => {
      modalCard.classList.add("active");
    }, 50);

    if (header) header.classList.add("blurred");
    if (section) section.classList.add("blurred");
    if (footer) footer.classList.add("blurred");
    document.body.style.overflow = "hidden";
  }

  // === Функция закрытия ===
  function closeModal() {
    videoFrame.src = "";
    modalCard.classList.remove("active");
    setTimeout(() => {
      modalOverlay.classList.remove("active");
    }, 300);

    if (header) header.classList.remove("blurred");
    if (section) section.classList.remove("blurred");
    if (footer) footer.classList.remove("blurred");
    document.body.style.overflow = "";
  }

  // === Обработчики ===
  cards.forEach((card) => {
    card.addEventListener("click", function () {
      openModal(this);
    });
  });

  modalCloseBtn?.addEventListener("click", closeModal);
  modalOverlay.addEventListener("click", function (e) {
    if (e.target === this) closeModal();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modalOverlay.classList.contains("active")) {
      closeModal();
    }
  });
}
