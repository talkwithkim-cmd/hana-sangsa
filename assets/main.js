/* 하나상사 — 공통 스크립트 */
(function () {
  "use strict";

  /* 연도 */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* 모바일 메뉴 */
  var navToggle = document.querySelector(".nav-toggle");
  var mainNav = document.getElementById("main-nav");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      var open = mainNav.getAttribute("data-open") === "true";
      mainNav.setAttribute("data-open", open ? "false" : "true");
      navToggle.setAttribute("aria-expanded", open ? "false" : "true");
      navToggle.setAttribute("aria-label", open ? "메뉴 열기" : "메뉴 닫기");
    });
    mainNav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        mainNav.setAttribute("data-open", "false");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* FAQ 아코디언 */
  var faqButtons = Array.prototype.slice.call(document.querySelectorAll(".faq-q"));
  faqButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var panel = document.getElementById(btn.getAttribute("aria-controls"));
      var isOpen = btn.getAttribute("aria-expanded") === "true";
      /* 한 번에 하나만 열리도록 */
      faqButtons.forEach(function (other) {
        if (other === btn) return;
        var otherPanel = document.getElementById(other.getAttribute("aria-controls"));
        other.setAttribute("aria-expanded", "false");
        if (otherPanel) otherPanel.setAttribute("data-open", "false");
      });
      btn.setAttribute("aria-expanded", isOpen ? "false" : "true");
      if (panel) panel.setAttribute("data-open", isOpen ? "false" : "true");
    });
  });

  /* 모달 (이용약관 · 개인정보처리방침) */
  var lastFocused = null;

  function openModal(id) {
    var modal = document.getElementById(id);
    if (!modal) return;
    lastFocused = document.activeElement;
    modal.setAttribute("data-open", "true");
    document.body.style.overflow = "hidden";
    var closeBtn = modal.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.setAttribute("data-open", "false");
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-modal]"), function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      openModal(link.getAttribute("data-modal"));
    });
  });

  Array.prototype.forEach.call(document.querySelectorAll(".modal"), function (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target.hasAttribute("data-close")) closeModal(modal);
    });
    modal.addEventListener("keydown", function (e) {
      if (e.key === "Tab") {
        var focusables = modal.querySelectorAll("button, a[href]");
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      var openModalEl = document.querySelector('.modal[data-open="true"]');
      if (openModalEl) closeModal(openModalEl);
    }
  });

  if (window.location.hash) {
    var hashId = window.location.hash.replace("#", "");
    if (document.getElementById(hashId) && document.getElementById(hashId).classList.contains("modal")) {
      openModal(hashId);
    }
  }

  /* 스크롤 등장 효과 */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (revealEls.length) {
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    }
  }

  /* ---------- 견적 요청 폼 ---------- */
  var form = document.getElementById("quote-form-el");
  if (!form) return;

  var phone1 = document.getElementById("phone1");
  var phone2 = document.getElementById("phone2");
  var phone3 = document.getElementById("phone3");
  var phoneFull = document.getElementById("phone-full");
  var status = document.getElementById("form-status");
  var replyto = document.getElementById("replyto-field");

  function digits(v) { return (v || "").replace(/[^0-9]/g, ""); }

  function syncPhone() {
    var parts = [digits(phone1.value), digits(phone2.value), digits(phone3.value)];
    phoneFull.value = parts.every(function (p) { return p === ""; }) ? "" : parts.join("-").replace(/-+$/, "");
  }

  [phone1, phone2, phone3].forEach(function (input, idx) {
    if (!input) return;
    input.addEventListener("input", function () {
      input.value = digits(input.value);
      syncPhone();
      clearError("phone");
      if (input.value.length >= (idx === 0 ? 3 : 4)) {
        var next = idx === 0 ? phone2 : phone3;
        if (next && !next.value) next.focus();
      }
    });
    input.addEventListener("blur", syncPhone);
  });

  function errorEl(key) {
    return document.querySelector('[data-error-for="' + key + '"]');
  }

  function showError(key) {
    var el = errorEl(key);
    if (el) el.setAttribute("data-show", "true");
  }

  function clearError(key) {
    var el = errorEl(key);
    if (el) el.setAttribute("data-show", "false");
    var field = document.getElementById(key === "consent" ? "consent" : key);
    if (field && field.getAttribute) field.removeAttribute("aria-invalid");
  }

  function markInvalid(field, key) {
    if (field && field.setAttribute) field.setAttribute("aria-invalid", "true");
    showError(key);
  }

  function isEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  }

  /* 입력하면 그 항목의 오류 표시를 지운다 */
  ["name", "company", "email", "part", "qty", "due"].forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("input", function () {
      if (el.value.trim() !== "") clearError(id);
    });
    el.addEventListener("change", function () {
      if (el.value.trim() !== "") clearError(id);
    });
  });

  var consentBox = document.getElementById("consent");
  if (consentBox) {
    consentBox.addEventListener("change", function () {
      if (consentBox.checked) clearError("consent");
    });
  }

  /* 사진 미리보기 */
  var photo = document.getElementById("photo");
  var preview = document.getElementById("upload-preview");
  var thumb = document.getElementById("upload-thumb");
  var nameEl = document.getElementById("upload-name");
  var clearBtn = document.getElementById("upload-clear");

  if (photo && preview) {
    photo.addEventListener("change", function () {
      var files = photo.files;
      if (!files || !files.length) {
        preview.setAttribute("data-show", "false");
        return;
      }
      var file = files[0];
      nameEl.textContent = files.length > 1
        ? file.name + " 외 " + (files.length - 1) + "장"
        : file.name;
      if (/^image\//.test(file.type)) {
        var url = URL.createObjectURL(file);
        thumb.src = url;
        thumb.style.display = "";
        thumb.onload = function () { URL.revokeObjectURL(url); };
      } else {
        thumb.style.display = "none";
      }
      preview.setAttribute("data-show", "true");
    });

    clearBtn.addEventListener("click", function () {
      photo.value = "";
      thumb.removeAttribute("src");
      nameEl.textContent = "";
      preview.setAttribute("data-show", "false");
    });
  }

  /* 메일 앱 대체 경로: 입력값을 본문에 담는다 */
  var mailtoLink = document.getElementById("mailto-link");
  function buildMailto() {
    if (!mailtoLink) return;
    var lines = [
      "담당자: " + (document.getElementById("name").value || ""),
      "회사명: " + (document.getElementById("company").value || ""),
      "연락처: " + (phoneFull.value || ""),
      "이메일: " + (document.getElementById("email").value || ""),
      "품번/제품명: " + (document.getElementById("part").value || ""),
      "수량: " + (document.getElementById("qty").value || ""),
      "희망 납기: " + (document.getElementById("due").value || ""),
      "정품/호환품: " + ((form.querySelector('input[name="정품/호환품"]:checked') || {}).value || ""),
      "세금계산서: " + (form.querySelector('input[name="세금계산서"]').checked ? "발행 필요" : "해당 없음"),
      "알게 된 경로: " + (document.getElementById("source").value || ""),
      "",
      "추가 설명:",
      (document.getElementById("memo").value || "")
    ];
    mailtoLink.href = "mailto:talkwithkim@gmail.com?subject=" +
      encodeURIComponent("[하나상사] 견적 요청") +
      "&body=" + encodeURIComponent(lines.join("\n"));
  }
  form.addEventListener("input", buildMailto);
  form.addEventListener("change", buildMailto);
  buildMailto();

  /* 제출 검증 */
  form.addEventListener("submit", function (e) {
    syncPhone();
    var email = document.getElementById("email");
    var invalid = [];

    function check(id, condition) {
      var el = document.getElementById(id);
      if (!condition(el)) {
        markInvalid(el, id);
        invalid.push(el);
        return false;
      }
      clearError(id);
      return true;
    }

    check("name", function (el) { return el.value.trim() !== ""; });
    var d = digits(phone1.value) + digits(phone2.value) + digits(phone3.value);
    check("phone", function () { return d.length >= 9 && d.length <= 11; });
    check("company", function (el) { return el.value.trim() !== ""; });
    check("email", function (el) { return isEmail(el.value.trim()); });
    check("part", function (el) { return el.value.trim() !== ""; });
    check("qty", function (el) { return el.value.trim() !== ""; });
    check("due", function (el) { return el.value !== ""; });

    var consent = document.getElementById("consent");
    if (!consent.checked) {
      showError("consent");
      invalid.push(consent);
    } else {
      clearError("consent");
    }

    if (invalid.length) {
      e.preventDefault();
      status.setAttribute("data-show", "true");
      var first = invalid[0];
      if (first && first.focus) first.focus();
      if (first && first.scrollIntoView) {
        first.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    status.setAttribute("data-show", "false");
    if (replyto) replyto.value = email.value.trim();

    var btn = form.querySelector(".btn-submit");
    if (btn) {
      btn.disabled = true;
      btn.textContent = "보내는 중…";
    }
    /* FormSubmit 이 응답하지 않을 때를 대비해 잠시 뒤 버튼을 되돌린다 */
    window.setTimeout(function () {
      if (btn) {
        btn.disabled = false;
        btn.textContent = "견적 요청 보내기";
      }
    }, 15000);
  });
})();
