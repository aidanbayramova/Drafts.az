"use strict";
document.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector("#info");
  const elements = container.querySelectorAll(".draggable");

  elements.forEach((el, i) => {
    const delay = i * 100;
    setTimeout(() => {
      const cols = 2; 
      const gap = 18;
      const itemWidth = 100;
      const itemHeight = 100;

      const col = i % cols;
      const row = Math.floor(i / cols);

      const startTop = -120;
      const targetTop = container.clientHeight - (row + 1) * (itemHeight + gap) + 76;
      const targetLeft =
        (container.clientWidth / 2) -
        (cols * (itemWidth + gap)) / 2 +
        col * (itemWidth + gap);

      el.style.position = "absolute";
      el.style.opacity = "0";
      el.style.top = `${startTop}px`;
      el.style.left = `${targetLeft}px`;
      el.style.transition = "all 0.6s cubic-bezier(.25,1.3,.5,1)";
      el.style.transform = "scale(0.9)";

      requestAnimationFrame(() => {
        setTimeout(() => {
          el.style.opacity = "1";
          el.style.top = `${targetTop}px`;
          el.style.transform = "scale(1)";
        }, 50);
      });
    }, delay);
  });

  elements.forEach((el) => {
    let isDragging = false;
    let offsetX, offsetY;

    el.addEventListener("mousedown", (e) => {
      isDragging = true;
      el.style.zIndex = 1000;
      const rect = el.getBoundingClientRect();
      offsetX = e.clientX - rect.left;
      offsetY = e.clientY - rect.top;
    });

    document.addEventListener("mousemove", (e) => {
      if (!isDragging) return;
      const containerRect = container.getBoundingClientRect();
      const elRect = el.getBoundingClientRect();
      let left = e.clientX - containerRect.left - offsetX;
      let top = e.clientY - containerRect.top - offsetY;
      left = Math.max(0, Math.min(left, containerRect.width - elRect.width));
      top = Math.max(0, Math.min(top, containerRect.height - elRect.height));
      el.style.left = `${left}px`;
      el.style.top = `${top}px`;
    });

    document.addEventListener("mouseup", () => {
      if (isDragging) {
        isDragging = false;
        el.style.zIndex = "";
      }
    });
  });

  const teamCards = document.querySelectorAll(".team-card");
  const prevBtn = document.getElementById("prev");
  const nextBtn = document.getElementById("next");
  if (teamCards.length > 0 && prevBtn && nextBtn) {
    let currentIndex = 0;
    const updateActiveCard = (i) => {
      teamCards.forEach((card) => {
        card.classList.remove("active");
        card.style.display = "none";
      });
      teamCards[i].classList.add("active");
      teamCards[i].style.display = "block";
    };
    updateActiveCard(currentIndex);
    nextBtn.onclick = () => {
      currentIndex = (currentIndex + 1) % teamCards.length;
      updateActiveCard(currentIndex);
    };
    prevBtn.onclick = () => {
      currentIndex = (currentIndex - 1 + teamCards.length) % teamCards.length;
      updateActiveCard(currentIndex);
    };
  }

  const accordions = document.querySelectorAll(".accordion-item");
  accordions.forEach((item) => {
    const btn = item.querySelector(".toggle");
    btn.addEventListener("click", () => {
      accordions.forEach((other) => {
        if (other !== item) other.classList.remove("active");
      });
      item.classList.toggle("active");
    });
  });

  const counters = document.querySelectorAll(".count");
  counters.forEach((counter) => {
    const target = +counter.getAttribute("data-target");
    let count = 0;
    const update = () => {
      const step = target / 40;
      if (count < target) {
        count += step;
        counter.textContent = Math.floor(count);
        requestAnimationFrame(update);
      } else {
        counter.textContent = target;
      }
    };
    update();
  });

  const popup = document.querySelector(".apply-popup");
  const openPopup = document.querySelector(".open-popup");
  const closePopup = document.querySelector(".close-popup");
  if (popup && openPopup && closePopup) {
    openPopup.addEventListener("click", () => popup.classList.add("active"));
    closePopup.addEventListener("click", () => popup.classList.remove("active"));
    popup.addEventListener("click", (e) => {
      if (e.target === popup) popup.classList.remove("active");
    });
  }

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;
      contactForm.querySelectorAll("input, textarea").forEach((field) => {
        const error = field.parentElement.querySelector(".error-msg");
        if (!field.value.trim()) {
          valid = false;
          if (error) error.style.display = "block";
        } else if (error) error.style.display = "none";
      });
      if (valid) {
        alert("Message sent!");
        contactForm.reset();
      }
    });
  }
});

const menuBtn = document.querySelector('.menu-btn');
const sidebar = document.querySelector('#sidebar');

if (menuBtn) {
    menuBtn.addEventListener('click', () => {
        sidebar.classList.toggle('open');
    });

    document.addEventListener('click', (e) => {
        if (sidebar.classList.contains('open') && 
            !sidebar.contains(e.target) && 
            !menuBtn.contains(e.target)) {
            sidebar.classList.remove('open');
        }
    });
}





document.addEventListener("DOMContentLoaded", () => {
    const preloader = document.getElementById("preloader");
    const video = document.getElementById("preloaderVideo");

    video.onended = () => {
        preloader.style.opacity = "0";
        setTimeout(() => {
            preloader.style.display = "none";
        }, 500);
    };
});
