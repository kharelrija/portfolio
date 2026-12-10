"use strict";

// All project content lives here, so Layout A and Layout B never drift apart.
// renderCard() is the reusable "component"; the selected filter is the "state".

const PROJECTS = [
  {
    id: "tshirt",
    type: "Individual",
    title: "EVERTHREAD",
    summary: "An honest T-shirt store, built and tested two ways.",
    tags: ["JavaScript", "A/B test", "Research"],
    page: "tshirt.html",
    thumb: "thumb-everthread.jpg",
    thumbAlt: "EVERTHREAD checkout page with a white T-shirt",
    links: [
      {
        label: "Live site",
        href: "https://kharelrija.github.io/IS117-Research/",
      },
      { label: "Code", href: "https://github.com/kharelrija/IS117-Research" },
    ],
  },
  {
    id: "group",
    type: "Group",
    title: "Midori Matcha Guide",
    summary:
      "Compare ceremonial matcha you can buy online by price, origin, and value.",
    tags: ["JavaScript", "Research", "Group (solo)"],
    page: "group.html",
    thumb: "thumb-matcha.jpg",
    thumbAlt: "Midori Matcha Guide page with matcha cards and prices",
    links: [
      {
        label: "Live site",
        href: "https://kharelrija.github.io/group-business/guide.html",
      },
      { label: "Code", href: "https://github.com/kharelrija/group-business" },
    ],
  },
  {
    id: "portfolio",
    type: "Individual",
    title: "Portfolio",
    summary: "Two layouts, one source of content.",
    tags: ["HTML", "CSS", "Planning"],
    page: "portfolio.html",
    thumb: "thumb-portfolio.jpg",
    thumbAlt: "Portfolio home page",
    links: [
      { label: "Plan", href: "plan.html" },
      { label: "Code", href: "https://github.com/kharelrija/portfolio" },
    ],
  },
];

function renderCard(project) {
  const item = document.createElement("article");
  item.className = "work-item project-card";
  item.dataset.type = project.type;

  const thumb = document.createElement("a");
  thumb.className = "thumb";
  thumb.href = project.page;
  thumb.setAttribute("aria-label", `${project.title} case study`);
  const img = document.createElement("img");
  img.src = project.thumb;
  img.alt = project.thumbAlt;
  img.loading = "lazy";
  img.width = 1280;
  img.height = 720;
  const badge = document.createElement("span");
  badge.className = "thumb-badge";
  badge.textContent = project.type;
  thumb.append(img, badge);

  const body = document.createElement("div");
  body.className = "work-body";

  const type = document.createElement("p");
  type.className = "eyebrow";
  type.textContent = project.tags.join(" · ");

  const heading = document.createElement("h3");
  const titleLink = document.createElement("a");
  titleLink.href = project.page;
  titleLink.textContent = project.title;
  heading.append(titleLink);

  const summary = document.createElement("p");
  summary.textContent = project.summary;

  const links = document.createElement("p");
  links.className = "work-links";
  const details = document.createElement("a");
  details.href = project.page;
  details.textContent = "Case study";
  links.append(details);
  project.links.forEach((link) => {
    const anchor = document.createElement("a");
    anchor.href = link.href;
    anchor.textContent = link.label;
    links.append(anchor);
  });

  body.append(type, heading, summary, links);
  item.append(thumb, body);
  return item;
}

function setupProjects() {
  const grid = document.querySelector("#project-grid");
  if (!grid) return;
  PROJECTS.forEach((project) => grid.append(renderCard(project)));

  const buttons = document.querySelectorAll("[data-filter]");
  const status = document.querySelector("#filter-status");
  let selected = "All";

  const apply = () => {
    let shown = 0;
    grid.querySelectorAll(".project-card").forEach((card) => {
      const visible = selected === "All" || card.dataset.type === selected;
      card.hidden = !visible;
      if (visible) shown += 1;
    });
    buttons.forEach((button) => {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.filter === selected),
      );
    });
    if (status) {
      status.textContent = `Showing ${shown} ${selected === "All" ? "" : selected.toLowerCase() + " "}project${shown === 1 ? "" : "s"}.`;
    }
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      selected = button.dataset.filter;
      apply();
    });
  });
  apply();
}

setupProjects();
