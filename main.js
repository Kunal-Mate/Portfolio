document.addEventListener("DOMContentLoaded", function () {
  const lenis = new Lenis({
    duration: 1.2,
    smoothWheel: true,
    smoothTouch: true,
    wheelMultiplier: 0.8, // slow wheel speed
    lerp: 0.08,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);

  // GSAP
  gsap.registerPlugin(ScrollTrigger);
  lenis.on("scroll", ScrollTrigger.update);
  gsap.utils.toArray(".glass").forEach((section) => {
    gsap.from(section, {
      opacity: 0,
      y: 80,
      duration: 1.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: section,
        start: "top 85%",
      },
    });
  });
  const cursor = document.querySelector(".cursor-dot");
  const cursorText = document.querySelector(".cursor-text");

  if (cursor && cursorText) {
    window.addEventListener("mousemove", (e) => {
      gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.3 });
      gsap.to(cursorText, { x: e.clientX, y: e.clientY, duration: 0.45 });
    });
  }

  // Scale cursor on hover
  document.querySelectorAll(".image-wrapper").forEach((item) => {
    item.addEventListener("mouseenter", () => {
      gsap.to(cursor, {
        scale: 4,
        backgroundColor: "transparent",
        border: "1px solid #1a1a1a",
      });
      gsap.to(cursorText, { opacity: 1 });
    });
    item.addEventListener("mouseleave", () => {
      gsap.to(cursor, { scale: 1, backgroundColor: "#1a1a1a" });
      gsap.to(cursorText, { opacity: 0 });
    });
  });

  gsap.utils.toArray(".image-wrapper img").forEach((img) => {
    gsap.to(img, {
      yPercent: -20, // Moves the image up within the cropped div
      ease: "none",
      scrollTrigger: {
        trigger: img.parentElement,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  });

  // Cursor Follow Button
  const container = document.querySelector(".work-container");
  const cursorBtn = document.querySelector(".cursor-btn");
  let mouseX = 0;
  let mouseY = 0;

  let posX = 0;
  let posY = 0;

  if (container && cursorBtn) {
    container.addEventListener("mousemove", (e) => {
      const rect = container.getBoundingClientRect();

      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    });
  }

  function animateCursor() {
    posX += (mouseX - posX) * 0.08;
    posY += (mouseY - posY) * 0.08;

    cursorBtn.style.left = posX + "px";
    cursorBtn.style.top = posY + "px";

    requestAnimationFrame(animateCursor);
  }

  const arrows = document.querySelectorAll(
    ".swiper-button-next, .swiper-button-prev",
  );
  /* hide when hovering arrows */
  arrows.forEach((arrow) => {
    arrow.addEventListener("mouseenter", () => {
      cursorBtn.style.display = "none";
    });

    arrow.addEventListener("mouseleave", () => {
      cursorBtn.style.display = "block";
    });
  });

  animateCursor();

  window.addEventListener("load", () => {
    document.querySelectorAll(".bg-purple-500").forEach((bar) => {
      const width = bar.getAttribute("data-width");
      if (width) {
        bar.style.width = width;
      }
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      const target = document.querySelector(targetId);

      if (target) {
        lenis.scrollTo(target, {
          offset: -120, // adjust for fixed navbar height
          duration: 1.5,
        });
      }
    });
  });

  // fetch project

  const form = document.getElementById("contactForm");
  const popup = document.getElementById("thankYouPopup");

  /* ===============================
   1️⃣ Detect success from URL
=================================*/
  const urlParams = new URLSearchParams(window.location.search);

  if (urlParams.get("success") === "true") {
    showPopup();
    window.history.replaceState({}, document.title, window.location.pathname);
  }

  function showPopup() {
    popup.classList.remove("opacity-0", "pointer-events-none");

    setTimeout(() => {
      closePopup();
    }, 3000);
  }

  function closePopup() {
    popup.classList.add("opacity-0", "pointer-events-none");
  }

  // async function loadProjects() {
  //   try {
  //     const username = "Kunal-Mate";

  //     const res = await fetch(`https://api.github.com/users/${username}/repos`);
  //     const repos = await res.json();

  //     const wrapper = document.getElementById("projectsWrapper");

  //     if (!wrapper) return;

  //     repos.slice(0, 6).forEach((repo) => {
  //       const slide = document.createElement("div");
  //       slide.className = "swiper-slide work-slide";
  //       slide.setAttribute("data-link", repo.html_url);

  //       slide.innerHTML = `
  //       <div class="glass p-4 rounded-2xl h-full flex flex-col justify-between">
  //           <div>
  //               <h4 class="text-sm font-semibold mb-2">${repo.name}</h4>
  //               <p class="text-xs text-gray-400 mb-3">
  //                   ${repo.description || "No description available"}
  //               </p>
  //           </div>

  //           <div class="flex justify-between items-center text-xs text-gray-400">
  //               <span>⭐ ${repo.stargazers_count}</span>
  //               <span>${repo.language || ""}</span>
  //           </div>
  //       </div>
  //     `;

  //       wrapper.appendChild(slide);
  //     });

  //     swiper.update();
  //   } catch (error) {
  //     console.error("GitHub fetch error:", error);
  //   }
  // }

  async function loadProjects() {
    try {
      const res = await fetch("projects.json");
      const data = await res.json();

      const wrapper = document.getElementById("projectsWrapper");
      if (!wrapper) return;

      data.projects.forEach((project) => {
        const slide = document.createElement("div");
        slide.className = "swiper-slide work-slide";
        slide.setAttribute("data-project-id", project.id);

        slide.innerHTML = `
        <div class="relative overflow-hidden rounded-2xl">
          <img
            src="${project.banner}"
            class="slide-img w-full h-[320px] object-cover transition duration-500"
          />
          <div class="slide-overlay absolute inset-0 bg-black/55 flex flex-col items-center justify-center pointer-events-none px-4 text-center" style="z-index:20">
            <p class="text-white font-semibold text-sm tracking-wide">${project.title}</p>
            <p class="text-gray-300 text-xs mt-1">${project.summary}</p>
          </div>
        </div>
      `;

        wrapper.appendChild(slide);

        slide.addEventListener("click", () => {
          const id = slide.getAttribute("data-project-id");
          if (id) window.location.href = `project.html?id=${id}`;
        });
      });

      // ✅ Initialize Swiper AFTER slides are in the DOM
      const swiper = new Swiper(".myWorkSlider", {
        loop: true,
        spaceBetween: 20,
        speed: 1200,
        autoplay: {
          delay: 4000,
          disableOnInteraction: false,
        },
        pagination: {
          el: ".swiper-pagination",
          clickable: true,
        },
        navigation: {
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        },
      });

      // Pause on hover
      wrapper.querySelectorAll(".swiper-slide").forEach((slide) => {
        slide.addEventListener("mouseenter", () => swiper.autoplay.stop());
        slide.addEventListener("mouseleave", () => swiper.autoplay.start());
      });

      // ✅ Re-attach cursorBtn click now that swiper exists
      const cursorBtn = document.querySelector(".cursor-btn");
      if (cursorBtn) {
        cursorBtn.addEventListener("click", () => {
          const activeSlide = document.querySelector(".swiper-slide-active");
          const id = activeSlide?.getAttribute("data-project-id");
          if (id) window.location.href = `project.html?id=${id}`;
        });
      }
    } catch (error) {
      console.error("Project load error:", error);
    }
  }

  function openProject(id) {
    window.location.href = `projects.html?id=${id}`;
  }

  loadProjects();

  const toggleBtn = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  if (toggleBtn && mobileMenu) {
    toggleBtn.addEventListener("click", () => {
      const isOpen = !mobileMenu.classList.contains("hidden");

      if (isOpen) {
        // CLOSE
        toggleBtn.classList.remove("active");
        mobileMenu.classList.add("scale-y-0", "opacity-0");

        setTimeout(() => {
          mobileMenu.classList.add("hidden");
        }, 300);
      } else {
        // OPEN
        toggleBtn.classList.add("active");
        mobileMenu.classList.remove("hidden");

        setTimeout(() => {
          mobileMenu.classList.remove("scale-y-0", "opacity-0");
        }, 10);
      }
    });

    // Close when clicking link
    document.querySelectorAll("#mobileMenu a").forEach((link) => {
      link.addEventListener("click", () => {
        toggleBtn.classList.remove("active");
        mobileMenu.classList.add("scale-y-0", "opacity-0");

        setTimeout(() => {
          mobileMenu.classList.add("hidden");
        }, 300);
      });
    });
  }
});
