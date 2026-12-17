document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".deck-slide, .hero-slide");
  const navLinks = document.querySelectorAll(".nav-link");

  const projectsSection = document.getElementById("projects");
  const projectItems = document.querySelectorAll(".project-slide-item");
  const dots = document.querySelectorAll(".slide-dots .dot");
  const prevBtn = document.getElementById("prev-project");
  const nextBtn = document.getElementById("next-project");
  const counterEl = document.getElementById("slide-counter");

  let currentSlideIndex = 0;

  const cyborgBeam = projectsSection ? projectsSection.querySelector(".cyborg-diagonal-blast") : null;
  const projectBubble = projectsSection ? projectsSection.querySelector(".red-project-bubble") : null;

  function triggerCyborgBlast() {
    if (cyborgBeam) {
      cyborgBeam.getAnimations().forEach((anim) => anim.cancel());
      cyborgBeam.animate(
        [
          { width: "0px", opacity: 1 },
          { width: "clamp(120px, 14.5vw, 205px)", opacity: 1, offset: 0.7 },
          { width: "clamp(120px, 14.5vw, 205px)", opacity: 0 }
        ],
        {
          duration: 680,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          fill: "forwards"
        }
      );
    }

    if (projectBubble) {
      projectBubble.getAnimations().forEach((anim) => anim.cancel());
      projectBubble.animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(0.96)", offset: 0.3 },
          { transform: "scale(1.025)", offset: 0.65 },
          { transform: "scale(1)" }
        ],
        {
          duration: 520,
          easing: "ease"
        }
      );
    }
  }

  function showProjectSlide(index, withBlast = true) {
    currentSlideIndex = (index + projectItems.length) % projectItems.length;

    projectItems.forEach((item, i) => {
      item.classList.toggle("is-current", i === currentSlideIndex);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentSlideIndex);
    });

    if (counterEl) {
      counterEl.textContent = `${currentSlideIndex + 1} / ${projectItems.length}`;
    }

    if (withBlast) {
      triggerCyborgBlast();
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => showProjectSlide(currentSlideIndex - 1, true));
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => showProjectSlide(currentSlideIndex + 1, true));
  }

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const targetIndex = Number(dot.dataset.go);
      showProjectSlide(targetIndex, true);
    });
  });

  const slideObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-active");

          const sectionGroup = entry.target.dataset.section || entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.dataset.target === sectionGroup);
          });
        } else {
          entry.target.classList.remove("is-active");
          entry.target.classList.remove("project-switch-blast");
        }
      });
    },
    { threshold: 0.3 }
  );

  slides.forEach((slide) => slideObserver.observe(slide));

  const copyBtn = document.querySelector(".copy-email-btn");
  const emailLabel = document.getElementById("email-label");

  if (copyBtn && emailLabel) {
    copyBtn.addEventListener("click", () => {
      const email = copyBtn.dataset.email;
      navigator.clipboard.writeText(email).then(() => {
        emailLabel.textContent = "Copied!";
        setTimeout(() => {
          emailLabel.textContent = "Copy Email";
        }, 2000);
      });
    });
  }
});