"use strict";

const STORAGE_KEYS = {
  items: "findback.items",
  claims: "findback.claims",
  profile: "findback.profile"
};

const MAX_PHOTO_SIZE = 2 * 1024 * 1024;
const ACCEPTED_PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];

let items = [];
let claims = [];
let profile = { name: "", className: "", role: "user" };
let selectedClaimItemId = null;
let selectedEditItemId = null;

function makeSeedPhoto(label, color) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500"><rect width="800" height="500" fill="${color}"/><rect x="230" y="150" width="340" height="220" rx="28" fill="#ffffff" opacity=".95"/><text x="400" y="275" text-anchor="middle" fill="#172033" font-family="Arial" font-size="42">${label}</text></svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function getSeedItems() {
  return [
    {
      id: "seed-1",
      name: "Синій рюкзак",
      category: "Сумки",
      location: "Спортивна зала",
      date: "2026-12-01",
      pickup: "Кабінет чергового",
      photo: makeSeedPhoto("Рюкзак", "#b9d2ff"),
      status: "searching",
      createdAt: "2026-12-01T10:00:00.000Z"
    },
    {
      id: "seed-2",
      name: "Зелений пенал",
      category: "Навчання",
      location: "Їдальня",
      date: "2026-12-03",
      pickup: "Кабінет охорони",
      photo: makeSeedPhoto("Пенал", "#ccebd7"),
      status: "searching",
      createdAt: "2026-12-03T10:00:00.000Z"
    },
    {
      id: "seed-3",
      name: "Чорні навушники",
      category: "Електроніка",
      location: "Бібліотека",
      date: "2026-11-28",
      pickup: "Кабінет бібліотекаря",
      photo: makeSeedPhoto("Навушники", "#dccff6"),
      status: "returned",
      createdAt: "2026-11-28T10:00:00.000Z"
    }
  ];
}

function readJson(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    if (!stored) {
      return fallback;
    }
    const parsed = JSON.parse(stored);
    return Array.isArray(fallback) ? (Array.isArray(parsed) ? parsed : fallback) : (parsed && typeof parsed === "object" ? parsed : fallback);
  } catch (error) {
    showToast("Не вдалося прочитати локальні дані.");
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    showToast("Не вдалося зберегти дані. Перевірте обсяг сховища браузера.");
    return false;
  }
}

function initializeData() {
  const storedItems = localStorage.getItem(STORAGE_KEYS.items);
  items = storedItems ? readJson(STORAGE_KEYS.items, []) : getSeedItems();
  claims = readJson(STORAGE_KEYS.claims, []);
  profile = readJson(STORAGE_KEYS.profile, { name: "", className: "", role: "user" });

  if (!storedItems) {
    writeJson(STORAGE_KEYS.items, items);
  }
  updateProfileButton();
}

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) {
    element.className = className;
  }
  if (text !== undefined) {
    element.textContent = text;
  }
  return element;
}

function makeButton(label, className, action, itemId) {
  const button = makeElement("button", "button " + className, label);
  button.type = "button";
  button.dataset.action = action;
  if (itemId) {
    button.dataset.itemId = itemId;
  }
  return button;
}

function showToast(message) {
  const toast = getElement("toast");
  if (!toast) {
    return;
  }
  toast.textContent = message;
  toast.hidden = false;
  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    toast.hidden = true;
  }, 3500);
}

function getElement(id) {
  return document.getElementById(id);
}

function showView(viewName) {
  const views = {
    catalog: getElement("catalog-view"),
    add: getElement("add-view"),
    moderator: getElement("moderator-view")
  };

  Object.entries(views).forEach(([name, view]) => {
    const isActive = name === viewName;
    view.hidden = !isActive;
    view.classList.toggle("is-active", isActive);
  });

  document.querySelectorAll(".nav-button").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.view === viewName);
  });

  if (viewName === "moderator") {
    renderModerator();
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateProfileButton() {
  const button = getElement("profile-button");
  const moderatorNav = getElement("moderator-nav");
  const roleLabel = profile.role === "moderator" ? "Модератор" : "Користувач";
  button.textContent = profile.name ? `${profile.name} · ${roleLabel}` : "Профіль";
  moderatorNav.hidden = profile.role !== "moderator";
  if (profile.role !== "moderator" && getElement("moderator-view").classList.contains("is-active")) {
    showView("catalog");
  }
}

function renderCatalog() {
  const grid = getElement("item-grid");
  const search = getElement("search-input").value.trim().toLocaleLowerCase("uk");
  const category = getElement("category-filter").value;
  const location = getElement("location-filter").value.trim().toLocaleLowerCase("uk");
  const date = getElement("date-filter").value;

  const filtered = items.filter((item) => {
    const matchesSearch = !search || item.name.toLocaleLowerCase("uk").includes(search);
    const matchesCategory = !category || item.category === category;
    const matchesLocation = !location || (item.location || "").toLocaleLowerCase("uk").includes(location);
    const matchesDate = !date || item.date === date;
    return matchesSearch && matchesCategory && matchesLocation && matchesDate;
  });

  grid.replaceChildren();

  filtered.forEach((item) => {
    const card = makeElement("article", "item-card");
    let photo;
    if (item.photoVisible === false) {
      photo = makeElement("div", "item-photo item-photo-hidden", "Фото приховано модератором");
      photo.setAttribute("role", "img");
      photo.setAttribute("aria-label", "Фото приховано модератором");
    } else {
      photo = makeElement("img", "item-photo");
      photo.src = item.photo || "";
      photo.alt = item.name;
      photo.loading = "lazy";
    }

    const content = makeElement("div", "item-content");
    content.appendChild(makeElement("h2", "", item.name));

    const meta = makeElement("div", "item-meta");
    meta.appendChild(makeElement("span", "", `Категорія: ${item.category}`));
    meta.appendChild(makeElement("span", "", `Знайдено: ${item.location}`));
    meta.appendChild(makeElement("span", "", `Дата: ${formatDate(item.date)}`));
    meta.appendChild(makeElement("span", "", `Забрати: ${item.pickup}`));
    content.appendChild(meta);

    const status = makeElement("span", "status " + (item.status === "returned" ? "status-returned" : "status-searching"), item.status === "returned" ? "Повернуто" : "Шукає власника");
    content.appendChild(status);

    const actions = makeElement("div", "item-actions");
    if (item.status !== "returned") {
      actions.appendChild(makeButton("Це моє", "button-secondary", "claim", item.id));
    }
    content.appendChild(actions);

    card.appendChild(photo);
    card.appendChild(content);
    grid.appendChild(card);
  });

  getElement("result-count").textContent = `Знайдено карток: ${filtered.length}`;
  getElement("catalog-empty").hidden = filtered.length !== 0;
}

function formatDate(value) {
  if (!value) {
    return "—";
  }
  const date = new Date(value + "T00:00:00");
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return date.toLocaleDateString("uk-UA");
}

function validateTextFields(form) {
  const requiredFields = form.querySelectorAll("input[required]:not([type='file']), select[required], textarea[required]");
  return Array.from(requiredFields).every((field) => field.value.trim().length > 0) && form.checkValidity();
}

function readPhotoFile(file) {
  return new Promise((resolve, reject) => {
    if (!ACCEPTED_PHOTO_TYPES.includes(file.type)) {
      reject(new Error("Дозволені лише JPG, PNG або WebP."));
      return;
    }
    if (file.size > MAX_PHOTO_SIZE) {
      reject(new Error("Фото перевищує 2 МБ."));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Не вдалося прочитати файл."));
    reader.readAsDataURL(file);
  });
}

async function handleAddItem(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const message = getElement("add-message");
  message.textContent = "";

  if (!validateTextFields(form)) {
    message.textContent = "Заповніть усі обовʼязкові поля.";
    form.reportValidity();
    return;
  }

  const fileInput = getElement("item-photo");
  if (!fileInput.files.length) {
    message.textContent = "Оберіть фото речі.";
    return;
  }

  try {
    const photo = await readPhotoFile(fileInput.files[0]);
    const data = new FormData(form);
    const item = {
      id: globalThis.crypto && crypto.randomUUID ? crypto.randomUUID() : `item-${Date.now()}`,
      name: data.get("name").trim(),
      category: data.get("category"),
      location: data.get("location").trim(),
      date: data.get("date"),
      secretFeature: data.get("secretFeature").trim(),
      pickup: data.get("pickup").trim(),
      photo,
      photoVisible: true,
      status: "searching",
      createdAt: new Date().toISOString()
    };

    items.unshift(item);
    if (!writeJson(STORAGE_KEYS.items, items)) {
      items.shift();
      return;
    }

    form.reset();
    getElement("item-date").value = new Date().toISOString().slice(0, 10);
    renderCatalog();
    showToast("Знахідку додано до каталогу.");
    showView("catalog");
  } catch (error) {
    message.textContent = error.message;
  }
}

function openClaimDialog(itemId) {
  const item = items.find((candidate) => candidate.id === itemId);
  if (!item) {
    return;
  }
  if (!profile.name || !profile.className) {
    showToast("Спочатку заповніть імʼя та клас у профілі.");
    openProfileDialog();
    return;
  }
  selectedClaimItemId = itemId;
  getElement("claim-item-name").textContent = item.name;
  getElement("claim-description").value = "";
  getElement("claim-message").textContent = "";
  getElement("claim-dialog").showModal();
}

function handleClaimSubmit(event) {
  event.preventDefault();
  const description = getElement("claim-description").value.trim();
  const message = getElement("claim-message");
  if (!description) {
    message.textContent = "Опишіть особливі прикмети речі.";
    getElement("claim-description").focus();
    return;
  }

  const claim = {
    id: globalThis.crypto && crypto.randomUUID ? crypto.randomUUID() : `claim-${Date.now()}`,
    itemId: selectedClaimItemId,
    claimantName: profile.name,
    claimantClass: profile.className,
    description,
    status: "pending",
    createdAt: new Date().toISOString()
  };

  claims.unshift(claim);
  if (!writeJson(STORAGE_KEYS.claims, claims)) {
    claims.shift();
    return;
  }
  getElement("claim-dialog").close();
  showToast("Запит надіслано модератору.");
  renderModerator();
}

function openProfileDialog() {
  getElement("profile-name").value = profile.name || "";
  getElement("profile-class").value = profile.className || "";
  const roleInput = document.querySelector(`input[name="role"][value="${profile.role === "moderator" ? "moderator" : "user"}"]`);
  if (roleInput) {
    roleInput.checked = true;
  }
  getElement("profile-dialog").showModal();
}

function handleProfileSubmit(event) {
  event.preventDefault();
  const name = getElement("profile-name").value.trim();
  const className = getElement("profile-class").value.trim();
  if (!name || !className) {
    showToast("Вкажіть імʼя та клас.");
    return;
  }
  const roleInput = document.querySelector('input[name="role"]:checked');
  profile = {
    name,
    className,
    role: roleInput ? roleInput.value : "user"
  };
  if (!writeJson(STORAGE_KEYS.profile, profile)) {
    return;
  }
  getElement("profile-dialog").close();
  updateProfileButton();
  showToast("Профіль збережено.");
}

function renderModerator() {
  if (profile.role !== "moderator") {
    showView("catalog");
    return;
  }

  const claimsList = getElement("claims-list");
  const managementList = getElement("management-list");
  claimsList.replaceChildren();
  managementList.replaceChildren();

  const pendingClaims = claims.filter((claim) => claim.status === "pending");
  getElement("claims-empty").hidden = pendingClaims.length !== 0;

  pendingClaims.forEach((claim) => {
    const item = items.find((candidate) => candidate.id === claim.itemId);
    if (!item) {
      return;
    }
    const card = makeElement("article", "claim-card");
    card.appendChild(makeElement("h3", "", item.name));
    const meta = makeElement("div", "claim-meta");
    meta.appendChild(makeElement("span", "", `Користувач: ${claim.claimantName}, ${claim.claimantClass}`));
    meta.appendChild(makeElement("span", "", `Прикмети: ${claim.description}`));
    meta.appendChild(makeElement("span", "", `Прихована прикмета: ${item.secretFeature || "Не задана"}`));
    card.appendChild(meta);

    const actions = makeElement("div", "claim-actions");
    if (item.status !== "returned") {
      actions.appendChild(makeButton("Підтвердити", "button-primary", "approve", claim.id));
    } else {
      actions.appendChild(makeElement("span", "field-help", "Картку вже повернуто. Цей запит не можна підтвердити повторно."));
    }
    actions.appendChild(makeButton("Відхилити", "button-danger", "reject", claim.id));
    card.appendChild(actions);
    claimsList.appendChild(card);
  });

  items.forEach((item) => {
    const card = makeElement("article", "management-card");
    card.appendChild(makeElement("h3", "", item.name));
    const meta = makeElement("div", "claim-meta");
    meta.appendChild(makeElement("span", "", `Статус: ${item.status === "returned" ? "Повернуто" : "Шукає власника"}`));
    meta.appendChild(makeElement("span", "", `Місце видачі: ${item.pickup}`));
    meta.appendChild(makeElement("span", "", `Фото: ${item.photoVisible === false ? "Приховано" : "Відображається"}`));
    card.appendChild(meta);

    const actions = makeElement("div", "management-actions");
    actions.appendChild(makeButton("Редагувати", "button-secondary", "edit", item.id));
    actions.appendChild(makeButton(item.photoVisible === false ? "Показати фото" : "Приховати фото", "button-secondary", "toggle-photo", item.id));
    actions.appendChild(makeButton(item.status === "returned" ? "Повернути в каталог" : "Позначити повернутим", "button-secondary", "toggle-status", item.id));
    actions.appendChild(makeButton("Видалити", "button-danger", "delete", item.id));
    card.appendChild(actions);
    managementList.appendChild(card);
  });
}

function approveClaim(claimId) {
  const claim = claims.find((candidate) => candidate.id === claimId);
  if (!claim || claim.status !== "pending") {
    return;
  }
  const item = items.find((candidate) => candidate.id === claim.itemId);
  if (!item) {
    return;
  }
  if (item.status === "returned") {
    showToast("Картку вже повернуто. Цей запит не можна підтвердити повторно.");
    renderModerator();
    return;
  }
  claim.status = "approved";
  item.status = "returned";
  if (!writeJson(STORAGE_KEYS.claims, claims) || !writeJson(STORAGE_KEYS.items, items)) {
    return;
  }
  renderModerator();
  renderCatalog();
  showToast("Видачу підтверджено.");
}

function rejectClaim(claimId) {
  const claim = claims.find((candidate) => candidate.id === claimId);
  if (!claim) {
    return;
  }
  claim.status = "rejected";
  if (!writeJson(STORAGE_KEYS.claims, claims)) {
    return;
  }
  renderModerator();
  showToast("Запит відхилено.");
}

function openEditDialog(itemId) {
  const item = items.find((candidate) => candidate.id === itemId);
  if (!item) {
    return;
  }
  selectedEditItemId = itemId;
  getElement("edit-name").value = item.name;
  getElement("edit-category").value = item.category;
  getElement("edit-location").value = item.location;
  getElement("edit-date").value = item.date;
  getElement("edit-secret-feature").value = item.secretFeature || "";
  getElement("edit-pickup").value = item.pickup;
  getElement("edit-dialog").showModal();
}

function handleEditSubmit(event) {
  event.preventDefault();
  const item = items.find((candidate) => candidate.id === selectedEditItemId);
  if (!item) {
    return;
  }
  const name = getElement("edit-name").value.trim();
  const location = getElement("edit-location").value.trim();
  const pickup = getElement("edit-pickup").value.trim();
  if (!name || !location || !pickup || !getElement("edit-dialog").querySelector("form").checkValidity()) {
    getElement("edit-dialog").querySelector("form").reportValidity();
    return;
  }

  item.name = name;
  item.category = getElement("edit-category").value;
  item.location = location;
  item.date = getElement("edit-date").value;
  item.secretFeature = getElement("edit-secret-feature").value.trim();
  item.pickup = pickup;
  if (!writeJson(STORAGE_KEYS.items, items)) {
    return;
  }
  getElement("edit-dialog").close();
  renderModerator();
  renderCatalog();
  showToast("Картку оновлено.");
}

function toggleItemStatus(itemId) {
  const item = items.find((candidate) => candidate.id === itemId);
  if (!item) {
    return;
  }
  item.status = item.status === "returned" ? "searching" : "returned";
  if (!writeJson(STORAGE_KEYS.items, items)) {
    return;
  }
  renderModerator();
  renderCatalog();
  showToast("Статус картки змінено.");
}

function toggleItemPhoto(itemId) {
  const item = items.find((candidate) => candidate.id === itemId);
  if (!item) {
    return;
  }
  item.photoVisible = item.photoVisible === false;
  if (!writeJson(STORAGE_KEYS.items, items)) {
    return;
  }
  renderModerator();
  renderCatalog();
  showToast(item.photoVisible ? "Фото знову відображається." : "Фото приховано в каталозі.");
}

function deleteItem(itemId) {
  const item = items.find((candidate) => candidate.id === itemId);
  if (!item || !window.confirm(`Видалити картку «${item.name}»?`)) {
    return;
  }
  items = items.filter((candidate) => candidate.id !== itemId);
  claims = claims.filter((claim) => claim.itemId !== itemId);
  if (!writeJson(STORAGE_KEYS.items, items) || !writeJson(STORAGE_KEYS.claims, claims)) {
    return;
  }
  renderModerator();
  renderCatalog();
  showToast("Картку видалено.");
}

function handleModeratorAction(event) {
  const button = event.target.closest("[data-action]");
  if (!button) {
    return;
  }
  const action = button.dataset.action;
  const id = button.dataset.itemId;
  if (action === "approve") {
    approveClaim(id);
  } else if (action === "reject") {
    rejectClaim(id);
  } else if (action === "edit") {
    openEditDialog(id);
  } else if (action === "toggle-status") {
    toggleItemStatus(id);
  } else if (action === "toggle-photo") {
    toggleItemPhoto(id);
  } else if (action === "delete") {
    deleteItem(id);
  }
}

function handleCatalogAction(event) {
  const button = event.target.closest("[data-action='claim']");
  if (button) {
    openClaimDialog(button.dataset.itemId);
  }
}

function bindEvents() {
  document.querySelectorAll(".nav-button").forEach((button) => {
    button.addEventListener("click", () => showView(button.dataset.view));
  });

  getElement("search-input").addEventListener("input", renderCatalog);
  getElement("category-filter").addEventListener("change", renderCatalog);
  getElement("location-filter").addEventListener("input", renderCatalog);
  getElement("date-filter").addEventListener("change", renderCatalog);
  getElement("search-form").addEventListener("submit", (event) => event.preventDefault());
  getElement("clear-search").addEventListener("click", () => {
    getElement("search-input").value = "";
    getElement("category-filter").value = "";
    getElement("location-filter").value = "";
    getElement("date-filter").value = "";
    renderCatalog();
  });

  getElement("profile-button").addEventListener("click", openProfileDialog);
  getElement("profile-form").addEventListener("submit", handleProfileSubmit);
  getElement("close-profile").addEventListener("click", () => getElement("profile-dialog").close());

  getElement("add-item-form").addEventListener("submit", handleAddItem);
  getElement("item-grid").addEventListener("click", handleCatalogAction);
  getElement("claim-form").addEventListener("submit", handleClaimSubmit);
  getElement("close-claim").addEventListener("click", () => getElement("claim-dialog").close());

  getElement("claims-list").addEventListener("click", handleModeratorAction);
  getElement("management-list").addEventListener("click", handleModeratorAction);
  getElement("edit-item-form").addEventListener("submit", handleEditSubmit);
  getElement("close-edit").addEventListener("click", () => getElement("edit-dialog").close());

  getElement("item-date").value = new Date().toISOString().slice(0, 10);
}

function initializeApp() {
  initializeData();
  bindEvents();
  renderCatalog();
  showView("catalog");
}

document.addEventListener("DOMContentLoaded", initializeApp);
