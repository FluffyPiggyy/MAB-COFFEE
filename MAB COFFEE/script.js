const currentPage = window.location.pathname.split("/").pop() || "index.html";

// 1. Highlight active navigation link in the header
const navLinks = document.querySelectorAll(".navbar .nav-link");
navLinks.forEach(function (link) {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
    link.setAttribute("aria-current", "page");
  }
});

// 2. Cross-Device Video Autoplay (Desktop, Tablet & Mobile)
const autoVideos = document.querySelectorAll("main video");

autoVideos.forEach(function (video) {
  video.muted = true;
  video.playsInline = true;
  video.setAttribute("muted", "");
  video.setAttribute("playsinline", "");

  const playPromise = video.play();
  if (playPromise !== undefined) {
    playPromise.catch(function () {
      function resumeOnInteract() {
        video.play();
        document.removeEventListener("touchstart", resumeOnInteract);
        document.removeEventListener("click", resumeOnInteract);
      }
      document.addEventListener("touchstart", resumeOnInteract, { once: true });
      document.addEventListener("click", resumeOnInteract, { once: true });
    });
  }
});

// 3. Contact Us Form Front-End Validation (contact.html)
const contactNameInput = document.getElementById("contactName");
const contactEmailInput = document.getElementById("contactEmail");
const contactMessageInput = document.getElementById("contactMessage");

if (contactNameInput && contactEmailInput && contactMessageInput) {
  const contactForm = contactNameInput.closest("form");
  const feedbackBox = document.createElement("p");
  feedbackBox.id = "formFeedback";
  feedbackBox.className = "mt-3 fw-semibold text-light";
  contactForm.appendChild(feedbackBox);

  const namePattern = /^[A-Za-z\s]+$/;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameValue = contactNameInput.value.trim();
    const emailValue = contactEmailInput.value.trim();
    const messageValue = contactMessageInput.value.trim();

    feedbackBox.textContent = "";

    if (!namePattern.test(nameValue)) {
      feedbackBox.textContent = "Name must contain letters and spaces only.";
      contactNameInput.focus();
      return;
    }

    if (!emailPattern.test(emailValue)) {
      feedbackBox.textContent = "Please enter a valid email address.";
      contactEmailInput.focus();
      return;
    }

    if (messageValue.length < 10) {
      feedbackBox.textContent = "Message must be at least 10 characters long.";
      contactMessageInput.focus();
      return;
    }

    feedbackBox.textContent =
      "Thank you, " + nameValue + "! Your message has been sent.";
    contactForm.reset();
  });
}

// 4. Newsletter "Stay in touch" Form Validation (index.html & contact.html)
const newsletterForms = document.querySelectorAll(".newsletter-form");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

newsletterForms.forEach(function (form) {
  const emailInput = form.querySelector('input[type="email"]');
  const feedback = document.createElement("p");
  feedback.className = "small fw-semibold mt-2 mb-0";
  form.parentElement.appendChild(feedback);

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const emailVal = emailInput.value.trim();

    if (!emailPattern.test(emailVal)) {
      feedback.classList.add("text-danger");
      feedback.textContent = "Please enter a valid email address.";
      emailInput.focus();
      return;
    }

    feedback.classList.remove("text-danger");
    feedback.textContent = "Thanks for signing up, " + emailVal + "!";
    form.reset();
  });
});

// 5. Gallery Lightbox Modal for Photos & Videos (gallery.html)
if (currentPage === "gallery.html") {
  const galleryMedia = document.querySelectorAll(
    "main .gallery-grid img, main .gallery-grid video",
  );

  if (galleryMedia.length > 0) {
    const modalContainer = document.createElement("div");
    modalContainer.innerHTML = `
      <div class="modal fade" id="mabGalleryModal">
        <div class="modal-dialog modal-dialog-centered modal-lg">
          <div class="modal-content gallery-modal-content">
            <div class="modal-header">
              <h5 class="modal-title fw-bold gallery-modal-title" id="mabGalleryModalTitle">MAB Coffee</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body text-center pt-0">
              <img id="mabGalleryModalImg" src="" alt="Preview"
                class="img-fluid rounded shadow-sm d-none gallery-modal-media" />
              <video id="mabGalleryModalVideo" src="" controls autoplay loop muted playsinline
                class="w-100 rounded shadow-sm d-none gallery-modal-media"></video>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modalContainer);

    const modalEl = document.getElementById("mabGalleryModal");
    const modalImg = document.getElementById("mabGalleryModalImg");
    const modalVideo = document.getElementById("mabGalleryModalVideo");
    const modalTitle = document.getElementById("mabGalleryModalTitle");

    modalEl.addEventListener("hidden.bs.modal", function () {
      modalVideo.pause();
      modalVideo.removeAttribute("src");
      modalImg.removeAttribute("src");
    });

    galleryMedia.forEach(function (item) {
      item.addEventListener("click", function () {
        const isVideo = item.tagName.toLowerCase() === "video";
        const src = isVideo
          ? item.currentSrc || item.querySelector("source").getAttribute("src")
          : item.getAttribute("src");

        if (isVideo) {
          modalImg.classList.add("d-none");
          modalVideo.classList.remove("d-none");
          modalVideo.setAttribute("src", src);
          modalTitle.textContent =
            item.getAttribute("title") || "MAB Coffee Video";
        } else {
          modalVideo.pause();
          modalVideo.classList.add("d-none");
          modalImg.classList.remove("d-none");
          modalImg.setAttribute("src", src);
          modalTitle.textContent =
            item.getAttribute("alt") || "MAB Coffee Gallery";
        }

        if (typeof bootstrap !== "undefined") {
          const bsModal = new bootstrap.Modal(modalEl);
          bsModal.show();
        }
      });
    });
  }
}
