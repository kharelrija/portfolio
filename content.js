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
    title: "Group Project",
    summary: "In progress.",
    tags: ["Team project"],
    page: "group.html",
    links: [],
  },
  {
    id: "portfolio",
    type: "Individual",
    title: "Portfolio",
    summary: "Two layouts, one source of content.",
    tags: ["HTML", "CSS", "Planning"],
    page: "portfolio.html",
    links: [
      { label: "Plan", href: "plan.html" },
      { label: "Code", href: "https://github.com/kharelrija/portfolio" },
    ],
  },
];

function renderCard(project) {
  const card = document.createElement("article");
  card.className = "card project-card";
  card.dataset.type = project.type;

  const type = document.createElement("p");
  type.className = "eyebrow";
  type.textContent = project.type;

  const heading = document.createElement("h3");
  const titleLink = document.createElement("a");
  titleLink.href = project.page;
  titleLink.textContent = project.title;
  heading.append(titleLink);

  const summary = document.createElement("p");
  summary.textContent = project.summary;

  const tags = document.createElement("ul");
  tags.className = "tags";
  tags.setAttribute("aria-label", "Tools used");
  project.tags.forEach((tag) => {
    const item = document.createElement("li");
    item.textContent = tag;
    tags.append(item);
  });

  const links = document.createElement("p");
  links.className = "card-links";
  const details = document.createElement("a");
  details.href = project.page;
  details.textContent = "Case study →";
  links.append(details);
  project.links.forEach((link) => {
    const anchor = document.createElement("a");
    anchor.href = link.href;
    anchor.textContent = link.label;
    links.append(anchor);
  });

  card.append(type, heading, summary, tags, links);
  return card;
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
