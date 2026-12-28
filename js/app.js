/*
  AV Level Up: the app.
  Lessons live in js/content/. This file shows them and remembers progress.
  Progress is stored only in this browser. Nothing is sent anywhere.
*/
(function () {
  "use strict";

  const SUBJECTS = window.SUBJECTS;
  const STORE_KEY = "av-level-up";
  const LENGTHS = {
    short: { name: "Short", time: "About 15 min", level: 1, knob: 0.25, color: "var(--green)", questions: 3, info: "The essentials, one task, 3 questions" },
    medium: { name: "Medium", time: "About 30 min", level: 2, knob: 0.5, color: "var(--yellow)", questions: 6, info: "More detail, two tasks, 6 questions" },
    long: { name: "Long", time: "About 60 min", level: 3, knob: 1, color: "var(--orange)", questions: 10, info: "Everything, three tasks, 10 questions" }
  };

  const app = document.getElementById("app");
  const status = document.getElementById("status");

  /* ---------- Saved progress ---------- */

  function emptyProgress() {
    // questions: { id: { result: "got" | "missed", order: number } }
    return { app: STORE_KEY, version: 1, order: 0, questions: {}, topics: {}, session: null };
  }

  const isObject = (value) => typeof value === "object" && value !== null && !Array.isArray(value);

  // Keeps only data this app understands. Returns null if it isn't one of our files.
  function cleanProgress(data) {
    if (!isObject(data) || data.app !== STORE_KEY || data.version !== 1) return null;
    const clean = emptyProgress();
    if (Number.isSafeInteger(data.order) && data.order >= 0) clean.order = data.order;
    for (const topic of allTopics()) {
      if (isObject(data.topics) && isObject(data.topics[topic.id]) && data.topics[topic.id].done === true) {
        clean.topics[topic.id] = { done: true };
      }
      for (const question of topic.questions) {
        const saved = isObject(data.questions) ? data.questions[question.id] : null;
        if (isObject(saved) && (saved.result === "got" || saved.result === "missed")) {
          clean.questions[question.id] = {
            result: saved.result,
            order: Number.isSafeInteger(saved.order) ? saved.order : 0
          };
        }
      }
    }
    clean.session = cleanSession(data.session);
    return clean;
  }

  function cleanSession(session) {
    if (!isObject(session) || !Object.hasOwn(LENGTHS, session.length) || !Array.isArray(session.steps)) return null;
    const topic = findTopic(session.topic);
    if (!topic) return null;
    const steps = session.steps
      .filter((step) => isObject(step) && (step.type === "recap" || findItem(topic, step)))
      .map((step) => ({ type: step.type, id: step.type === "recap" ? null : step.id }));
    if (!steps.length || steps[steps.length - 1].type !== "recap") return null;

    const clean = { topic: topic.id, length: session.length, steps, at: 0, answers: {}, checks: {} };
    if (Number.isInteger(session.at)) clean.at = Math.min(Math.max(session.at, 0), steps.length - 1);
    for (const step of steps) {
      const answer = isObject(session.answers) ? session.answers[step.id] : null;
      if (step.type === "question" && isObject(answer)) {
        clean.answers[step.id] = {
          text: typeof answer.text === "string" ? answer.text.slice(0, 5000) : "",
          shown: answer.shown === true,
          result: answer.result === "got" || answer.result === "missed" ? answer.result : null
        };
      }
      const checks = isObject(session.checks) ? session.checks[step.id] : null;
      if (step.type === "task" && Array.isArray(checks)) {
        clean.checks[step.id] = checks.filter((n) => Number.isInteger(n));
      }
    }
    return clean;
  }

  function load() {
    try {
      const text = localStorage.getItem(STORE_KEY);
      return (text && cleanProgress(JSON.parse(text))) || emptyProgress();
    } catch (error) {
      return emptyProgress();
    }
  }

  function save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(progress));
    } catch (error) {
      say("This browser is not saving progress. Export it before you close the page.");
    }
  }

  /* ---------- Finding content ---------- */

  function allTopics() {
    return SUBJECTS.flatMap((subject) => (subject.topics || []).filter((topic) => !topic.planned));
  }
  function findTopic(id) {
    return allTopics().find((topic) => topic.id === id);
  }
  function subjectOf(topic) {
    return SUBJECTS.find((subject) => (subject.topics || []).includes(topic));
  }
  function findItem(topic, step) {
    const lists = { lesson: topic.lesson, task: topic.tasks, question: topic.questions };
    return Object.hasOwn(lists, step.type) ? lists[step.type].find((item) => item.id === step.id) : undefined;
  }
  function missedIn(topic) {
    return topic.questions.filter((q) => progress.questions[q.id] && progress.questions[q.id].result === "missed");
  }

  /* ---------- Building a class ---------- */

  // Missed questions come first, then new ones, then the ones answered longest ago.
  function pickQuestions(topic, length) {
    const { level, questions: count } = LENGTHS[length];
    const saved = (q) => progress.questions[q.id];
    const byAge = (a, b) => saved(a).order - saved(b).order;
    const missed = missedIn(topic).sort(byAge);
    const fresh = topic.questions.filter((q) => !saved(q) && q.level <= level);
    const known = topic.questions.filter((q) => saved(q) && saved(q).result === "got" && q.level <= level).sort(byAge);
    return [...missed, ...fresh, ...known].slice(0, count);
  }

  function startClass(topic, length) {
    const level = LENGTHS[length].level;
    const toSteps = (type, items) => items.map((item) => ({ type, id: item.id }));
    progress.session = {
      topic: topic.id,
      length,
      steps: [
        ...toSteps("lesson", topic.lesson.filter((part) => part.level <= level)),
        ...toSteps("task", topic.tasks.filter((task) => task.level <= level)),
        ...toSteps("question", pickQuestions(topic, length)),
        { type: "recap", id: null }
      ],
      at: 0,
      answers: {},
      checks: {}
    };
    save();
    go("#/class");
  }

  /* ---------- Small helpers for making the page ---------- */

  // Makes one element. Text is always added as plain text, never as HTML.
  function el(tag, props, ...children) {
    const node = document.createElement(tag);
    for (const [name, value] of Object.entries(props || {})) {
      if (value === null || value === undefined || value === false) continue;
      if (name.startsWith("on")) node.addEventListener(name.slice(2), value);
      else if (name === "class") node.className = value;
      else if (name in node && typeof value !== "string") node[name] = value;
      else node.setAttribute(name, value);
    }
    node.append(...children.flat().filter((child) => child !== null && child !== undefined && child !== false));
    return node;
  }

  // Turns "Touch [Patch]" into text with Patch drawn as a key.
  function rich(text) {
    return text.split(/\[([^\]]+)\]/).map((part, i) => (i % 2 ? el("span", { class: "key" }, part) : part));
  }

  const heading = (text) => el("h1", { tabindex: "-1" }, text);
  const bullets = (items, tag, className) => el(tag, { class: className }, items.map((item) => el("li", null, rich(item))));
  const outside = (text, url) => el("a", { href: url, target: "_blank", rel: "noopener noreferrer" }, text);

  const panel = (...children) => el("section", { class: "panel" }, ...children);
  const plate = (title, text) => el("section", { class: "plate" }, heading(title), el("p", { class: "lead" }, text));
  const led = (color) => el("i", { class: "led", style: color ? "--c:" + color : null, "aria-hidden": "true" });

  function unverified(text) {
    return el("p", { class: "note" }, el("b", null, "Not verified. "), rich(text));
  }

  function sourceLine(subject, pages) {
    const links = pages.flatMap((page, i) => [i ? ", " : "", outside(String(page), subject.source.url + "#page=" + page)]);
    return el("p", { class: "source" }, el("b", null, "Checked: "), subject.source.name, pages.length > 1 ? ", pages " : ", page ", links);
  }

  let toastTimer;
  function say(text) {
    status.textContent = text;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { status.textContent = ""; }, 5000);
  }

  function show(title, ...children) {
    app.replaceChildren(...children.flat().filter(Boolean));
    document.title = title === "AV Level Up" ? title : title + " | AV Level Up";
    window.scrollTo(0, 0);
    const h1 = app.querySelector("h1");
    if (h1) h1.focus({ preventScroll: true });
  }

  function go(hash) {
    if (location.hash === hash) render();
    else location.hash = hash;
  }

  /* ---------- Screens ---------- */

  function resumeCard() {
    const session = progress.session;
    if (!session) return null;
    const topic = findTopic(session.topic);
    return el("section", { class: "panel status" },
      el("div", { class: "lcd" },
        el("strong", null, topic.name),
        `${LENGTHS[session.length].name} class, step ${session.at + 1} of ${session.steps.length}`),
      el("a", { class: "button primary", href: "#/class" }, "Continue where I left off"));
  }

  function homeScreen() {
    show("AV Level Up",
      el("div", { class: "pair" },
        plate("Pick a subject and start a class", "Study when you feel like it, and stop whenever you want."),
        resumeCard() || el("section", { class: "panel status" },
          el("div", { class: "lcd" }, el("strong", null, "Ready"), "No class open. Press a lit pad to begin."))),
      panel(
        el("h2", null, "Subjects"),
        el("ul", { class: "pads" }, SUBJECTS.map((subject) => {
          const cap = el("span", { class: "cap", style: "--c:" + subject.color, "aria-hidden": "true" });
          return el("li", null, subject.planned
            ? el("div", { class: "pad" }, cap, el("span", null, subject.name, el("small", null, "Coming later")))
            : el("a", { class: "pad", href: "#/subject/" + subject.id }, cap, el("span", null, subject.name)));
        }))));
  }

  function subjectScreen(subject) {
    show(subject.name,
      plate(subject.name, subject.desk),
      panel(el("ul", { class: "list" }, subject.topics.map((topic) => {
        if (topic.planned) return el("li", null, el("div", { class: "later" }, led(), el("span", { class: "name" }, topic.name), el("span", { class: "small" }, "Coming later")));
        const missed = missedIn(topic).length;
        const label = missed ? `${missed} to review` : progress.topics[topic.id] ? "Done, repeat any time" : "Start";
        return el("li", null, el("a", { href: "#/topic/" + topic.id },
          led(missed ? "var(--orange)" : "var(--green)"),
          el("span", { class: "name" }, el("strong", null, topic.name), el("span", { class: "soft" }, topic.summary)),
          el("span", { class: "lcd" }, label)));
      })),
      el("p", { class: "source" }, subject.source.note, " ", outside("Open the guide", subject.source.url))));
  }

  function topicScreen(topic) {
    const missed = missedIn(topic);
    const session = progress.session;
    const sameTopic = session && session.topic === topic.id;
    show(topic.name,
      plate(topic.name, topic.summary),
      sameTopic && resumeCard(),
      panel(el("h2", null, session ? "Or start a new class" : "How long do you want to study?"),
      session && el("p", { class: "soft" }, "A new class replaces the one you left open. Answers you already marked are kept."),
      el("div", { class: "lengths" }, Object.entries(LENGTHS).map(([id, length]) =>
        el("button", { type: "button", onclick: () => startClass(topic, id) },
          el("span", { class: "knob", style: `--v:${length.knob};--c:${length.color}`, "aria-hidden": "true" }),
          el("strong", null, length.name), el("span", null, length.time), el("span", { class: "soft small" }, length.info)))),
      el("p", { class: "soft small" }, "Times are rough. Nothing counts down.")),
      missed.length > 0 && panel(
        el("h2", null, "Coming back in your next class"),
        bullets(missed.map((q) => q.weak), "ul", "points")),
      claudeSection(topic));
  }

  function classScreen() {
    const session = progress.session;
    if (!session) return go("#/");
    const topic = findTopic(session.topic);
    const subject = subjectOf(topic);
    const step = session.steps[session.at];
    const item = step.type === "recap" ? null : findItem(topic, step);
    const names = { lesson: "Lesson", task: "Hands-on task", question: "Scenario question", recap: "Recap" };
    const next = el("button", { type: "button", class: "primary", onclick: () => move(1) }, "Next");

    const parts = {
      lesson: () => lessonStep(subject, item),
      task: () => taskStep(session, item),
      question: () => questionStep(session, subject, item, next),
      recap: () => recapStep(session, topic)
    }[step.type]();

    show(topic.name,
      panel(
        el("div", { class: "where" },
          el("span", { class: "is-" + step.type }, led(), names[step.type]),
          el("span", null, `Step ${session.at + 1} of ${session.steps.length}`)),
        el("div", { class: "track", "aria-hidden": "true" }, session.steps.map((s, i) =>
          el("i", { class: `is-${s.type}${i <= session.at ? " on" : ""}` })))),
      el("section", { class: "panel step" }, ...parts),
      el("div", { class: "nav" },
        session.at > 0 ? el("button", { type: "button", onclick: () => move(-1) }, "Back") : el("span"),
        step.type === "recap"
          ? el("button", { type: "button", class: "primary", onclick: () => finishClass(topic) }, "Finish class")
          : next));
  }

  function move(by) {
    const session = progress.session;
    session.at = Math.min(Math.max(session.at + by, 0), session.steps.length - 1);
    save();
    classScreen();
  }

  function finishClass(topic) {
    progress.topics[topic.id] = { done: true };
    progress.session = null;
    save();
    go("#/subject/" + subjectOf(topic).id);
    say("Class finished. Your progress is saved in this browser.");
  }

  function lessonStep(subject, part) {
    return [
      heading(part.title),
      part.body.map((text) => el("p", null, rich(text))),
      part.path && el("ol", { class: "path" }, part.path.map(([name, info]) => el("li", null, el("strong", null, name), info))),
      part.meter && el("ul", { class: "meter" }, part.meter.map(([level, colour, hex]) =>
        el("li", null, el("i", { style: "--c:" + hex, "aria-hidden": "true" }), el("span", null, level), el("strong", null, colour)))),
      part.steps && bullets(part.steps, "ol", "steps"),
      part.points && bullets(part.points, "ul", "points"),
      part.tip && unverified("General tip, not from the guide: " + part.tip),
      sourceLine(subject, part.pages)
    ].flat();
  }

  function taskStep(session, task) {
    const done = session.checks[task.id] || [];
    const toggle = (i, on) => {
      const now = (session.checks[task.id] || []).filter((n) => n !== i);
      session.checks[task.id] = on ? [...now, i] : now;
      save();
    };
    return [
      heading(task.title),
      el("p", null, rich(task.intro)),
      task.link && el("p", null, outside(task.link[0], task.link[1])),
      el("ul", { class: "checks" }, task.steps.map((text, i) => el("li", null,
        el("label", null,
          el("input", { type: "checkbox", checked: done.includes(i), onchange: (event) => toggle(i, event.target.checked) }),
          el("span", null, rich(text)))))),
      el("p", null, task.fallback),
      unverified(task.unverified),
      el("p", { class: "source" }, el("b", null, "Checked: "), task.checked)
    ];
  }

  function questionStep(session, subject, question, next) {
    const state = session.answers[question.id] || (session.answers[question.id] = { text: "", shown: false, result: null });
    const box = el("textarea", { id: "answer", placeholder: "I would..." });
    box.value = state.text;
    const area = el("div");
    const reveal = el("button", { type: "button", class: "primary", disabled: !state.text.trim(), onclick: () => open(null) }, "Show the answer");
    box.addEventListener("input", () => {
      state.text = box.value;
      reveal.disabled = !box.value.trim();
      save();
    });
    const form = el("div", null,
      el("p", null, el("label", { for: "answer" }, "Say what you would do or press. Type it, even in a few words.")),
      box,
      el("div", { class: "row" }, reveal,
        el("button", { type: "button", onclick: () => open("missed") }, "I don't know yet")));

    function open(result) {
      state.shown = true;
      if (result) mark(result);
      save();
      draw();
      area.querySelector("h2").focus();
    }
    function mark(result) {
      state.result = result;
      progress.order += 1;
      progress.questions[question.id] = { result, order: progress.order };
      save();
    }
    function draw() {
      form.hidden = state.shown;
      next.disabled = !state.result;
      if (!state.shown) return area.replaceChildren();
      const choice = (result, text) => el("button", {
        type: "button", class: "choice " + result, "aria-pressed": String(state.result === result),
        onclick: () => {
          mark(result);
          draw();
          area.querySelector(`[aria-pressed="true"]`).focus();
        }
      }, text);
      area.replaceChildren(
        el("div", { class: "answer plate" },
          state.text.trim() && [el("h2", null, "You said"), el("p", { class: "quote" }, state.text)],
          el("h2", { tabindex: "-1" }, "The answer"),
          el("p", null, rich(question.answer)),
          el("p", null, el("strong", null, "Why: "), rich(question.why)),
          sourceLine(subject, question.pages)),
        el("p", null, "Compare the two. Did you have it?"),
        el("div", { class: "row" }, choice("got", "I had it"), choice("missed", "I missed it")),
        el("p", { class: "soft small" }, "Anything you missed comes back in a later class."));
    }
    draw();
    return [heading("What would you do?"), el("p", { class: "ask" }, rich(question.ask)), form, area];
  }

  function recapStep(session, topic) {
    const lessons = session.steps.filter((s) => s.type === "lesson").map((s) => findItem(topic, s).title);
    const asked = session.steps.filter((s) => s.type === "question").map((s) => findItem(topic, s));
    const got = asked.filter((q) => (session.answers[q.id] || {}).result === "got").length;
    const missed = asked.filter((q) => (session.answers[q.id] || {}).result === "missed");
    return [
      heading("Recap"),
      el("p", { class: "lead" }, `You had ${got} of ${asked.length} questions.`),
      missed.length
        ? [el("h2", null, "These come back in a later class"), bullets(missed.map((q) => q.weak), "ul", "points")]
        : el("p", { class: "good" }, "Nothing missed this time."),
      el("h2", null, "What you covered"),
      bullets(lessons, "ul", "points"),
      claudeParts(topic)
    ].flat();
  }

  /* ---------- Continue with Claude ---------- */

  function tutorPrompt(topic) {
    const subject = subjectOf(topic);
    const weak = missedIn(topic).map((q) => "- " + q.weak);
    return [
      "Be my tutor for a short practice session.",
      "",
      `Subject: ${subject.name} (${subject.desk})`,
      `Topic: ${topic.name}`,
      "About me: I am a working AV technician. I am confident with hardware, patching cables and stage boxes. I want to get better at console software.",
      "",
      weak.length ? "My weak spots:\n" + weak.join("\n") : "I have no missed questions on this topic right now, so test me with harder scenarios.",
      "",
      "How to teach me:",
      "- Use plain language and one scenario at a time.",
      "- Wait for me to say what I would do or press before you show the answer.",
      "- Check answers against the official manual and give me the link. Say \"not verified\" when you can't check something.",
      "- Never invent a button, menu or setting.",
      "- Finish with a short recap of what I should review."
    ].join("\n");
  }

  const claudeSection = (topic) => panel(...claudeParts(topic));

  function claudeParts(topic) {
    const text = tutorPrompt(topic);
    const box = el("textarea", { id: "prompt", readonly: "", rows: "8", "aria-label": "Tutor prompt" });
    box.value = text;
    async function copy() {
      let copied = false;
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch (error) {
        // Older browsers: open the text, select it and use the classic copy command.
        details.open = true;
        box.focus();
        box.select();
        copied = document.execCommand("copy");
      }
      say(copied ? "Prompt copied. Paste it into Claude." : "Select the text in the box and copy it yourself.");
    }
    const details = el("details", null, el("summary", null, "See the prompt"), box);
    return [
      el("h2", null, "Keep practising with Claude"),
      el("p", null, "This copies a tutor prompt with your topic and weak spots. Paste it into a new chat."),
      el("div", { class: "row" },
        el("button", { type: "button", onclick: copy }, "Continue with Claude"),
        outside("Open Claude", "https://claude.ai/new")),
      details
    ];
  }

  /* ---------- Export and import ---------- */

  function progressScreen() {
    const answered = Object.values(progress.questions);
    const missed = answered.filter((q) => q.result === "missed").length;
    const confirmArea = el("div");
    const picker = el("input", { type: "file", id: "file", accept: ".json,application/json", hidden: true, onchange: readFile });

    function exportFile() {
      const url = URL.createObjectURL(new Blob([JSON.stringify(progress, null, 2)], { type: "application/json" }));
      const link = el("a", { href: url, download: "av-level-up-progress.json" });
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      say("Progress file saved to your downloads.");
    }

    async function readFile() {
      const file = picker.files[0];
      picker.value = "";
      if (!file) return;
      let data = null;
      try {
        data = cleanProgress(JSON.parse(await file.text()));
      } catch (error) { /* handled just below */ }
      if (!data) {
        confirmArea.replaceChildren(el("p", { class: "note" }, "That file is not an AV Level Up progress file. Nothing was changed."));
        return;
      }
      const count = Object.keys(data.questions).length;
      confirmArea.replaceChildren(el("div", { class: "answer plate" },
        el("p", null, `This file has ${count} answered ${count === 1 ? "question" : "questions"}. Importing it replaces the progress on this device.`),
        el("div", { class: "row" },
          el("button", { type: "button", class: "primary", onclick: () => { progress = data; save(); render(); say("Progress imported."); } }, "Replace my progress"),
          el("button", { type: "button", onclick: () => confirmArea.replaceChildren() }, "Cancel"))));
    }

    show("My progress",
      plate("My progress", answered.length
        ? `${answered.length} ${answered.length === 1 ? "question" : "questions"} answered, ${missed} to review.`
        : "Nothing saved yet. Your answers will show up here after your first questions."),
      panel(el("h2", null, "Move to another device"),
      el("p", null, "Progress stays in this browser. To continue on your tablet, export a file here, send it to the tablet, then import it there."),
      el("div", { class: "row" },
        el("button", { type: "button", class: "primary", onclick: exportFile }, "Export progress"),
        el("button", { type: "button", onclick: () => picker.click() }, "Import progress")),
      picker,
      confirmArea,
      el("p", { class: "soft small" }, "The file includes what you typed in a class you haven't finished, so keep it to yourself.")));
  }

  /* ---------- Choosing the screen from the address ---------- */

  function render() {
    const [, page, id] = location.hash.split("/");
    const subject = SUBJECTS.find((s) => s.id === id && !s.planned);
    const topic = findTopic(id);
    if (page === "subject" && subject) return subjectScreen(subject);
    if (page === "topic" && topic) return topicScreen(topic);
    if (page === "class") return classScreen();
    if (page === "progress") return progressScreen();
    homeScreen();
  }

  let progress = load();
  window.addEventListener("hashchange", render);
  render();
})();
