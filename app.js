(() => {
  // 1. Theme Toggle
  const root = document.documentElement;
  const themeBtn = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("uml-theme");
  if (savedTheme === "dark" || (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
    root.setAttribute("data-theme", "dark");
  }
  const updateThemeLabel = () => {
    const isDark = root.getAttribute("data-theme") === "dark";
    if (themeBtn) themeBtn.textContent = isDark ? "☀ Light" : "🌙 Dark";
  };
  updateThemeLabel();
  themeBtn?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("uml-theme", next);
    updateThemeLabel();
  });

  // 2. Mobile Sidebar
  const sidebar = document.getElementById("sidebar");
  const menuBtn = document.getElementById("menuToggle");
  menuBtn?.addEventListener("click", () => sidebar?.classList.toggle("open"));
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => sidebar?.classList.remove("open"));
  });

  // 3. Reading Progress & Active TOC
  const progressFill = document.getElementById("progressFill");
  const sections = Array.from(document.querySelectorAll(".module-section"));
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  const onScroll = () => {
    const doc = document.documentElement;
    const maxScroll = doc.scrollHeight - doc.clientHeight;
    const pct = maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0;
    if (progressFill) progressFill.style.width = `${pct.toFixed(1)}%`;

    let currentId = sections[0]?.id;
    for (const sec of sections) {
      if (sec.classList.contains("search-hidden")) continue;
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 140) currentId = sec.id;
    }
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // 4. Search Filter
  const searchInput = document.getElementById("searchInput");
  searchInput?.addEventListener("input", (e) => {
    const q = e.target.value.trim().toLowerCase();
    sections.forEach((sec) => {
      const text = sec.textContent.toLowerCase();
      sec.classList.toggle("search-hidden", q.length > 0 && !text.includes(q));
    });
    onScroll();
  });

  // 5. Generic Tabs
  document.querySelectorAll("[data-tab-group]").forEach((group) => {
    const buttons = group.querySelectorAll(".tab-btn");
    const panels = group.querySelectorAll(".tab-panel");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-tab");
        buttons.forEach((b) => b.classList.toggle("active", b === btn));
        panels.forEach((p) => p.classList.toggle("active", p.getAttribute("data-panel") === target));
      });
    });
  });

  // 6. Sequence Diagram Stepper (Slide 25: Alternative, optional interactions)
  const seqSteps = [
    {
      title: "Step 1: :GUI → :CourseSection",
      detail: "User triggers requestToRegister(aStudent). Activation bar begins on :CourseSection."
    },
    {
      title: "Step 2: :CourseSection → :Course",
      detail: "prereq := getPrerequisite() queries the Course object for prerequisite requirements."
    },
    {
      title: "Step 3: :CourseSection → aStudent: Student",
      detail: "hasPrerequisite := hasPassedCourse(prereq) checks if the student passed the prerequisite."
    },
    {
      title: "Step 4: opt [hasPrerequisite] → create :Registration",
      detail: "Inside the [opt] frame: only if hasPrerequisite is true, :CourseSection creates a :Registration instance."
    },
    {
      title: "Step 5: :Registration → aStudent & :CourseSection",
      detail: ":Registration calls addToSchedule() on aStudent and addToRegistrationList() on :CourseSection."
    },
    {
      title: "Step 6: Return to :GUI",
      detail: "Execution completes and control returns (dashed arrow) to :GUI."
    }
  ];
  let seqIdx = 0;
  const seqStatus = document.getElementById("seqStatus");
  const seqPrev = document.getElementById("seqPrev");
  const seqNext = document.getElementById("seqNext");
  const seqReset = document.getElementById("seqReset");

  const renderSeq = () => {
    const s = seqSteps[seqIdx];
    if (seqStatus) {
      seqStatus.innerHTML = `<strong>${s.title}</strong> (${seqIdx + 1}/${seqSteps.length})<br>${s.detail}`;
    }
    document.querySelectorAll("[data-seq-step]").forEach((el) => {
      const stepNum = Number(el.getAttribute("data-seq-step"));
      el.style.opacity = stepNum <= seqIdx + 1 ? "1" : "0.22";
      el.style.transition = "opacity 0.25s ease";
    });
  };
  seqPrev?.addEventListener("click", () => {
    seqIdx = Math.max(0, seqIdx - 1);
    renderSeq();
  });
  seqNext?.addEventListener("click", () => {
    seqIdx = Math.min(seqSteps.length - 1, seqIdx + 1);
    renderSeq();
  });
  seqReset?.addEventListener("click", () => {
    seqIdx = 0;
    renderSeq();
  });
  renderSeq();

  // 7. State Machine Simulators (Slides 40 & 44)
  // 7a. Tic-Tac-Toe
  let tttState = "XTurn";
  const tttStatus = document.getElementById("tttStatus");
  const updateTtt = () => {
    const isEnd = tttState === "XWin" || tttState === "OWin" || tttState === "Tie";
    if (tttStatus) {
      tttStatus.innerHTML = `Current State: <span class="badge ${isEnd ? "badge-green" : "badge-blue"}">${tttState}</span> ${
        isEnd ? "(End State reached — Reset to play again)" : ""
      }`;
    }
    document.querySelectorAll("[data-ttt-btn]").forEach((btn) => {
      const allowedFrom = btn.getAttribute("data-from");
      btn.disabled = isEnd || (allowedFrom && allowedFrom !== tttState);
    });
  };
  document.querySelectorAll("[data-ttt-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      tttState = btn.getAttribute("data-to");
      updateTtt();
    });
  });
  document.getElementById("tttReset")?.addEventListener("click", () => {
    tttState = "XTurn";
    updateTtt();
  });
  updateTtt();

  // 7b. Traffic Light (Slide 44b)
  const tlTransitions = {
    RedLight: { event: "after(30s)", next: "GreenLightNoTrigger" },
    GreenLightNoTrigger: { event: "vehicleWaitingToTurn", next: "GreenLightChangeTriggered" },
    GreenLightChangeTriggered: { event: "after(25s since exit from RedLight)", next: "YellowLight" },
    YellowLight: { event: "after(5s)", next: "RedLight" }
  };
  let tlState = "RedLight";
  const tlStatus = document.getElementById("tlStatus");
  const tlTriggerBtn = document.getElementById("tlTrigger");
  const renderTl = () => {
    const info = tlTransitions[tlState];
    if (tlStatus) {
      tlStatus.innerHTML = `State: <strong>${tlState}</strong> &nbsp;|&nbsp; Next Trigger: <code>${info.event}</code>`;
    }
    if (tlTriggerBtn) {
      tlTriggerBtn.textContent = `Fire: ${info.event}`;
    }
  };
  tlTriggerBtn?.addEventListener("click", () => {
    tlState = tlTransitions[tlState].next;
    renderTl();
  });
  document.getElementById("tlReset")?.addEventListener("click", () => {
    tlState = "RedLight";
    renderTl();
  });
  renderTl();

  // 8. Self-Check Quiz
  const quizData = [
    {
      q: "1. In a UML Use Case diagram, when should you use <<include>> instead of <<extend>>?",
      options: [
        "When describing an exceptional or optional branching flow",
        "When extracting a reusable part of the normal flow shared by >1 use cases",
        "When an actor inherits permissions from another actor"
      ],
      answer: 1,
      explain: "Slide 34: <<include>> describes part of the normal flow that is complex or used in >1 use cases; <<extend>> describes an optional/exceptional branching flow."
    },
    {
      q: "2. What distinguishes Composition (filled diamond) from Aggregation (hollow diamond)?",
      options: [
        "In Composition, parts cannot be shared and are created/owned exclusively by the whole",
        "In Composition, parts are always passed into the constructor from outside",
        "Aggregation is only used for interfaces, while Composition is for classes"
      ],
      answer: 0,
      explain: "Slides 15–18: In Aggregation, parts (e.g. Address) can be shared across Orders; in Composition, Building creates its own Room objects and never exposes them."
    },
    {
      q: "3. In a Class Diagram, what does `Day 1 ---> * Note` indicate?",
      options: [
        "Every Note has a reference back to Day",
        "Uni-directional navigation: Day objects refer to zero or more Note objects",
        "Note inherits from Day"
      ],
      answer: 1,
      explain: "Slide 14: Associations are bi-directional by default; adding an arrow limits directionality so Day objects refer to Note objects."
    },
    {
      q: "4. On Slide 24, why is `:CourseSection` calling `addToSchedule` / `:Registration` calling `addToRegistrationList` questioned against the Class Diagram?",
      options: [
        "Because Sequence Diagrams cannot show object creation",
        "Because messages in a Sequence Diagram must correspond to associations/navigability and operations defined in the Class Diagram",
        "Because :GUI is not allowed in a Sequence Diagram"
      ],
      answer: 1,
      explain: "Slides 23–24: Every message sent between lifelines must be supported by a valid association/reference and method on the receiving class."
    },
    {
      q: "5. What is the correct UML label syntax for a State Diagram transition?",
      options: [
        "[action] / [guard] [trigger]",
        "[trigger] [guard] / [action]",
        "[guard] : [trigger] -> [action]"
      ],
      answer: 1,
      explain: "Slide 42: Transitions are labeled `[trigger] [guard] / [action]`, where trigger causes the transition if guard is true, executing action."
    },
    {
      q: "6. In an Activity Diagram, what does a Join synchronization bar do?",
      options: [
        "Splits one incoming thread into multiple concurrent threads",
        "Waits until all incoming concurrent threads have occurred before taking the single outgoing transition",
        "Partitions activities by class"
      ],
      answer: 1,
      explain: "Slides 47–48: A Fork splits 1→N threads; a Join merges N→1 and waits for all incoming transitions; Swimlanes partition activities by class."
    }
  ];

  const quizContainer = document.getElementById("quizContainer");
  const quizScoreEl = document.getElementById("quizScore");
  let answered = 0;
  let score = 0;

  if (quizContainer) {
    quizData.forEach((item, idx) => {
      const card = document.createElement("div");
      card.className = "quiz-item";
      card.innerHTML = `<div class="quiz-q">${item.q}</div><div class="quiz-opts"></div><div class="quiz-feedback"></div>`;
      const optsEl = card.querySelector(".quiz-opts");
      const fbEl = card.querySelector(".quiz-feedback");

      item.options.forEach((optText, optIdx) => {
        const btn = document.createElement("button");
        btn.className = "quiz-opt";
        btn.textContent = optText;
        btn.addEventListener("click", () => {
          if (btn.disabled) return;
          answered++;
          const allBtns = optsEl.querySelectorAll(".quiz-opt");
          allBtns.forEach((b, i) => {
            b.disabled = true;
            if (i === item.answer) b.classList.add("correct");
          });
          if (optIdx === item.answer) {
            score++;
            fbEl.innerHTML = `<span class="badge badge-green">Correct</span> ${item.explain}`;
          } else {
            btn.classList.add("wrong");
            fbEl.innerHTML = `<span class="badge badge-red">Incorrect</span> ${item.explain}`;
          }
          if (quizScoreEl) {
            quizScoreEl.textContent = `Score: ${score} / ${quizData.length} (${answered} answered)`;
          }
        });
        optsEl.appendChild(btn);
      });
      quizContainer.appendChild(card);
    });
  }
})();
