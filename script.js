

/* =================================
   NASHRUL QURAN INSTITUTE
   RESPONSIVE WEBSITE CSS
================================= */

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

:root {
  --green: #0c493c;
  --green2: #126451;
  --deep: #082f29;
  --gold: #d9b56d;
  --cream: #f7f5ee;
  --ink: #20332e;
  --muted: #68756f;
  --white: #fff;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 90px;
}

body {
  font-family: 'Hind Siliguri', sans-serif;
  color: var(--ink);
  background: #fff;
  line-height: 1.75;
}

a {
  text-decoration: none;
  color: inherit;
}

button, input, textarea, select {
  font: inherit;
}

.container {
  width: min(1160px, calc(100% - 42px));
  margin: auto;
}

/* TOP BAR */

.topline {
  background: var(--deep);
  color: #e9e5d8;
  font-size: 13px;
}

.top-inner {
  display: flex;
  justify-content: space-between;
  gap: 18px;
  padding: 7px 0;
}

.top-inner div {
  display: flex;
  gap: 22px;
}

.top-inner a:hover {
  color: var(--gold);
}

/* HEADER */

.header {
  height: 88px;
  background: #fff;
  position: sticky;
  top: 0;
  z-index: 20;
  box-shadow: 0 5px 25px #092f2910;
}

.nav-wrap {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand {
  display: flex;
  align-items: center;
  gap: 11px;
  color: var(--green);
  line-height: 1.3;
}

.brand img {
  width: 55px;
  height: 55px;
  object-fit: cover;
  border-radius: 50%;
  border: 2px solid #e9dfc5;
}

.brand b {
  display: block;
  font-family: 'Noto Serif Bengali', serif;
  font-size: 19px;
}

.brand small {
  font-size: 12px;
  color: #68756f;
}

.nav {
  display: flex;
  align-items: center;
  gap: 23px;
  font-size: 14px;
  font-weight: 600;
}

.nav > a:not(.nav-cta):hover {
  color: #b68a3d;
}

.nav-cta {
  background: var(--green);
  color: white;
  padding: 11px 19px;
  border-radius: 5px;
}

.menu-toggle {
  display: none;
  border: 0;
  background: none;
  font-size: 28px;
  color: var(--green);
  cursor: pointer;
}

/* HERO */

.hero {
  position: relative;
  overflow: hidden;
  background: linear-gradient(
    115deg,
    #f6f4ec 0%,
    #f7f5ee 58%,
    #e8eee7 100%
  );
  padding: 80px 0 100px;
}

.hero-pattern {
  position: absolute;
  inset: 0;
  opacity: .12;
  background-image: radial-gradient(
    #a58a4c 1px,
    transparent 1px
  );
  background-size: 23px 23px;
  mask-image: linear-gradient(
    90deg,
    black,
    transparent 70%
  );
}

.hero-grid {
  position: relative;
  display: grid;
  grid-template-columns: 1.05fr .95fr;
  align-items: center;
  gap: 70px;
}

.eyebrow {
  display: inline-block;
  color: #a47b34;
  font-size: 24px;
  margin-bottom: 13px;
}

.kicker,
.section-tag {
  color: #a27b39;
  font-weight: 700;
  font-size: 14px;
  letter-spacing: .4px;
}

.hero h1 {
  font-family: 'Noto Serif Bengali', serif;
  color: var(--deep);
  font-size: clamp(36px, 4.5vw, 58px);
  line-height: 1.35;
  margin: 12px 0 18px;
}

.hero h1 em,
.section-copy h2 em,
.section-heading h2 em,
.admission h2 em {
  font-style: normal;
  color: #b68c42;
}

.hero-text {
  max-width: 580px;
  color: #5e6b64;
  font-size: 17px;
}

.hero-actions {
  display: flex;
  gap: 13px;
  flex-wrap: wrap;
  margin-top: 28px;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 13px 23px;
  border-radius: 5px;
  font-weight: 700;
  transition: .25s;
  border: 1px solid transparent;
  cursor: pointer;
}

.btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 24px #102f281e;
}

.btn-gold {
  background: var(--gold);
  color: #2c3026;
}

.btn-outline {
  border-color: #aebcb2;
  color: var(--green);
}

.hero-note {
  margin-top: 28px;
  color: #6b776f;
  font-size: 13px;
}

.pulse {
  display: inline-block;
  width: 8px;
  height: 8px;
  background: #3a9a69;
  border-radius: 50%;
  margin-right: 8px;
  box-shadow: 0 0 0 5px #3a9a6920;
}

.hero-visual {
  position: relative;
  padding: 0 18px 22px 0;
}

.hero-image-frame {
  height: 470px;
  border-radius: 180px 180px 8px 8px;
  overflow: hidden;
  border: 9px solid #fff;
  box-shadow: 0 25px 60px #143b3024;
}

.hero-image-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.floating-card {
  position: absolute;
  left: -40px;
  bottom: 56px;
  background: white;
  padding: 15px 22px;
  display: flex;
  align-items: center;
  gap: 13px;
  border-radius: 7px;
  box-shadow: 0 12px 35px #173b3022;
}

.float-icon {
  background: #f4ebd7;
  color: #a47b34;
  border-radius: 50%;
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  font-size: 21px;
}

.floating-card b,
.floating-card small {
  display: block;
}

.floating-card b {
  color: var(--green);
}

.floating-card small {
  font-size: 12px;
  color: var(--muted);
}

.round-stamp {
  position: absolute;
  right: -18px;
  top: 28px;
  width: 92px;
  height: 92px;
  border-radius: 50%;
  background: var(--green);
  color: #f3d99e;
  border: 4px double #d7bc7a;
  display: grid;
  place-content: center;
  text-align: center;
  font-size: 14px;
  line-height: 1.25;
  transform: rotate(10deg);
}

.hero-bottom {
  position: absolute;
  bottom: -1px;
  left: 0;
  width: 100%;
  height: 28px;
  background: white;
  clip-path: polygon(
    0 100%, 100% 100%, 100% 0, 0 70%
  );
}

/* QUICK FACTS */

.quick-facts {
  background: white;
  padding: 27px 0;
  border-bottom: 1px solid #edf0ec;
}

.facts-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
}

.facts-grid > div {
  display: flex;
  align-items: center;
  gap: 13px;
  border-right: 1px solid #e8ece7;
  padding: 5px 15px;
}

.facts-grid > div:last-child {
  border: 0;
}

.fact-icon {
  font-size: 27px;
}

.facts-grid b,
.facts-grid small {
  display: block;
}

.facts-grid b {
  color: var(--green);
  font-size: 15px;
}

.facts-grid small {
  color: var(--muted);
  font-size: 12px;
}

/* COMMON SECTIONS */

.section {
  padding: 100px 0;
}

.about-grid {
  display: grid;
  grid-template-columns: .85fr 1.15fr;
  align-items: center;
  gap: 85px;
}

.about-photo {
  height: 430px;
  position: relative;
  padding: 0 25px 25px 0;
}

.about-photo:before {
  content: "";
  position: absolute;
  left: 25px;
  right: 0;
  top: 25px;
  bottom: 0;
  border: 2px solid var(--gold);
  border-radius: 5px;
}

.about-photo img {
  position: relative;
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 5px;
}

.photo-caption {
  position: absolute;
  bottom: 0;
  right: 0;
  background: var(--green);
  color: white;
  padding: 10px 23px;
  border-radius: 3px;
}

.section-copy h2,
.section-heading h2 {
  font-family: 'Noto Serif Bengali', serif;
  color: var(--deep);
  font-size: clamp(29px, 3.3vw, 42px);
  line-height: 1.45;
  margin: 12px 0 17px;
}

.section-copy p {
  color: var(--muted);
  margin: 0 0 13px;
}

.text-link {
  display: inline-block;
  margin-top: 15px;
  color: #a27b39;
  font-weight: 700;
}

.text-link span {
  margin-left: 8px;
}

/* DEPARTMENTS */

.departments {
  background: var(--cream);
}

.section-heading {
  text-align: center;
  max-width: 670px;
  margin: 0 auto 45px;
}

.section-heading p {
  color: var(--muted);
}

.dept-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.dept-card {
  position: relative;
  background: white;
  padding: 30px 27px;
  border: 1px solid #ebece4;
  border-radius: 7px;
  transition: .3s;
  overflow: hidden;
}

.dept-card:hover {
  transform: translateY(-7px);
  box-shadow: 0 18px 38px #123e3015;
  border-color: #d5bd8b;
}

.dept-number {
  position: absolute;
  right: 20px;
  top: 12px;
  color: #e9e4d7;
  font-size: 30px;
  font-weight: 700;
}

.dept-icon {
  width: 55px;
  height: 55px;
  border-radius: 50%;
  background: #f4efdf;
  display: grid;
  place-items: center;
  font-size: 25px;
}

.dept-card h3 {
  font-family: 'Noto Serif Bengali', serif;
  color: var(--green);
  font-size: 20px;
  margin: 18px 0 7px;
}

.dept-card p {
  color: var(--muted);
  font-size: 14px;
  min-height: 65px;
}

.dept-card a {
  display: inline-block;
  color: #a27b39;
  font-size: 13px;
  font-weight: 700;
  margin-top: 13px;
}

/* QUOTE */

.quote-band {
  background: linear-gradient(
    110deg,
    var(--deep),
    var(--green2)
  );
  color: #fff;
  text-align: center;
  padding: 57px 0;
}

.quote-content > span {
  font-family: Georgia;
  font-size: 55px;
  color: var(--gold);
  line-height: 1;
}

.quote-content p {
  font-family: 'Noto Serif Bengali', serif;
  font-size: 27px;
}

.quote-content small {
  color: #d5c69f;
}

/* GALLERY */

.gallery-grid {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr;
  grid-template-rows: 270px;
  gap: 16px;
}

.gallery-item {
  border: 0;
  position: relative;
  overflow: hidden;
  border-radius: 6px;
  background: #ddd;
  cursor: pointer;
  text-align: left;
}

.gallery-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: .5s;
}

.gallery-item:hover img {
  transform: scale(1.06);
}

.gallery-item:after {
  content: "";
  position: absolute;
  inset: 45% 0 0;
  background: linear-gradient(
    transparent,
    #061f19b8
  );
}

.gallery-item span {
  position: absolute;
  z-index: 1;
  bottom: 17px;
  left: 18px;
  color: #fff;
  font-weight: 600;
}

/* ADMISSION */

.admission {
  background: linear-gradient(
    115deg,
    #082f29,
    #0c493c
  );
  color: white;
  padding: 90px 0;
}

.admission-grid {
  display: grid;
  grid-template-columns: 1fr .9fr;
  gap: 85px;
  align-items: center;
}

.light-tag {
  color: var(--gold);
}

.admission h2 {
  font-family: 'Noto Serif Bengali', serif;
  font-size: clamp(30px, 3.4vw, 43px);
  line-height: 1.45;
  margin: 14px 0 17px;
}

.admission-copy > p {
  color: #d0ded6;
  max-width: 540px;
}

.admission ul {
  list-style: none;
  margin: 22px 0 28px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 9px;
  color: #e5e9e2;
}

.admission-form {
  background: white;
  color: var(--ink);
  padding: 34px;
  border-radius: 8px;
  box-shadow: 0 18px 50px #001b153d;
}

.admission-form h3 {
  font-family: 'Noto Serif Bengali', serif;
  color: var(--green);
  font-size: 22px;
}

.admission-form > p {
  color: var(--muted);
  font-size: 13px;
  margin-bottom: 17px;
}

.admission-form label {
  display: block;
  font-size: 13px;
  font-weight: 600;
  margin: 12px 0;
  color: #394c43;
}

.admission-form input,
.admission-form select,
.admission-form textarea {
  display: block;
  width: 100%;
  margin-top: 5px;
  padding: 11px 12px;
  border: 1px solid #dfe5df;
  border-radius: 4px;
  outline: none;
  background: #fbfcfa;
  color: var(--ink);
}

.admission-form input:focus,
.admission-form select:focus,
.admission-form textarea:focus {
  border-color: var(--green);
}

.form-submit {
  width: 100%;
  border: 0;
  cursor: pointer;
  margin-top: 10px;
}

.btn-green {
  background: var(--green);
  color: white;
}

.form-note {
  display: block;
  text-align: center;
  color: #839087;
  font-size: 11px;
  margin-top: 10px;
}

/* CONTACT */

.contact {
  background: #fbfaf6;
}

.contact-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}

.contact-card {
  background: #fff;
  padding: 25px;
  border: 1px solid #e9e9df;
  border-radius: 6px;
  display: flex;
  flex-direction: column;
  transition: .25s;
}

.contact-card:hover {
  transform: translateY(-5px);
  border-color: var(--gold);
}

.contact-card > span {
  font-size: 25px;
  color: #b68c42;
}

.contact-card small {
  color: var(--muted);
  margin-top: 10px;
}

.contact-card b {
  color: var(--green);
  font-size: 16px;
  overflow-wrap: anywhere;
}

.contact-card em {
  font-style: normal;
  color: #b68c42;
  font-size: 12px;
  margin-top: 8px;
}

.address-box {
  margin-top: 20px;
  background: #f0eee4;
  padding: 22px 25px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  border-radius: 6px;
}

.address-box > div {
  display: flex;
  align-items: center;
  gap: 15px;
}

.address-icon {
  font-size: 32px;
  color: #a47b34;
}

.address-box small,
.address-box b {
  display: block;
}

.address-box small {
  color: var(--muted);
}

.address-box b {
  color: var(--green);
}

.btn-outline-dark {
  border-color: var(--green);
  color: var(--green);
  white-space: nowrap;
}

/* FOOTER */

.footer {
  background: #062b25;
  color: #d8e1db;
}

.footer-main {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr;
  gap: 60px;
  padding: 60px 0;
}

.footer-brand {
  display: grid;
  grid-template-columns: 55px 1fr;
  align-items: center;
  column-gap: 12px;
}

.footer-brand img {
  width: 55px;
  height: 55px;
  border-radius: 50%;
  grid-row: span 2;
}

.footer-brand b,
.footer-brand small {
  display: block;
}

.footer-brand b {
  font-family: 'Noto Serif Bengali', serif;
  color: white;
  font-size: 18px;
}

.footer-brand small {
  font-size: 12px;
}

.footer-brand p {
  grid-column: 1 / -1;
  color: #a9bbb1;
  margin-top: 14px;
}

.footer h4 {
  color: var(--gold);
  margin-bottom: 13px;
}

.footer-main > div:not(:first-child) a,
.footer-main > div:not(:first-child) p {
  display: block;
  color: #b8c8bf;
  font-size: 14px;
  margin: 7px 0;
}

.footer a:hover {
  color: var(--gold);
}

.copyright {
  border-top: 1px solid #ffffff1b;
  padding: 15px 0;
  text-align: center;
  color: #9fb1a7;
  font-size: 12px;
}

/* WHATSAPP BUTTON */

.floating-whatsapp {
  position: fixed;
  right: 22px;
  bottom: 22px;
  width: 54px;
  height: 54px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: #1eaa68;
  color: white;
  font-size: 27px;
  box-shadow: 0 7px 20px #001b1544;
  z-index: 15;
}

/* IMAGE LIGHTBOX */

.lightbox {
  position: fixed;
  inset: 0;
  background: #031b17ed;
  z-index: 40;
  display: none;
  align-items: center;
  justify-content: center;
  padding: 35px;
}

.lightbox.open {
  display: flex;
}

.lightbox img {
  max-width: min(900px, 95vw);
  max-height: 85vh;
  object-fit: contain;
  border-radius: 5px;
}

.lightbox-close {
  position: absolute;
  top: 15px;
  right: 25px;
  border: 0;
  background: none;
  color: #fff;
  font-size: 42px;
  cursor: pointer;
}

/* SCROLL ANIMATION */

.reveal {
  opacity: 0;
  transform: translateY(22px);
  transition: opacity .7s ease, transform .7s ease;
}

.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

/* =================================
   TABLET AND SMALL LAPTOP
================================= */

@media (max-width: 950px) {

  .nav {
    gap: 12px;
    font-size: 13px;
  }

  .hero-grid {
    gap: 35px;
  }

  .about-grid {
    gap: 45px;
  }

  .admission-grid {
    gap: 40px;
  }
}

/* =================================
   TABLET AND MOBILE
================================= */

@media (max-width: 760px) {

  .container {
    width: min(100% - 30px, 560px);
  }

  .top-inner {
    font-size: 11px;
  }

  .top-inner > span {
    max-width: 53%;
  }

  .top-inner div {
    gap: 10px;
  }

  .header {
    height: 75px;
  }

  .brand img {
    width: 48px;
    height: 48px;
  }

  .brand b {
    font-size: 16px;
  }

  .menu-toggle {
    display: block;
  }

  .nav {
    display: none;
    position: absolute;
    top: 75px;
    left: 0;
    right: 0;
    background: white;
    padding: 18px 22px 24px;
    box-shadow: 0 15px 20px #001b1520;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
  }

  .nav.open {
    display: flex;
  }

  .nav a {
    padding: 10px 4px;
    border-bottom: 1px solid #edf0eb;
  }

  .nav .nav-cta {
    text-align: center;
    margin-top: 10px;
    border: 0;
  }

  .hero {
    padding: 55px 0 75px;
  }

  .hero-grid {
    grid-template-columns: 1fr;
    gap: 45px;
  }

  .hero h1 {
    font-size: 39px;
  }

  .hero-text {
    font-size: 15px;
  }

  .hero-visual {
    width: 88%;
    margin: auto;
  }

  .hero-image-frame {
    height: 380px;
  }

  .floating-card {
    left: -22px;
    bottom: 35px;
    padding: 11px 14px;
  }

  .round-stamp {
    right: -24px;
    width: 78px;
    height: 78px;
    font-size: 12px;
  }

  .facts-grid {
    grid-template-columns: 1fr 1fr;
    gap: 14px;
  }

  .facts-grid > div {
    border: 0;
    padding: 5px;
  }

  .section {
    padding: 70px 0;
  }

  .about-grid {
    grid-template-columns: 1fr;
    gap: 35px;
  }

  .about-photo {
    height: 350px;
    width: 90%;
  }

  .section-copy h2,
  .section-heading h2 {
    font-size: 31px;
  }

  .dept-grid {
    grid-template-columns: 1fr 1fr;
    gap: 13px;
  }

  .dept-card {
    padding: 23px 18px;
  }

  .dept-card h3 {
    font-size: 17px;
  }

  .dept-card p {
    font-size: 13px;
  }

  .quote-content p {
    font-size: 22px;
  }

  .gallery-grid {
    grid-template-columns: 1fr 1fr;
    grid-template-rows: 230px 170px;
  }

  .gallery-large {
    grid-column: 1 / -1;
  }

  .admission {
    padding: 70px 0;
  }

  .admission-grid {
    grid-template-columns: 1fr;
    gap: 35px;
  }

  .admission-form {
    padding: 25px;
  }

  .contact-grid {
    grid-template-columns: 1fr;
  }

  .address-box {
    align-items: flex-start;
    flex-direction: column;
  }

  .footer-main {
    grid-template-columns: 1fr 1fr;
    gap: 35px;
  }

  .footer-brand {
    grid-column: 1 / -1;
  }
}

/* =================================
   SMALL MOBILE PHONES
================================= */

@media (max-width: 430px) {

  .top-inner > span {
    display: none;
  }

  .top-inner {
    justify-content: center;
  }

  .hero h1 {
    font-size: 34px;
  }

  .hero-image-frame {
    height: 320px;
  }

  .facts-grid {
    grid-template-columns: 1fr 1fr;
  }

  .dept-grid {
    grid-template-columns: 1fr;
  }

  .dept-card p {
    min-height: 0;
  }

  .admission ul {
    grid-template-columns: 1fr;
  }

  .gallery-grid {
    grid-template-rows: 200px 150px;
  }

  .footer-main {
    grid-template-columns: 1fr;
  }

  .footer-brand {
    grid-column: auto;
  }

  .floating-whatsapp {
    right: 14px;
    bottom: 14px;
  }
}
/* Nashrul Quran Admission & Fees Section - Full-Width & Multi-Device Responsive */
#nq-admission-section,
#nq-admission-section *,
#nq-admission-section *::before,
#nq-admission-section *::after {
  box-sizing: border-box !important;
  word-break: normal !important;
  overflow-wrap: break-word !important;
}

#nq-admission-section {
  --nq-emerald-dark: #064e3b;
  --nq-emerald: #047857;
  --nq-emerald-light: #ecfdf5;
  --nq-gold: #c59b27;
  --nq-gold-soft: #fef9e7;
  --nq-gold-border: #e6c86e;
  --nq-ink: #111827;
  --nq-muted: #4b5563;
  --nq-surface: #ffffff;
  --nq-bg: #f8faf9;
  --nq-border: #d1e7dd;

  display: block !important;
  width: 100% !important;
  max-width: 100% !important;
  min-width: 100% !important;
  float: none !important;
  clear: both !important;
  margin-left: 0 !important;
  margin-right: 0 !important;
  background-color: var(--nq-bg);
  color: var(--nq-ink);
  padding: 56px 20px;
  position: relative;
}

#nq-admission-section .nq-adm-container {
  width: 100% !important;
  max-width: 1280px !important;
  margin: 0 auto !important;
  padding: 0 12px;
}

#nq-admission-section .nq-adm-header {
  text-align: center;
  width: 100% !important;
  max-width: 820px !important;
  margin: 0 auto 38px !important;
}

#nq-admission-section .nq-adm-badge {
  display: inline-block;
  background-color: var(--nq-gold-soft);
  color: #8a6608;
  border: 1px solid var(--nq-gold-border);
  padding: 6px 16px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 12px;
  white-space: nowrap;
}

#nq-admission-section .nq-adm-title {
  margin: 0 0 10px;
  font-size: clamp(24px, 3vw, 36px);
  font-weight: 800;
  color: var(--nq-emerald-dark);
  line-height: 1.3;
}

#nq-admission-section .nq-adm-subtitle {
  margin: 0;
  font-size: clamp(14px, 1.4vw, 16px);
  color: var(--nq-muted);
  line-height: 1.65;
}

/* বড় স্ক্রিনে (PC/Laptop) ২ কলাম, ট্যাবলেটে ২ কলাম, ফোনে ১ কলাম */
#nq-admission-section .nq-adm-grid {
  display: grid !important;
  grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
  gap: 24px !important;
  width: 100% !important;
  max-width: 100% !important;
}

/* ফোন ও ছোট স্ক্রিনের জন্য অটোমেটিক রেসপন্সিভ */
@media (max-width: 767px) {
  #nq-admission-section {
    padding: 36px 12px !important;
  }
  #nq-admission-section .nq-adm-container {
    padding: 0 4px !important;
  }
  #nq-admission-section .nq-adm-grid {
    grid-template-columns: 1fr !important;
    gap: 16px !important;
  }
  #nq-admission-section .nq-adm-card {
    padding: 20px 16px !important;
  }
}

#nq-admission-section .nq-adm-card {
  width: 100% !important;
  max-width: 100% !important;
  min-width: 0 !important;
  background: var(--nq-surface);
  border: 1.5px solid var(--nq-border);
  border-top: 5px solid var(--nq-emerald);
  border-radius: 16px;
  padding: 24px 22px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-shadow: 0 8px 24px rgba(6, 78, 59, 0.06);
  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
}

#nq-admission-section .nq-adm-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 14px 30px rgba(6, 78, 59, 0.12);
  border-top-color: var(--nq-gold);
}

#nq-admission-section .nq-adm-card-tag {
  display: inline-block;
  font-size: 12.5px;
  font-weight: 700;
  color: var(--nq-emerald);
  background: var(--nq-emerald-light);
  padding: 4px 12px;
  border-radius: 6px;
  margin-bottom: 12px;
  white-space: nowrap;
}

#nq-admission-section .nq-adm-dept-name {
  margin: 0 0 8px;
  font-size: 20px;
  font-weight: 800;
  color: var(--nq-emerald-dark);
  line-height: 1.35;
}

#nq-admission-section .nq-adm-schedule {
  font-size: 14px;
  color: var(--nq-muted);
  margin: 0 0 18px;
  padding-bottom: 14px;
  border-bottom: 1px dashed #cbd5e1;
  line-height: 1.55;
}

#nq-admission-section .nq-adm-fees {
  background: #f9fbfa;
  border: 1px solid #e2ece7;
  border-radius: 12px;
  padding: 12px 16px;
  margin-bottom: 18px;
}

#nq-admission-section .nq-adm-fee-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 7px 0;
  font-size: 14.5px;
}

#nq-admission-section .nq-adm-fee-row + .nq-adm-fee-row {
  border-top: 1px solid #e5e7eb;
}

#nq-admission-section .nq-adm-fee-label {
  color: var(--nq-muted);
  font-weight: 600;
  white-space: nowrap;
}

#nq-admission-section .nq-adm-fee-val {
  color: var(--nq-emerald-dark);
  font-weight: 800;
  font-size: 15.5px;
  white-space: nowrap;
}

#nq-admission-section .nq-adm-btn {
  width: 100%;
  cursor: pointer;
  border: none;
  border-radius: 10px;
  padding: 12px 16px;
  font-size: 15px;
  font-weight: 700;
  color: #ffffff;
  background: linear-gradient(135deg, var(--nq-emerald-dark), var(--nq-emerald));
  box-shadow: 0 4px 12px rgba(4, 120, 87, 0.22);
  transition: opacity 0.2s ease, transform 0.15s ease;
}

#nq-admission-section .nq-adm-btn:hover {
  opacity: 0.94;
}

/* Modal Styles */
#nq-admission-modal-overlay {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(10, 25, 20, 0.65);
  backdrop-filter: blur(3px);
  z-index: 99999;
  padding: 16px;
  overflow-y: auto;
  align-items: center;
  justify-content: center;
}

#nq-admission-modal-overlay.is-open {
  display: flex;
}

#nq-admission-modal-overlay .nq-adm-modal {
  background: #ffffff;
  width: 100%;
  max-width: 560px;
  border-radius: 18px;
  border-top: 6px solid var(--nq-gold);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.28);
  overflow: hidden;
}

#nq-admission-modal-overlay .nq-adm-modal-head {
  background: linear-gradient(135deg, #064e3b, #065f46);
  color: #ffffff;
  padding: 20px 24px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

#nq-admission-modal-overlay .nq-adm-modal-title {
  margin: 0;
  font-size: 20px;
  font-weight: 800;
  line-height: 1.3;
}

#nq-admission-modal-overlay .nq-adm-modal-sub {
  margin: 4px 0 0;
  font-size: 13.5px;
  color: #fde68a;
  font-weight: 600;
}

#nq-admission-modal-overlay .nq-adm-close-btn {
  background: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.25);
  color: #ffffff;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

#nq-admission-modal-overlay .nq-adm-close-btn:hover {
  background: rgba(255, 255, 255, 0.25);
}

#nq-admission-modal-overlay .nq-adm-modal-body {
  padding: 22px 24px;
  max-height: 75vh;
  overflow-y: auto;
}

#nq-admission-modal-overlay .nq-adm-summary-box {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  background: #f0fdf4;
  border: 1px solid #bbf7d0;
  border-radius: 12px;
  padding: 14px;
  margin-bottom: 18px;
}

#nq-admission-modal-overlay .nq-adm-summary-item span {
  display: block;
  font-size: 12px;
  color: #4b5563;
  font-weight: 600;
}

#nq-admission-modal-overlay .nq-adm-summary-item strong {
  font-size: 16px;
  color: #064e3b;
  font-weight: 800;
}

#nq-admission-modal-overlay .nq-adm-detail-block {
  margin-bottom: 16px;
}

#nq-admission-modal-overlay .nq-adm-detail-block h4 {
  margin: 0 0 8px;
  font-size: 15px;
  font-weight: 800;
  color: #064e3b;
}

#nq-admission-modal-overlay .nq-adm-detail-list {
  margin: 0;
  padding-left: 18px;
  color: #374151;
  font-size: 14px;
  line-height: 1.65;
}

#nq-admission-modal-overlay .nq-adm-scholarship-box {
  background: #fef9e7;
  border: 1px solid #e6c86e;
  border-left: 4px solid #c59b27;
  border-radius: 10px;
  padding: 12px 14px;
  font-size: 13.5px;
  color: #5c4304;
  line-height: 1.6;
}

#nq-admission-modal-overlay .nq-adm-modal-foot {
  padding: 14px 24px 20px;
  display: flex;
  justify-content: flex-end;
}

#nq-admission-modal-overlay .nq-adm-done-btn {
  background: #064e3b;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
}
