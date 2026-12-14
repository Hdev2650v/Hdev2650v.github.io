/* ==========================================================================
   Project Data — Edit URLs here as you publish write-ups, repos, or demos
   ========================================================================== */

const PROJECTS = [
  {
    id: "phishing-investigation",
    number: "01",
    category: "soc",
    categoryLabel: "SOC & Incident Investigation",
    title: "Phishing Email Investigation & IOC Analysis",
    what:
      "A structured, end-to-end Tier-1 SOC investigation of a simulated suspicious email reported by an employee, focused on extracting Indicators of Compromise (IOCs) and reaching an evidence-backed verdict.",
    why:
      "I wanted to understand how a SOC analyst investigates a suspicious email reported by an employee and determines whether it is malicious using repeatable triage steps.",
    objective:
      "Analyse a simulated phishing email, identify Indicators of Compromise (IOCs), validate them against threat intelligence sources, and document the full investigation.",
    tools: [
      "Email Header Analysis",
      "VirusTotal",
      "CyberChef",
      "URL / Domain Analysis"
    ],
    actions: [
      "Analysed the raw email headers to inspect authentication results and routing paths.",
      "Checked the sender identity and sending infrastructure for spoofing or anomalies.",
      "Extracted embedded URLs and other Indicators of Compromise (IOCs).",
      "Decoded and analysed suspicious links safely using CyberChef and URL/domain checks.",
      "Checked extracted indicators against threat intelligence sources including VirusTotal.",
      "Documented all supporting evidence and reached a final verdict on whether the email was malicious."
    ],
    skills: [
      "Analysing suspicious emails and mail headers",
      "Identifying and extracting actionable IOCs",
      "Using threat intelligence during an active investigation",
      "Documenting security findings clearly for escalation or audit"
    ],
    outcome:
      "Created a structured phishing investigation report containing the collected evidence, technical analysis, extracted IOC list, and final verdict.",
    relevance:
      "Phishing triage is one of the highest-volume workflows in a Security Operations Centre. Accurately distinguishing malicious lures from benign mail—and documenting clean IOCs for blocking—directly reduces response time and organisational exposure.",
    evidence: [
      { label: "Write-up / Investigation Report", url: null, placeholder: "Placeholder: Add Investigation Report URL" },
      { label: "Analysis Screenshots", url: null, placeholder: "Placeholder: Add Screenshots Link" },
      { label: "Sample Email Headers", url: null, placeholder: "Placeholder: Add Sanitised Headers Link" },
      { label: "IOC List", url: null, placeholder: "Placeholder: Add IOC List Link" }
    ],
    screenshotNote:
      "[Image Placeholder: Add screenshots of header analysis, CyberChef decoding, or VirusTotal verdict here]"
  },
  {
    id: "ioc-enrichment-tool",
    number: "02",
    category: "automation",
    categoryLabel: "Security Automation",
    title: "Python IOC Enrichment Tool",
    what:
      "A proof-of-concept Python CLI utility that accepts an Indicator of Compromise (such as an IP address or domain) and retrieves structured threat intelligence for faster analyst triage.",
    why:
      "During security investigations, analysts frequently have to look up IP addresses, domains, or hashes across multiple sources manually. I wanted to automate part of that repetitive enrichment step.",
    objective:
      "Build a simple Python tool that takes an indicator such as an IP address or domain, queries a threat intelligence API, and returns useful context in an analyst-friendly format.",
    tools: [
      "Python",
      "Requests",
      "JSON",
      "VirusTotal API",
      "GitHub"
    ],
    actions: [
      "Created a Python script that accepts an IOC (IP address or domain) as user input.",
      "Connected the script to the VirusTotal threat intelligence API using the Requests library.",
      "Parsed the returned JSON payload and extracted the most relevant reputation fields.",
      "Formatted and displayed the results in a clean, analyst-friendly terminal output.",
      "Added basic error handling for invalid inputs and API response issues."
    ],
    skills: [
      "Python scripting for cybersecurity workflows",
      "Working with REST APIs and authentication headers",
      "Parsing and filtering JSON data",
      "Automating repetitive security triage tasks",
      "Writing clear technical documentation for a security tool"
    ],
    outcome:
      "Delivered a working proof-of-concept IOC enrichment tool that speeds up the initial investigation of suspicious indicators.",
    relevance:
      "Automated enrichment is a core building block of modern SOC and SOAR pipelines—cutting manual tab-switching during alert triage and helping analysts focus on real threats faster.",
    evidence: [
      { label: "GitHub Repository", url: null, placeholder: "Placeholder: Add GitHub Repo URL" },
      { label: "Technical Documentation", url: null, placeholder: "Placeholder: Add README / Docs Link" },
      { label: "Terminal Screenshots", url: null, placeholder: "Placeholder: Add Terminal Output Screenshots" },
      { label: "Example API Response", url: null, placeholder: "Placeholder: Add Sample JSON Output" },
      { label: "Short Demo", url: null, placeholder: "Placeholder: Add Demo Video / GIF Link" }
    ],
    screenshotNote:
      "[Image Placeholder: Add a terminal screenshot showing an IP/domain lookup and formatted enrichment output]"
  },
  {
    id: "ignou-notice-scraper",
    number: "03",
    category: "monitoring",
    categoryLabel: "Automation & Alerting",
    title: "IGNOU Notice Scraper & Discord Notification Bot",
    what:
      "An automated Python web scraper and Discord notification bot scheduled via GitHub Actions to monitor the IGNOU Regional Centre website daily and alert on new announcements without duplicates.",
    why:
      "Checking university Regional Centre websites manually for new practical schedules, assignment updates, and announcements is repetitive. I wanted to automate monitoring and receive real-time alerts.",
    objective:
      "Build an automated Python web scraper that monitors the IGNOU Regional Centre website for new notices and sends alerts to a Discord server via webhooks without duplicate notifications.",
    tools: [
      "Python 3.10",
      "Requests",
      "BeautifulSoup (beautifulsoup4)",
      "JSON",
      "Discord Webhooks",
      "GitHub Actions"
    ],
    actions: [
      "Built a web scraper using Requests and BeautifulSoup to fetch and parse notices from the Regional Centre website.",
      "Filtered out irrelevant navigation links and extracted absolute URLs for genuine announcements.",
      "Implemented JSON-based state tracking (seen_links.json) to prevent duplicate notifications.",
      "Integrated Discord Webhooks using environment variables (DISCORD_WEBHOOK) for secure, real-time alerting.",
      "Configured a GitHub Actions workflow to execute the scraper automatically on a daily schedule."
    ],
    skills: [
      "Web scraping and HTML parsing with BeautifulSoup",
      "Automating scheduled workflows with GitHub Actions",
      "Managing persistent state with JSON to deduplicate alerts",
      "Securing webhook credentials using environment variables"
    ],
    outcome:
      "Created a lightweight, automated notification bot running on a daily schedule that detects new website updates and delivers announcements directly to Discord.",
    relevance:
      "Demonstrates the exact engineering patterns used in security monitoring pipelines—scheduled polling, stateful change detection, alert deduplication, webhook alerting, and keeping secrets out of source code.",
    evidence: [
      {
        label: "GitHub Repository",
        url: "https://github.com/Hdev2650v/Web-Scrapper"
      },
      {
        label: "Source Code (main.py / Scrapper.py)",
        url: "https://github.com/Hdev2650v/Web-Scrapper"
      },
      {
        label: "GitHub Actions Workflow",
        url: "https://github.com/Hdev2650v/Web-Scrapper/tree/main/.github/workflows"
      },
      {
        label: "Discord Alert Screenshot / Demo",
        url: null,
        placeholder: "Placeholder: Add Discord Alert Screenshot"
      }
    ],
    screenshotNote:
      "[Image Placeholder: Add a screenshot of a live Discord webhook alert or GitHub Actions run log]"
  }
];

/* ==========================================================================
   DOM References & Initialization
   ========================================================================== */

const projectsGrid = document.getElementById("projectsGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const modalBody = document.getElementById("modalBody");
const modalClose = document.getElementById("modalClose");
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
const copyEmailBtn = document.getElementById("copyEmailBtn");
const copyFeedback = document.getElementById("copyFeedback");

let lastFocusedElement = null;

// Set current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

/* ==========================================================================
   Render Project Cards
   ========================================================================== */

function renderProjects(filter = "all") {
  const filtered =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  projectsGrid.innerHTML = filtered
    .map((project) => {
      const liveLinksCount = project.evidence.filter((e) => e.url).length;
      const evidenceSummary =
        liveLinksCount > 0
          ? `${liveLinksCount} live link${liveLinksCount > 1 ? "s" : ""} + ${project.evidence.length} artefacts`
          : `${project.evidence.length} evidence slots`;

      return `
        <article
          class="card project-card"
          data-project-id="${project.id}"
          tabindex="0"
          role="button"
          aria-label="Open full details for ${project.title}"
        >
          <div class="project-card-top">
            <span class="badge badge-cyan">${project.categoryLabel}</span>
            <span class="project-index">PRJ-${project.number}</span>
          </div>

          <h3>${project.title}</h3>
          <p class="project-summary">${project.objective}</p>

          <div class="project-outcome-snippet">
            <strong>Outcome:</strong> ${project.outcome}
          </div>

          <div class="tag-row">
            ${project.tools.map((tool) => `<span class="tag">${tool}</span>`).join("")}
          </div>

          <div class="project-card-footer">
            <span class="evidence-count">${evidenceSummary}</span>
            <span class="text-link">Inspect Dossier &rarr;</span>
          </div>
        </article>
      `;
    })
    .join("");

  // Attach click and keyboard listeners to each card
  projectsGrid.querySelectorAll(".project-card").forEach((card) => {
    const open = () => openProjectModal(card.dataset.projectId);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });
  });
}

/* ==========================================================================
   Project Dossier Modal
   ========================================================================== */

function openProjectModal(projectId) {
  const project = PROJECTS.find((item) => item.id === projectId);
  if (!project) return;

  lastFocusedElement = document.activeElement;
  modalCategory.textContent = `PRJ-${project.number} // ${project.categoryLabel}`;
  modalTitle.textContent = project.title;

  const evidenceMarkup = project.evidence
    .map((item) => {
      if (item.url) {
        return `
          <a
            href="${item.url}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary btn-sm"
          >
            ${item.label} &nearr;
          </a>
        `;
      }
      return `<span class="evidence-placeholder-btn">${item.label} &mdash; [${item.placeholder}]</span>`;
    })
    .join("");

  modalBody.innerHTML = `
    <div class="dossier-grid">
      <div class="dossier-block full">
        <h3>1. What Was the Project?</h3>
        <p>${project.what}</p>
      </div>

      <div class="dossier-block">
        <h3>2. Why I Built It</h3>
        <p>${project.why}</p>
      </div>

      <div class="dossier-block">
        <h3>3. Objective</h3>
        <p>${project.objective}</p>
      </div>

      <div class="dossier-block full">
        <h3>4. Tools &amp; Technologies Used</h3>
        <div class="tag-row">
          ${project.tools.map((t) => `<span class="tag">${t}</span>`).join("")}
        </div>
      </div>

      <div class="dossier-block full">
        <h3>5. What I Actually Did</h3>
        <ul class="dossier-list">
          ${project.actions.map((step) => `<li>${step}</li>`).join("")}
        </ul>
      </div>

      <div class="dossier-block">
        <h3>6. Skills Developed</h3>
        <ul class="dossier-list">
          ${project.skills.map((skill) => `<li>${skill}</li>`).join("")}
        </ul>
      </div>

      <div class="dossier-block">
        <h3>7. Outcome</h3>
        <p>${project.outcome}</p>
      </div>

      <div class="dossier-block full">
        <h3>8. Real-World Relevance</h3>
        <p>${project.relevance}</p>
      </div>

      <div class="dossier-block full">
        <h3>9. Evidence &amp; Artefacts</h3>
        <div class="evidence-grid">
          ${evidenceMarkup}
        </div>
        <div class="screenshot-placeholder">
          ${project.screenshotNote}
        </div>
      </div>
    </div>
  `;

  modal.hidden = false;
  document.body.classList.add("modal-open");
  modalClose.focus();
}

function closeProjectModal() {
  modal.hidden = true;
  document.body.classList.remove("modal-open");
  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

modalClose.addEventListener("click", closeProjectModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeProjectModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) {
    closeProjectModal();
  }
});

/* ==========================================================================
   Project Filter Controls
   ========================================================================== */

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    renderProjects(btn.dataset.filter);
  });
});

/* ==========================================================================
   Mobile Navigation Toggle
   ========================================================================== */

navToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

/* ==========================================================================
   Copy Email Button
   ========================================================================== */

copyEmailBtn.addEventListener("click", async () => {
  const email = "hdev2650@gmail.com";
  try {
    await navigator.clipboard.writeText(email);
    copyFeedback.textContent = "Email copied to clipboard.";
  } catch {
    copyFeedback.textContent = `Email: ${email}`;
  }
  setTimeout(() => {
    copyFeedback.textContent = "";
  }, 3000);
});

/* ==========================================================================
   Subtle Scroll Reveal
   ========================================================================== */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealElements.forEach((el) => observer.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add("visible"));
}

// Initial project render
renderProjects("all");
