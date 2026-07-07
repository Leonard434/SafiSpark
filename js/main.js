document.addEventListener("DOMContentLoaded", () => {
  // --- Sticky Header Behavior ---
  const header = document.querySelector("header");
  const handleScroll = () => {
    if (window.scrollY > 20) {
      header.classList.remove("border-transparent");
      header.classList.add("border-ice-dark", "shadow-md");
    } else {
      header.classList.add("border-transparent");
      header.classList.remove("border-ice-dark", "shadow-md");
    }
  };
  window.addEventListener("scroll", handleScroll);
  handleScroll(); // Run on initial load to set state if refreshed

  // --- Mobile Hamburger Menu Behavior ---
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenuDrawer = document.getElementById("mobile-menu-drawer");
  const mobileMenuCloseBtn = document.getElementById("mobile-menu-close-btn");
  const mobileMenuOverlay = document.getElementById("mobile-menu-overlay");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

  const openMobileMenu = () => {
    // Show overlay
    mobileMenuOverlay.classList.remove("hidden");
    // Force reflow
    mobileMenuOverlay.offsetHeight;
    mobileMenuOverlay.classList.remove("opacity-0");
    mobileMenuOverlay.classList.add("opacity-100");

    // Open drawer
    mobileMenuDrawer.classList.remove("translate-x-full");
    mobileMenuDrawer.classList.remove("closed");
    mobileMenuDrawer.classList.add("open");

    // Stop scroll on body
    document.body.style.overflow = "hidden";
  };

  const closeMobileMenu = () => {
    // Fade out overlay
    mobileMenuOverlay.classList.remove("opacity-100");
    mobileMenuOverlay.classList.add("opacity-0");

    // Close drawer
    mobileMenuDrawer.classList.remove("open");
    mobileMenuDrawer.classList.add("closed");
    mobileMenuDrawer.classList.add("translate-x-full");

    // Reset scroll on body
    document.body.style.overflow = "";

    // Hide overlay after animation completes
    setTimeout(() => {
      if (mobileMenuDrawer.classList.contains("translate-x-full")) {
        mobileMenuOverlay.classList.add("hidden");
      }
    }, 300);
  };

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", openMobileMenu);
  }

  if (mobileMenuCloseBtn) {
    mobileMenuCloseBtn.addEventListener("click", closeMobileMenu);
  }

  if (mobileMenuOverlay) {
    mobileMenuOverlay.addEventListener("click", closeMobileMenu);
  }

  mobileNavLinks.forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  // --- Light / Dark / System Theme Toggler Behavior ---
  const themeToggleDesktop = document.getElementById("theme-toggle-desktop");
  const themeToggleMobile = document.getElementById("theme-toggle-mobile");

  const applyTheme = (theme) => {
    const root = document.documentElement;
    if (theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  };

  const updateThemeUI = (theme) => {
    const icons = document.querySelectorAll(".theme-icon");
    let svgContent = '';
    let buttonTitle = '';
    
    if (theme === 'light') {
      svgContent = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>';
      buttonTitle = 'Theme: Light (Click to change)';
    } else if (theme === 'dark') {
      svgContent = '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>';
      buttonTitle = 'Theme: Dark (Click to change)';
    } else {
      svgContent = '<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>';
      buttonTitle = 'Theme: System (Click to change)';
    }

    icons.forEach(icon => {
      icon.innerHTML = svgContent;
      // Set color matching based on active selection
      if (theme === 'light') {
        icon.className.baseVal = "theme-icon h-5 w-5 text-amber-500 fill-amber-100";
      } else if (theme === 'dark') {
        icon.className.baseVal = "theme-icon h-5 w-5 text-teal-400 fill-teal-950";
      } else {
        icon.className.baseVal = "theme-icon h-5 w-5 text-slate-400";
      }
    });

    if (themeToggleDesktop) themeToggleDesktop.title = buttonTitle;
    if (themeToggleMobile) themeToggleMobile.title = buttonTitle;
  };

  const cycleTheme = () => {
    const currentTheme = localStorage.getItem('theme') || 'system';
    let nextTheme = 'light';
    if (currentTheme === 'light') {
      nextTheme = 'dark';
    } else if (currentTheme === 'dark') {
      nextTheme = 'system';
    } else {
      nextTheme = 'light';
    }
    localStorage.setItem('theme', nextTheme);
    applyTheme(nextTheme);
    updateThemeUI(nextTheme);
  };

  // Initialize UI theme icons
  const initialTheme = localStorage.getItem('theme') || 'system';
  updateThemeUI(initialTheme);

  // Bind clicks
  if (themeToggleDesktop) {
    themeToggleDesktop.addEventListener("click", cycleTheme);
  }
  if (themeToggleMobile) {
    themeToggleMobile.addEventListener("click", cycleTheme);
  }

  // Listen for system theme changes if set to system theme
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    const currentTheme = localStorage.getItem('theme') || 'system';
    if (currentTheme === 'system') {
      applyTheme('system');
    }
  });
});
