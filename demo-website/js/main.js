/* ==========================================================================
   CLAP Foundation Demo Website — Interactive Behavior
   ========================================================================== */

const STATE_DATA = {
  odisha: {
    name: "Odisha",
    regionTag: "Eastern Heartland • Primary Hub",
    focusTags: ["FPO / FPC Promotion", "Tribal Livelihoods", "NTFP & Agri Value Chains"],
    headline: "Strengthening Tribal & Smallholder Farmer Collectives Across Odisha",
    summary:
      "Partnering with marginal farming households and women Self-Help Groups across key rural districts to build Farmer Producer Companies (FPCs), improve crop resilience, and establish direct market access.",
    bullets: [
      "Formation & institutional capacity building of Farmer Producer Organizations (FPOs)",
      "Value chain development for pulses, millets, oilseeds, and forest produce",
      "Women-led micro-enterprises & financial literacy convergence"
    ],
    clusters: "14 Blocks (Demo)",
    collectives: "18+ FPOs/SHGs"
  },
  westbengal: {
    name: "West Bengal",
    regionTag: "Eastern Delta & Plains",
    focusTags: ["Horticulture & Fisheries", "Agri-Input Clinics", "Women Enterprises"],
    headline: "Climate-Resilient Farming & Alternate Market Linkages in West Bengal",
    summary:
      "Supporting smallholder growers and aquaculture/horticulture clusters with scientific package-of-practices advisory, local aggregation hubs, and better price realization.",
    bullets: [
      "Integrated farming models combining vegetables, fisheries & backyard poultry",
      "Collective input procurement minimizing per-acre farming costs",
      "Post-harvest grading, sorting & buyer linkage networks"
    ],
    clusters: "9 Blocks (Demo)",
    collectives: "12+ Collectives"
  },
  uttarpradesh: {
    name: "Uttar Pradesh",
    regionTag: "Indo-Gangetic Belt",
    focusTags: ["Agri-Extension", "Youth Skills", "Dairy & Crop Advisory"],
    headline: "Boosting Farm Productivity & Youth Micro-Enterprises in Uttar Pradesh",
    summary:
      "Equipping small farmers and rural youth with practical crop advisory services, quality seed linkages, and off-farm livelihood alternatives that stabilize household incomes year-round.",
    bullets: [
      "Good Agricultural Practices (GAP) & soil-health field demonstrations",
      "Rural youth entrepreneurship & local agri-service center training",
      "Dairy & allied livelihood support for landless households"
    ],
    clusters: "11 Blocks (Demo)",
    collectives: "15+ Producer Groups"
  },
  tripura: {
    name: "Tripura",
    regionTag: "North-East Cluster",
    focusTags: ["Bamboo & Spice Value Chains", "Women Artisans", "Eco-Livelihoods"],
    headline: "Promoting Sustainable Bamboo, Spice & Forest Livelihoods in Tripura",
    summary:
      "Working closely with indigenous communities and rural artisans in Tripura to turn traditional craft, spice cultivation, and agro-forestry skills into scalable collective enterprises.",
    bullets: [
      "Community-owned processing & aggregation for ginger, turmeric & pineapple",
      "Skill upgradation & market linkage for bamboo-based rural artisans",
      "Convergence with state rural livelihood missions & CSR partners"
    ],
    clusters: "6 Blocks (Demo)",
    collectives: "9+ Clusters"
  },
  nagaland: {
    name: "Nagaland",
    regionTag: "North-East Hills",
    focusTags: ["Organic Hill Farming", "Biodiversity", "Community Resilience"],
    headline: "Advancing Organic Hill Value Chains & Youth Livelihoods in Nagaland",
    summary:
      "Empowering hill farming communities in Nagaland through organic spice/horticulture promotion, traditional ecological conservation, and community-led enterprise incubation.",
    bullets: [
      "Organic certification readiness & niche branding for hill produce",
      "Climate-resilient terrace agriculture & water conservation practices",
      "Women-led collective marketing & institutional capacity support"
    ],
    clusters: "5 Blocks (Demo)",
    collectives: "7+ Clusters"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. Sticky Header Scroll Shadow
  const header = document.querySelector(".site-header");
  if (header) {
    window.addEventListener("scroll", () => {
      header.classList.toggle("scrolled", window.scrollY > 12);
    });
  }

  // 2. Mobile Navigation Drawer
  const hamburger = document.getElementById("hamburgerBtn");
  const navMenu = document.getElementById("navMenu");
  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      navMenu.classList.toggle("open");
      const expanded = navMenu.classList.contains("open");
      hamburger.setAttribute("aria-expanded", String(expanded));
    });
  }

  // 3. Scroll Reveal Animations
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => obs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  // 4. Interactive 5-State Explorer (Home & States page)
  const stateButtons = document.querySelectorAll(".state-tab-btn");
  const panel = document.getElementById("stateDetailPanel");
  if (stateButtons.length && panel) {
    const renderState = (key) => {
      const s = STATE_DATA[key];
      if (!s) return;
      stateButtons.forEach((b) => b.classList.toggle("active", b.dataset.state === key));
      const tagsHtml = s.focusTags
        .map((t, i) => `<span class="tag-pill ${i === 1 ? "orange" : ""}">${t}</span>`)
        .join("");
      const bulletsHtml = s.bullets.map((b) => `<li>${b}</li>`).join("");
      panel.innerHTML = `
        <div>
          <div class="state-badge-row">
            <span class="tag-pill">${s.regionTag}</span>
            ${tagsHtml}
          </div>
          <h3>${s.name}: ${s.headline}</h3>
          <p style="color: var(--muted); font-size: 0.96rem;">${s.summary}</p>
          <ul class="state-bullets">${bulletsHtml}</ul>
          <a href="contact.html" class="btn btn-primary" style="padding: 10px 20px; font-size: 0.88rem;">
            Partner in ${s.name} &rarr;
          </a>
        </div>
        <div class="state-visual-box">
          <div style="font-weight: 800; color: var(--navy); font-size: 0.92rem; margin-bottom: 6px;">
            ${s.name} Field Snapshot
          </div>
          <p style="font-size: 0.82rem; color: var(--muted); margin-bottom: 12px;">
            Active grassroots livelihood interventions &amp; partner convergence.
          </p>
          <svg viewBox="0 0 240 120" width="100%" style="background:#FFFFFF; border-radius:10px; border:1px solid #E2E8F0; padding:6px;">
            <rect x="10" y="16" width="220" height="88" rx="8" fill="#F8FAFC"/>
            <path d="M22 86 Q 75 34, 130 62 T 218 32" fill="none" stroke="#699F20" stroke-width="3.5" stroke-linecap="round"/>
            <circle cx="75" cy="54" r="6" fill="#EC7B22"/>
            <circle cx="130" cy="62" r="6" fill="#0B356D"/>
            <circle cx="185" cy="43" r="6" fill="#699F20"/>
            <text x="20" y="28" font-family="Segoe UI" font-size="9.5" font-weight="800" fill="#0B356D">${s.name.toUpperCase()} OUTREACH</text>
            <text x="20" y="96" font-family="Segoe UI" font-size="8" fill="#52617A">Community Clusters &bull; Market Linkages</text>
          </svg>
          <div class="state-stat-mini">
            <div class="ssm-box"><strong>${s.clusters}</strong><span>Operational Reach</span></div>
            <div class="ssm-box"><strong>${s.collectives}</strong><span>Active Collectives</span></div>
          </div>
        </div>
      `;
    };

    stateButtons.forEach((btn) => {
      btn.addEventListener("click", () => renderState(btn.dataset.state));
    });
    renderState("odisha");
  }

  // 5. Category Filtering (Programs, Governance Reports, Media Gallery)
  const filterBtns = document.querySelectorAll("[data-filter-group]");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const group = btn.dataset.filterGroup;
      const val = btn.dataset.filterValue;
      document
        .querySelectorAll(`[data-filter-group="${group}"]`)
        .forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll(`[data-item-group="${group}"]`).forEach((item) => {
        const cats = (item.dataset.category || "").split(" ");
        item.style.display = val === "all" || cats.includes(val) ? "" : "none";
      });
    });
  });

  // 6. Demo Modal Viewer (Reports Preview & Gallery Lightbox)
  const modal = document.getElementById("demoModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");

  const openModal = (title, html) => {
    if (!modal) return;
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modal.classList.add("open");
  };

  if (modalClose) {
    modalClose.addEventListener("click", () => modal.classList.remove("open"));
  }
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("open");
    });
  }

  document.querySelectorAll("[data-report-title]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const title = btn.dataset.reportTitle;
      const year = btn.dataset.reportYear || "2025–26";
      openModal(
        title,
        `
        <p style="color:var(--muted); margin-bottom:14px;">
          <strong>Demo Preview (${year}):</strong> In the live WordPress + Hostinger build, clicking this button downloads or opens CLAP Foundation's official PDF document uploaded from your Admin Dashboard.
        </p>
        <div style="background:var(--ivory); border:1px solid var(--border); border-radius:10px; padding:16px; margin-bottom:16px;">
          <div style="font-weight:800; color:var(--navy); margin-bottom:6px;">Included Document Highlights</div>
          <ul class="state-bullets" style="margin:8px 0;">
            <li>State-wise program outcomes across Odisha, West Bengal, UP, Tripura &amp; Nagaland</li>
            <li>Statement of accounts, utilization &amp; statutory compliance disclosures</li>
            <li>Partner acknowledgments &amp; community beneficiary case studies</li>
          </ul>
        </div>
        <button class="btn btn-primary" onclick="document.getElementById('demoModal').classList.remove('open')">Close Preview</button>
        `
      );
    });
  });

  document.querySelectorAll("[data-gallery-title]").forEach((card) => {
    card.addEventListener("click", () => {
      const title = card.dataset.galleryTitle;
      const caption = card.dataset.galleryCaption || "";
      const state = card.dataset.galleryState || "";
      openModal(
        title,
        `
        <div style="background:linear-gradient(135deg, #EEF4FB 0%, #F1F8E8 100%); border-radius:12px; padding:32px; text-align:center; margin-bottom:14px; border:1px solid var(--border);">
          <div style="font-size:0.8rem; font-weight:800; color:var(--orange); text-transform:uppercase; margin-bottom:6px;">${state}</div>
          <div style="font-family:var(--font-serif); font-size:1.35rem; color:var(--navy); font-weight:700;">${title}</div>
          <p style="font-size:0.88rem; color:var(--muted); margin-top:8px;">(High-resolution field photography from CLAP Foundation will display here in full lightbox view.)</p>
        </div>
        <p style="color:var(--text); font-size:0.95rem;">${caption}</p>
        `
      );
    });
  });

  // 7. Interactive Form Handling (Demo Mode)
  document.querySelectorAll(".demo-form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const status = form.querySelector(".form-status");
      if (status) {
        status.style.display = "block";
        status.innerHTML =
          "<strong>Thank you!</strong> Your message has been captured in this interactive demo. On the live Hostinger + WordPress site, this goes straight to CLAP Foundation's official email &amp; Admin inbox.";
      }
      form.reset();
    });
  });
});
