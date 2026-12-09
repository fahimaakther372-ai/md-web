

/* =================================
   NASHRUL QURAN INSTITUTE
   RESPONSIVE WEBSITE CSS
================================= */

/* =================================
   NASHRUL QURAN INSTITUTE
   WEBSITE JAVASCRIPT
================================= */

// MOBILE NAVIGATION

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {

  const opened = nav.classList.toggle('open');

  menuButton.setAttribute(
    'aria-expanded',
    String(opened)
  );

  menuButton.textContent = opened ? '×' : '☰';

});


// CLOSE MENU AFTER CLICKING LINK

document.querySelectorAll('.nav a').forEach(link => {

  link.addEventListener('click', () => {

    nav.classList.remove('open');

    menuButton.setAttribute(
      'aria-expanded',
      'false'
    );

    menuButton.textContent = '☰';

  });

});


// AUTOMATIC COPYRIGHT YEAR

document.getElementById('year').textContent =
  new Date().getFullYear();


// SCROLL REVEAL ANIMATION

const observer = new IntersectionObserver(
  entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add('visible');

        observer.unobserve(entry.target);

      }

    });

  },
  {
    threshold: 0.12
  }
);

document.querySelectorAll('.reveal').forEach(element => {

  observer.observe(element);

});


// IMAGE GALLERY LIGHTBOX

const lightbox = document.getElementById('lightbox');

const lightboxImage = lightbox.querySelector('img');


document.querySelectorAll('.gallery-item').forEach(item => {

  item.addEventListener('click', () => {

    lightboxImage.src = item.dataset.image;

    lightbox.classList.add('open');

    lightbox.setAttribute(
      'aria-hidden',
      'false'
    );

  });

});


// CLOSE IMAGE POPUP

function closeLightbox() {

  lightbox.classList.remove('open');

  lightbox.setAttribute(
    'aria-hidden',
    'true'
  );

  lightboxImage.src = '';

}


// CLOSE BUTTON

lightbox.querySelector('.lightbox-close')
  .addEventListener('click', closeLightbox);


// CLOSE WHEN CLICKING OUTSIDE IMAGE

lightbox.addEventListener('click', event => {

  if (event.target === lightbox) {

    closeLightbox();

  }

});


// ESCAPE KEY

document.addEventListener('keydown', event => {

  if (event.key === 'Escape') {

    closeLightbox();

  }

});


// ADMISSION FORM TO WHATSAPP

document.getElementById('admissionForm')
  .addEventListener('submit', event => {

    event.preventDefault();

    const data = new FormData(event.currentTarget);

    const message = [

      'আসসালামু আলাইকুম।',

      'নাশরুল কুরআন ইন্টারন্যাশনাল ইনস্টিটিউটে ভর্তি সম্পর্কে জানতে চাই।',

      `শিক্ষার্থীর নাম: ${data.get('student')}`,

      `অভিভাবকের নাম: ${data.get('guardian') || 'উল্লেখ নেই'}`,

      `মোবাইল: ${data.get('phone')}`,

      `বিভাগ: ${data.get('department')}`,

      `ঠিকানা: ${data.get('address') || 'উল্লেখ নেই'}`

    ].join('\n');


    const whatsappURL =
      `https://wa.me/8801739657202?text=${encodeURIComponent(message)}`;

    window.open(
      whatsappURL,
      '_blank',
      'noopener'
    );

});
(function () {
  const departmentsData = [
    {
      id: "hifz-residential",
      tag: "আবাসিক বিভাগ",
      name: "হিফজুল কুরআন (আবাসিক)",
      schedule: "সার্বক্ষণিক (থাকা ও খাওয়াসহ)",
      admissionFee: "৫,৯০০ টাকা",
      monthlyFee: "৫,৫০০ টাকা",
      highlights: [
        "সার্বক্ষণিক থাকা ও খাওয়াসহ নিবিড় হিফজ তত্ত্বাবধান।",
        "ভর্তির পর দৈনন্দিন ব্যবহারের জন্য প্রতিষ্ঠান থেকে একটি কেবিন (লকার), লেপ, তোষক এবং খাবার খাওয়ার থালা-বাটিসহ প্রয়োজনীয় সব আসবাবপত্র সরবরাহ করা হবে।"
      ],
      extraFacilities: [
        "নিয়মিত সবক, সবক শোনানো ও হিফজের মানোন্নয়নে সার্বক্ষণিক শিক্ষক পর্যবেক্ষণ।",
        "নিরাপদ ও পরিচ্ছন্ন আবাসিক পরিবেশ।"
      ],
      scholarship: "দরিদ্র, অসহায় ও মেধাবী শিক্ষার্থীদের জন্য ভর্তি ও মাসিক ফি-তে বিশেষ ছাড় ও বৃত্তির ব্যবস্থা রয়েছে।"
    },
    {
      id: "hifz-non-residential",
      tag: "অনাবাসিক বিভাগ",
      name: "হিফজুল কুরআন (অনাবাসিক)",
      schedule: "ফজর থেকে এশা পর্যন্ত",
      admissionFee: "৫,৯০০ টাকা",
      monthlyFee: "১,৫০০ টাকা",
      highlights: [
        "ফজর থেকে এশা পর্যন্ত নির্ধারিত সময়সূচি অনুযায়ী হিফজ পাঠদান।",
        "বাসায় অবস্থান করে নিয়মিত হিফজ সম্পন্ন করার সুব্যবস্থা।"
      ],
      extraFacilities: [
        "প্রতিদিনের সবক ও পূর্বপাঠ যাচাইয়ের মাধ্যমে নিয়মিত অগ্রগতি নিশ্চিতকরণ।",
        "শুদ্ধ উচ্চারণ ও তাজভিদের ওপর বিশেষ গুরুত্ব।"
      ],
      scholarship: "দরিদ্র, অসহায় ও মেধাবী শিক্ষার্থীদের জন্য ভর্তি ও মাসিক ফি-তে বিশেষ ছাড় ও বৃত্তির ব্যবস্থা রয়েছে।"
    },
    {
      id: "day-care",
      tag: "ডে-কেয়ার সেবা",
      name: "ডে-কেয়ার সুবিধা",
      schedule: "নির্ধারিত সময় অনুযায়ী",
      admissionFee: "—",
      monthlyFee: "৩,০০০ টাকা",
      highlights: [
        "ডে-কেয়ারে অবস্থানরত শিক্ষার্থীদের প্রতিদিন দুই বেলা স্বাস্থ্যসম্মত নাস্তা এবং এক বেলা দুপুরের খাবার প্রদান করা হবে।"
      ],
      extraFacilities: [
        "নির্ধারিত সময় অনুযায়ী নিরাপদ ও যত্নশীল তত্ত্বাবধান।",
        "শিশুদের উপযোগী স্বাস্থ্যকর পরিবেশ ও সময়ানুবর্তিতা।"
      ],
      scholarship: "দরিদ্র, অসহায় ও মেধাবী শিক্ষার্থীদের জন্য বিশেষ ছাড় ও বৃত্তির ব্যবস্থা রয়েছে।"
    },
    {
      id: "kindergarten",
      tag: "প্রাথমিক শাখা",
      name: "কিন্ডারগার্টেন শাখা",
      schedule: "সকাল ৯:০০টা – দুপুর ১২:০০টা",
      admissionFee: "৪,৫০০ টাকা",
      monthlyFee: "৫০০ টাকা",
      highlights: [
        "সকাল ৯:০০টা থেকে দুপুর ১২:০০টা পর্যন্ত নিয়মিত পাঠদান কার্যক্রম।",
        "আধুনিক শিক্ষার পাশাপাশি নৈতিক ও ইসলামিক আদব-কায়দার ভিত্তি গঠন।"
      ],
      extraFacilities: [
        "শিশুবান্ধব শ্রেণিকক্ষ ও ধাপে ধাপে পাঠ্যক্রম সম্পন্ন করার ব্যবস্থা।"
      ],
      scholarship: "দরিদ্র, অসহায় ও মেধাবী শিক্ষার্থীদের জন্য ভর্তি ও মাসিক ফি-তে বিশেষ ছাড় ও বৃত্তির ব্যবস্থা রয়েছে।"
    }
  ];

  const cardsContainer = document.getElementById("nq-adm-cards-container");
  const modalOverlay = document.getElementById("nq-admission-modal-overlay");
  const modalTitle = document.getElementById("nq-modal-title");
  const modalSchedule = document.getElementById("nq-modal-schedule");
  const modalBody = document.getElementById("nq-modal-body");
  const closeBtn = document.getElementById("nq-modal-close");
  const doneBtn = document.getElementById("nq-modal-done");

  if (!cardsContainer || !modalOverlay) return;

  function renderCards() {
    cardsContainer.innerHTML = departmentsData
      .map(
        (dept) => `
        <article class="nq-adm-card">
          <div>
            <span class="nq-adm-card-tag">${dept.tag}</span>
            <h3 class="nq-adm-dept-name">${dept.name}</h3>
            <p class="nq-adm-schedule"><strong>সময়সূচি:</strong> ${dept.schedule}</p>

            <div class="nq-adm-fees">
              <div class="nq-adm-fee-row">
                <span class="nq-adm-fee-label">ভর্তি ফি</span>
                <span class="nq-adm-fee-val">${dept.admissionFee}</span>
              </div>
              <div class="nq-adm-fee-row">
                <span class="nq-adm-fee-label">মাসিক ফি</span>
                <span class="nq-adm-fee-val">${dept.monthlyFee}</span>
              </div>
            </div>
          </div>

          <button type="button" class="nq-adm-btn" data-dept-id="${dept.id}">
            বিস্তারিত
          </button>
        </article>
      `
      )
      .join("");
  }

  function openModal(deptId) {
    const dept = departmentsData.find((item) => item.id === deptId);
    if (!dept) return;

    modalTitle.textContent = dept.name;
    modalSchedule.textContent = "সময়সূচি: " + dept.schedule;

    const highlightsHtml = dept.highlights
      .map((point) => `<li>${point}</li>`)
      .join("");

    const extraHtml = dept.extraFacilities
      ? `<div class="nq-adm-detail-block">
           <h4>✦ অতিরিক্ত সুবিধা</h4>
           <ul class="nq-adm-detail-list">
             ${dept.extraFacilities.map((item) => `<li>${item}</li>`).join("")}
           </ul>
         </div>`
      : "";

    modalBody.innerHTML = `
      <div class="nq-adm-summary-box">
        <div class="nq-adm-summary-item">
          <span>ভর্তি ফি</span>
          <strong>${dept.admissionFee}</strong>
        </div>
        <div class="nq-adm-summary-item">
          <span>মাসিক ফি</span>
          <strong>${dept.monthlyFee}</strong>
        </div>
      </div>

      <div class="nq-adm-detail-block">
        <h4>✦ বিভাগীয় সুবিধা ও প্রদত্ত উপকরণ</h4>
        <ul class="nq-adm-detail-list">
          ${highlightsHtml}
        </ul>
      </div>

      ${extraHtml}

      <div class="nq-adm-scholarship-box">
        <strong>✦ বিশেষ ছাড় ও বৃত্তি সুবিধা:</strong> ${dept.scholarship}
      </div>
    `;

    modalOverlay.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modalOverlay.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  cardsContainer.addEventListener("click", function (e) {
    const btn = e.target.closest(".nq-adm-btn");
    if (!btn) return;
    openModal(btn.getAttribute("data-dept-id"));
  });

  closeBtn.addEventListener("click", closeModal);
  doneBtn.addEventListener("click", closeModal);

  modalOverlay.addEventListener("click", function (e) {
    if (e.target === modalOverlay) {
      closeModal();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modalOverlay.classList.contains("is-open")) {
      closeModal();
    }
  });

  renderCards();
})();
