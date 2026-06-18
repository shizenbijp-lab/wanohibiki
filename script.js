const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const testimonial = {
  quote: document.querySelector("[data-quote]"),
  avatar: document.querySelector("[data-avatar]"),
  name: document.querySelector("[data-name]"),
  meta: document.querySelector("[data-meta]")
};

const reviews = [
  {
    quote: "문법보다 먼저 일본어의 분위기를 이해하게 되었어요. 여행에서 쓰는 표현도 훨씬 자연스러워졌습니다.",
    avatar: "H",
    name: "한지민 님",
    meta: "일본 문화 여행 준비"
  },
  {
    quote: "말투의 거리감과 배려 표현을 배운 것이 가장 좋았어요. 일반 회화 수업과는 결이 달랐습니다.",
    avatar: "S",
    name: "서윤아 님",
    meta: "1:1 개인 레슨"
  },
  {
    quote: "인테리어와 생활 문화 이야기가 함께 이어져서, 일본어 공부가 취향을 넓히는 시간처럼 느껴졌습니다.",
    avatar: "K",
    name: "김도현 님",
    meta: "소규모 그룹 수업"
  }
];

let reviewIndex = 0;

function syncHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
}

function closeMenu() {
  nav.classList.remove("is-open");
  header.classList.remove("menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
}

function renderReview(index) {
  const review = reviews[index];
  testimonial.quote.textContent = `“${review.quote}”`;
  testimonial.avatar.textContent = review.avatar;
  testimonial.name.textContent = review.name;
  testimonial.meta.textContent = review.meta;
}

window.addEventListener("scroll", syncHeader, { passive: true });
syncHeader();

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  header.classList.toggle("menu-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".site-nav a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.querySelector("[data-prev]").addEventListener("click", () => {
  reviewIndex = (reviewIndex - 1 + reviews.length) % reviews.length;
  renderReview(reviewIndex);
});

document.querySelector("[data-next]").addEventListener("click", () => {
  reviewIndex = (reviewIndex + 1) % reviews.length;
  renderReview(reviewIndex);
});

document.querySelectorAll(".faq-item button").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    const isOpen = item.classList.toggle("is-open");
    button.setAttribute("aria-expanded", String(isOpen));
    button.querySelector("span").textContent = isOpen ? "-" : "+";
  });
});

document.querySelector("[data-form]").addEventListener("submit", (event) => {
  event.preventDefault();
  const note = document.querySelector("[data-form-note]");
  const form = event.currentTarget;
  const data = new FormData(form);
  const subject = encodeURIComponent(`[Wano-Hibiki 수업 문의] ${data.get("name") || ""}`);
  const body = encodeURIComponent(
    `이름: ${data.get("name") || ""}\n` +
    `이메일: ${data.get("email") || ""}\n` +
    `연락처: ${data.get("phone") || ""}\n` +
    `레슨 유형: ${data.get("lesson") || ""}\n\n` +
    `문의 내용:\n${data.get("message") || ""}`
  );
  window.location.href = `mailto:wanohibiki@naver.com?subject=${subject}&body=${body}`;
  note.textContent = "메일 작성창이 열립니다. 내용 확인 후 보내기를 눌러주세요.";
});

renderReview(reviewIndex);
