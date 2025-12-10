const membershipPlans = [
  {
    id: "basic",
    name: "Basic",
    tagline: "Confidence-building gym access + group classes",
    monthly: 59,
    annual: 49,
    badge: "New here",
    highlight: false,
    benefits: [
      "Unlimited studio floor access",
      "4 signature classes / month",
      "InBody composition scan every quarter",
      "Locker + towel service"
    ]
  },
  {
    id: "standard",
    name: "Standard",
    tagline: "Coaching support with recovery and accountability",
    monthly: 79,
    annual: 69,
    badge: "Most popular",
    highlight: true,
    benefits: [
      "Unlimited classes + open gym",
      "Monthly strategy session with a coach",
      "Complimentary recovery lounge access",
      "Priority booking for clinics",
      "Guest pass twice per quarter"
    ]
  },
  {
    id: "premium",
    name: "Premium",
    tagline: "All-access hybrid training with concierge coaching",
    monthly: 109,
    annual: 95,
    badge: "All access",
    highlight: false,
    benefits: [
      "Unlimited private studio reservations",
      "Weekly 1:1 performance check-ins",
      "Unlimited recovery lounge + sauna",
      "Nutrition lab access",
      "Concierge event invites & merch drops"
    ]
  }
];

const addOns = [
  {
    id: "personalTraining",
    label: "Personal training",
    description: "Weekly 1:1 sessions with a master coach",
    monthly: 120
  },
  {
    id: "nutrition",
    label: "Nutrition coaching",
    description: "Custom macro plan + bi-weekly check-ins",
    monthly: 45
  }
];

const blogPosts = [
  {
    title: "8 strength cues to fix your compound lifts",
    category: "Training",
    date: "Oct 04, 2024",
    readTime: 6,
    excerpt: "Coach Alina breaks down the cues we use inside PulseFit to keep hinges safe, squats powerful, and presses locked in.",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Coach overseeing an athlete during a deadlift",
    tags: ["Strength", "Form", "Coaching"],
    url: "https://example.com/articles/strength-cues"
  },
  {
    title: "The recovery stack we give every new member",
    category: "Recovery",
    date: "Sep 18, 2024",
    readTime: 5,
    excerpt: "Sleep, hydration, and mobility matter more than fancy gadgets. Here is the science-backed protocol our coaches swear by.",
    image: "https://images.unsplash.com/photo-1518458028785-8fbcd101ebb9?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Athlete recovering on a foam roller",
    tags: ["Recovery", "Mobility", "Lifestyle"],
    url: "https://example.com/articles/recovery-stack"
  },
  {
    title: "Macros made simple: fueling for lean performance",
    category: "Nutrition",
    date: "Aug 30, 2024",
    readTime: 7,
    excerpt: "Dialing in your plate doesn't need to be overwhelming. Use this three-part framework to align meals with your training blocks.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Healthy meal prep bowls on a counter",
    tags: ["Fuel", "Habits", "Macro tracking"],
    url: "https://example.com/articles/macros-made-simple"
  },
  {
    title: "Mindset tactics for staying consistent all year",
    category: "Mindset",
    date: "Aug 12, 2024",
    readTime: 4,
    excerpt: "Discipline beats motivation. Try these micro-habits to keep training fun even when life gets frantic.",
    image: "https://images.unsplash.com/photo-1546484959-f9a94d1c2ab1?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Person tying shoes before a run",
    tags: ["Mindset", "Habits", "Motivation"],
    url: "https://example.com/articles/mindset-tactics"
  },
  {
    title: "Coach Q&A: How to structure hybrid weeks",
    category: "Training",
    date: "Jul 26, 2024",
    readTime: 8,
    excerpt: "Whether you mix strength with endurance or Pilates with lifting, here's how to plan the week so you recover and still progress.",
    image: "https://images.unsplash.com/photo-1517837016564-bfc130c978af?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Athlete performing battle rope exercises",
    tags: ["Hybrid", "Programming", "Q&A"],
    url: "https://example.com/articles/hybrid-weeks"
  },
  {
    title: "What our coaches look for in movement assessments",
    category: "Coaching",
    date: "Jul 08, 2024",
    readTime: 5,
    excerpt: "Before we load you up, we screen how you squat, hinge, push, pull, and rotate. Here is what those data points tell us.",
    image: "https://images.unsplash.com/photo-1517504734587-289c9553f5ca?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Trainer reviewing mobility test results",
    tags: ["Assessments", "Mobility", "Coaching"],
    url: "https://example.com/articles/movement-assessments"
  }
];

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD"
});

const POSTS_PER_BATCH = 3;

document.addEventListener("DOMContentLoaded", () => {
  const currentPage = document.body.dataset.page;

  if (currentPage === "membership") {
    renderPlanCards();
    setupCalculator();
  }

  if (currentPage === "blog") {
    setupBlogPage();
  }
});

function renderPlanCards() {
  const cardsContainer = document.getElementById("planCards");
  if (!cardsContainer) return;

  cardsContainer.innerHTML = "";
  const fragment = document.createDocumentFragment();

  membershipPlans.forEach((plan) => {
    const card = document.createElement("article");
    card.className = "plan-card";
    card.setAttribute("role", "listitem");
    if (plan.highlight) {
      card.classList.add("highlight");
    }

    if (plan.badge) {
      const badge = document.createElement("span");
      badge.className = "plan-badge";
      badge.textContent = plan.badge;
      card.appendChild(badge);
    }

    const titleWrap = document.createElement("div");
    titleWrap.innerHTML = `<p class="plan-name">${plan.name}</p><p class="plan-tagline">${plan.tagline}</p>`;
    card.appendChild(titleWrap);

    const price = document.createElement("div");
    price.className = "price";
    price.innerHTML = `${currencyFormatter.format(plan.monthly)}<span>/mo monthly</span>`;
    card.appendChild(price);

    const annual = document.createElement("div");
    annual.className = "annual-pill";
    annual.textContent = `Annual: ${currencyFormatter.format(plan.annual)} per month (${currencyFormatter.format(plan.annual * 12)} billed yearly)`;
    card.appendChild(annual);

    const features = document.createElement("ul");
    features.className = "plan-features";
    plan.benefits.forEach((benefit) => {
      const item = document.createElement("li");
      item.textContent = benefit;
      features.appendChild(item);
    });
    card.appendChild(features);

    const cta = document.createElement("a");
    cta.className = "btn btn-secondary";
    cta.href = "#cta";
    cta.textContent = `Join ${plan.name}`;
    card.appendChild(cta);

    fragment.appendChild(card);
  });

  cardsContainer.appendChild(fragment);
}

function setupCalculator() {
  const calculatorForm = document.getElementById("membershipCalculator");
  if (!calculatorForm) return;

  const planSelect = calculatorForm.querySelector("#planSelect");
  const addonList = calculatorForm.querySelector("#addonList");
  const monthsRange = calculatorForm.querySelector("#monthsRange");
  const monthsDisplay = calculatorForm.querySelector("#monthsDisplay");
  const totalValue = calculatorForm.querySelector("#totalValue");
  const breakdown = calculatorForm.querySelector("#breakdownText");

  planSelect.innerHTML = "";
  membershipPlans.forEach((plan) => {
    const option = document.createElement("option");
    option.value = plan.id;
    option.textContent = `${plan.name} — ${currencyFormatter.format(plan.monthly)}/mo`;
    planSelect.appendChild(option);
  });
  const featuredPlan = membershipPlans.find((plan) => plan.highlight) || membershipPlans[0];
  planSelect.value = featuredPlan.id;

  addonList.innerHTML = "";
  addOns.forEach((addon) => {
    const label = document.createElement("label");
    label.className = "option-card";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.name = "addons";
    checkbox.value = addon.id;
    checkbox.dataset.price = addon.monthly;
    checkbox.dataset.label = addon.label;
    checkbox.id = addon.id;

    const info = document.createElement("div");
    info.className = "option-info";

    const title = document.createElement("span");
    title.className = "option-title";
    title.textContent = addon.label;

    const description = document.createElement("span");
    description.className = "option-description";
    description.textContent = addon.description;

    info.append(title, description);

    const price = document.createElement("span");
    price.className = "addon-price";
    price.textContent = `${currencyFormatter.format(addon.monthly)}/mo`;

    label.append(checkbox, info, price);
    addonList.appendChild(label);
  });

  const updateMonthsLabel = () => {
    const months = Number(monthsRange.value);
    const label = `${months} month${months === 1 ? "" : "s"}`;
    if (monthsDisplay) {
      monthsDisplay.textContent = label;
    }
    if (monthsRange) {
      monthsRange.setAttribute("aria-valuenow", String(months));
      monthsRange.setAttribute("aria-valuetext", label);
    }
  };

  const updateSummary = () => {
    const selectedPlan = membershipPlans.find((plan) => planSelect.value === plan.id) || membershipPlans[0];
    const billingRadio = calculatorForm.querySelector('input[name="billingFrequency"]:checked');
    const billing = billingRadio ? billingRadio.value : "monthly";
    const months = Number(monthsRange.value);

    const planRate = selectedPlan[billing];
    const selectedAddons = Array.from(calculatorForm.querySelectorAll('input[name="addons"]:checked'));
    const addOnMonthlyTotal = selectedAddons.reduce((sum, input) => sum + Number(input.dataset.price), 0);
    const addOnLabels = selectedAddons.map((input) => input.dataset.label);

    const estimatedTotal = (planRate + addOnMonthlyTotal) * months;
    totalValue.textContent = currencyFormatter.format(estimatedTotal);

    const addonsCopy = addOnLabels.length ? `${addOnLabels.join(" + ")}` : "no add-ons";
    breakdown.textContent = `${selectedPlan.name} plan (${billing} billing) with ${addonsCopy} · ${months} month${months === 1 ? "" : "s"}.`;
  };

  calculatorForm.addEventListener("input", () => {
    updateMonthsLabel();
    updateSummary();
  });

  updateMonthsLabel();
  updateSummary();
}

function setupBlogPage() {
  const cardsContainer = document.getElementById("blogCards");
  const filterContainer = document.getElementById("blogFilters");
  const loadMoreBtn = document.getElementById("loadMorePosts");
  const paginationNote = document.getElementById("paginationNote");
  if (!cardsContainer) return;

  const state = {
    category: "all",
    visibleCount: 0
  };

  const categories = ["all", ...new Set(blogPosts.map((post) => post.category))];

  const getFilteredPosts = () => {
    if (state.category === "all") return blogPosts;
    return blogPosts.filter((post) => post.category === state.category);
  };

  const updatePaginationNote = (total) => {
    if (!paginationNote) return;
    const visible = Math.min(state.visibleCount, total);
    const topic = state.category === "all" ? "all topics" : `${state.category} articles`;
    paginationNote.textContent = `Showing ${visible} of ${total} ${topic}.`;
  };

  const updateLoadMoreButton = (total) => {
    if (!loadMoreBtn) return;
    if (total === 0) {
      loadMoreBtn.disabled = true;
      loadMoreBtn.textContent = "No articles to show";
      return;
    }
    if (state.visibleCount >= total) {
      loadMoreBtn.disabled = true;
      loadMoreBtn.textContent = "All articles loaded";
    } else {
      loadMoreBtn.disabled = false;
      loadMoreBtn.textContent = "Load more articles";
    }
  };

  const renderFilters = () => {
    if (!filterContainer) return;
    filterContainer.innerHTML = "";
    categories.forEach((category) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = category === "all" ? "All topics" : category;
      const isActive = category === state.category;
      if (isActive) {
        button.classList.add("is-active");
      }
      button.setAttribute("aria-pressed", String(isActive));
      button.addEventListener("click", () => {
        if (state.category === category) return;
        state.category = category;
        state.visibleCount = 0;
        cardsContainer.innerHTML = "";
        renderFilters();
        renderNextBatch();
      });
      filterContainer.appendChild(button);
    });
  };

  const renderNextBatch = () => {
    const filtered = getFilteredPosts();
    if (state.visibleCount === 0 && filtered.length === 0) {
      cardsContainer.innerHTML = "";
      const emptyState = document.createElement("p");
      emptyState.className = "empty-state";
      emptyState.textContent = "No articles available for this topic yet.";
      cardsContainer.appendChild(emptyState);
      updateLoadMoreButton(0);
      updatePaginationNote(0);
      return;
    }

    const slice = filtered.slice(state.visibleCount, state.visibleCount + POSTS_PER_BATCH);
    const fragment = document.createDocumentFragment();
    slice.forEach((post) => fragment.appendChild(createBlogCard(post)));
    cardsContainer.appendChild(fragment);
    state.visibleCount += slice.length;
    updateLoadMoreButton(filtered.length);
    updatePaginationNote(filtered.length);
  };

  loadMoreBtn?.addEventListener("click", () => {
    renderNextBatch();
  });

  renderFilters();
  renderNextBatch();
}

function createBlogCard(post) {
  const article = document.createElement("article");
  article.className = "blog-card";
  article.setAttribute("role", "listitem");

  const img = document.createElement("img");
  img.src = post.image;
  img.alt = post.imageAlt;
  img.loading = "lazy";
  img.decoding = "async";
  article.appendChild(img);

  const content = document.createElement("div");
  content.className = "blog-card-content";

  const meta = document.createElement("div");
  meta.className = "card-meta";
  const category = document.createElement("span");
  category.textContent = post.category;
  const date = document.createElement("span");
  date.textContent = `${post.date} · ${post.readTime} min read`;
  meta.append(category, date);

  const title = document.createElement("h3");
  title.textContent = post.title;

  const excerpt = document.createElement("p");
  excerpt.textContent = post.excerpt;

  const tags = document.createElement("div");
  tags.className = "tag-list";
  post.tags.forEach((tag) => {
    const chip = document.createElement("span");
    chip.className = "tag-chip";
    chip.textContent = tag;
    tags.appendChild(chip);
  });

  const readMore = document.createElement("a");
  readMore.className = "read-more";
  readMore.href = post.url;
  readMore.target = "_blank";
  readMore.rel = "noopener noreferrer";
  readMore.innerHTML = 'Read more <span aria-hidden="true">→</span>';

  content.append(meta, title, excerpt, tags, readMore);
  article.appendChild(content);
  return article;
}
