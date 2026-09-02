const app = document.getElementById("app");

const videos = [
  { id: 1, title: "رمزگشایی از دیابت نوع ۲؛ در بدن شما دقیقاً چه اتفاقی می‌افتد؟", description: "با زبان ساده با مقاومت به انسولین، قند خون و نقش سبک زندگی آشنا شوید.", src: "./assets/videos/DT2-what.mp4", cover: "./assets/covers/video-1.png" },
  { id: 2, title: "مهندسی بشقاب دیابتی؛ با غذا قند خون را به زانو درآورید!", description: "یاد بگیرید بشقاب روزانه‌تان را متعادل، کاربردی و ایرانی بچینید.", src: "./assets/videos/DT2-diet.mp4", cover: "./assets/covers/video-2.png" },
  { id: 3, title: "راهنمای هوشمند داروها و انسولین؛ نجات‌بخش یا پرعارضه؟", description: "اصول مصرف ایمن دارو و انسولین و نکات مهمی که باید بدانید.", src: "./assets/videos/DT2-drug.mp4", cover: "./assets/covers/video-3.png" },
  { id: 4, title: "سپر دفاعی دیابت؛ چک‌لیست طلایی خودمراقبتی و محافظت از اعضا", description: "یک چک‌لیست ساده برای مراقبت از چشم، پا، کلیه، قلب و قند خون.", src: "./assets/videos/DT2-care.mp4", cover: "./assets/covers/video-4.png" },
];

const icons = {
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 9 6-9 6V6Z"/></svg>',
};

function card(video) {
  return `<a class="video-card" href="#video-${video.id}" aria-label="${video.title}"><div class="video-cover"><img src="${video.cover}" alt="" loading="lazy"><span class="number">۰${video.id}</span><span class="cover-icon">${icons.play}</span></div><div class="video-content"><h2>${video.title}</h2><p>${video.description}</p><span class="watch-link">مشاهده ویدیو ${icons.arrow}</span></div></a>`;
}

function home() {
  app.innerHTML = `<section class="intro"><span class="eyebrow">مسیر آگاهی تا مراقبت بهتر</span><h1>دیابت را بهتر بشناسید،<br>انتخاب‌های بهتری داشته باشید.</h1><p>بعد از دریافت برگه رژیم و توصیه‌های تغذیه‌ای، این چهار ویدیوی کوتاه را به ترتیب ببینید تا نکات مهم برنامه‌تان را بهتر و ماندگارتر یاد بگیرید.</p></section><section class="welcome-card"><h2>از کجا شروع کنم؟</h2><p>هر ویدیو یک قدم از مسیر مراقبت از خودتان است. برای شروع، یکی از عنوان‌های زیر را انتخاب کنید.</p></section><section class="video-grid" aria-label="فهرست ویدیوهای آموزشی">${videos.map(card).join("")}</section>`;
}

function detail(video) {
  const next = videos.find((item) => item.id === video.id + 1);
  app.innerHTML = `<div class="detail-top"><a class="back-link" href="#home">${icons.arrow} بازگشت به همه ویدیوها</a></div><header class="detail-header"><span class="eyebrow">ویدیوی ۰${video.id} از ۰۴</span><h1>${video.title}</h1><p>${video.description}</p></header><section class="player-shell" aria-label="پخش‌کننده ویدیو"><div class="player"><video controls playsinline preload="metadata" poster="./assets/video-poster.webp"><source src="${video.src}" type="video/mp4">مرورگر شما از پخش ویدیو پشتیبانی نمی‌کند.</video></div></section><div class="detail-grid"><article class="info-card"><h2>یادآوری مهم</h2><p>محتوای این ویدیو آموزشی است. دارو، انسولین یا مقدار رژیم خود را بدون هماهنگی با پزشک و متخصص تغذیه تغییر ندهید.</p></article>${next ? `<article class="info-card next-card"><a href="#video-${next.id}"><span class="mini-number">۰${next.id}</span><span><small>ویدیوی بعدی</small><strong>${next.title}</strong></span></a></article>` : `<article class="info-card next-card"><a href="#home"><span class="mini-number">✓</span><span><small>پایان مسیر</small><strong>بازگشت به فهرست ویدیوها</strong></span></a></article>`}</div>`;
  app.focus({ preventScroll: true });
}

function render() {
  const match = location.hash.match(/^#video-(\d+)$/);
  const video = match && videos.find((item) => item.id === Number(match[1]));
  video ? detail(video) : home();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

window.addEventListener("hashchange", render);
render();
