(() => {
  const validTopics = ["class", "usecase", "package", "sequence", "state", "activity", "answers"];
  const navTabs = Array.from(document.querySelectorAll(".nav-tab"));
  const topics = Array.from(document.querySelectorAll(".topic"));

  // 1. Hash-Based SPA Routing (#topic, #topic/diagram, #topic/example)
  const applyRoute = () => {
    const raw = (location.hash || "#class").replace(/^#/, "");
    const [rawTopic, rawPane] = raw.split("/");
    const topicId = validTopics.includes(rawTopic) ? rawTopic : "class";
    const paneId = rawPane === "diagram" || rawPane === "example" ? rawPane : "theory";

    navTabs.forEach((tab) => {
      const target = tab.getAttribute("href")?.replace("#", "");
      if (target === topicId) tab.setAttribute("aria-current", "page");
      else tab.removeAttribute("aria-current");
    });

    topics.forEach((sec) => {
      const isMatch = sec.id === `topic-${topicId}`;
      sec.hidden = !isMatch;
      if (!isMatch) return;

      const subTabs = sec.querySelectorAll(".sub-tab");
      const panes = sec.querySelectorAll(".pane");
      subTabs.forEach((st) => {
        const stPane = st.getAttribute("data-pane");
        if (stPane === paneId) st.setAttribute("aria-current", "page");
        else st.removeAttribute("aria-current");
      });
      panes.forEach((p) => {
        p.hidden = p.getAttribute("data-pane") !== paneId;
      });
    });
  };

  window.addEventListener("hashchange", applyRoute);
  applyRoute();

  // 2. Interactive SVG Component / Node Explorer (.pick + .info-box)
  document.querySelectorAll(".fig-card").forEach((card) => {
    const picks = card.querySelectorAll(".pick");
    const infoBox = card.querySelector(".info-box");
    if (!picks.length || !infoBox) return;

    const selectPick = (el) => {
      picks.forEach((p) => p.classList.remove("on"));
      el.classList.add("on");
      const title = el.getAttribute("data-title") || "Element";
      const role = el.getAttribute("data-role") || "";
      const provides = el.getAttribute("data-provides") || "";
      const requires = el.getAttribute("data-requires") || "";

      let html = `<h4>${title}</h4><p style="margin:0 0 6px;">${role}</p>`;
      if (provides) html += `<div><code>Details / Provides:</code> ${provides}</div>`;
      if (requires) html += `<div style="margin-top:4px;"><code>Relations / Requires:</code> ${requires}</div>`;
      infoBox.innerHTML = html;
    };

    picks.forEach((el) => {
      el.setAttribute("tabindex", "0");
      el.setAttribute("role", "button");
      el.addEventListener("click", () => selectPick(el));
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectPick(el);
        }
      });
    });
  });

  // 3. Quiz Engine (Check answers + Reset per quiz container)
  document.querySelectorAll("[data-quiz]").forEach((quizWrap) => {
    const checkBtn = quizWrap.querySelector("[data-quiz-check]");
    const resetBtn = quizWrap.querySelector("[data-quiz-reset]");
    const scoreEl = quizWrap.querySelector(".score-pill");
    const questions = Array.from(quizWrap.querySelectorAll("fieldset.q"));

    checkBtn?.addEventListener("click", () => {
      let correctCount = 0;
      questions.forEach((fs) => {
        const answer = fs.getAttribute("data-ans");
        const labels = Array.from(fs.querySelectorAll("label"));
        const checked = fs.querySelector("input[type='radio']:checked");
        const why = fs.querySelector(".why");

        labels.forEach((lbl) => lbl.classList.remove("ok", "no"));
        if (checked) {
          const val = checked.value;
          const parentLbl = checked.closest("label");
          if (val === answer) {
            correctCount++;
            parentLbl?.classList.add("ok");
          } else {
            parentLbl?.classList.add("no");
            const rightInput = fs.querySelector(`input[value='${answer}']`);
            rightInput?.closest("label")?.classList.add("ok");
          }
        }
        why?.classList.add("show");
      });
      if (scoreEl) scoreEl.textContent = `Score: ${correctCount} / ${questions.length}`;
    });

    resetBtn?.addEventListener("click", () => {
      questions.forEach((fs) => {
        fs.querySelectorAll("input[type='radio']").forEach((inp) => (inp.checked = false));
        fs.querySelectorAll("label").forEach((lbl) => lbl.classList.remove("ok", "no"));
        fs.querySelector(".why")?.classList.remove("show");
      });
      if (scoreEl) scoreEl.textContent = "";
    });
  });

  // 4. Traffic Light State Simulator (in #state/diagram)
  const tlTransitions = {
    RedLight: { event: "after(30s)", next: "GreenLightNoTrigger" },
    GreenLightNoTrigger: { event: "vehicleWaitingToTurn", next: "GreenLightChangeTriggered" },
    GreenLightChangeTriggered: { event: "after(25s since exit from RedLight)", next: "YellowLight" },
    YellowLight: { event: "after(5s)", next: "RedLight" }
  };
  let tlState = "RedLight";
  const tlStatus = document.getElementById("tlStatus");
  const tlTriggerBtn = document.getElementById("tlTrigger");
  const tlResetBtn = document.getElementById("tlReset");
  const renderTl = () => {
    const info = tlTransitions[tlState];
    if (tlStatus) tlStatus.innerHTML = `Current State: <strong>${tlState}</strong> &nbsp;|&nbsp; Next Trigger: <code>${info.event}</code>`;
    if (tlTriggerBtn) tlTriggerBtn.textContent = `Fire: ${info.event}`;
  };
  tlTriggerBtn?.addEventListener("click", () => {
    tlState = tlTransitions[tlState].next;
    renderTl();
  });
  tlResetBtn?.addEventListener("click", () => {
    tlState = "RedLight";
    renderTl();
  });
  renderTl();
})();
