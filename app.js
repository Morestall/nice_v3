const assessment = document.querySelector("#assessment");
const questionStage = document.querySelector("#question-stage");
const results = document.querySelector("#results");
const previousButton = document.querySelector("#previous-question");
const nextButton = document.querySelector("#next-question");
const answers = {};
let currentIndex = 0;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
}

function renderQuestion() {
  const pillar = PILLARS[currentIndex];
  const chosenScore = answers[pillar.id];
  questionStage.innerHTML = `
    <fieldset class="question-card">
      <legend><span class="question-number">0${currentIndex + 1}</span><span class="question-pillar">${escapeHtml(pillar.name)}</span></legend>
      <p class="question-title">${escapeHtml(pillar.question)}</p>
      <div class="answer-options">
        ${pillar.answers.map((answer, stage) => `
          <label class="answer-option">
            <input type="radio" name="${pillar.id}" value="${ANSWER_SCORES[stage]}" ${chosenScore === ANSWER_SCORES[stage] ? "checked" : ""} />
            <span class="option-body"><span class="option-heading">${["Starting", "Developing", "Operational", "Scaled"][stage]} <small>${ANSWER_SCORES[stage]} pts</small></span><span class="option-description">${escapeHtml(answer)}</span></span>
          </label>`).join("")}
      </div>
    </fieldset>`;
  previousButton.disabled = currentIndex === 0;
  nextButton.disabled = chosenScore === undefined;
  nextButton.innerHTML = currentIndex === PILLARS.length - 1
    ? 'See my benchmark <span aria-hidden="true">→</span>'
    : 'Continue <span aria-hidden="true">→</span>';
  document.querySelector("#step-counter").textContent = `Question ${currentIndex + 1} of ${PILLARS.length} · about 2 minutes`;
  document.querySelector("#form-hint").textContent = chosenScore === undefined
    ? "Choose one answer to continue."
    : currentIndex === PILLARS.length - 1 ? "Your illustrative benchmark is ready." : "Answer saved. Continue when you’re ready.";
}

function updateProgress() {
  const count = Object.keys(answers).length;
  document.querySelector("#progress-count").textContent = `${count} of ${PILLARS.length} answered`;
  document.querySelector("#progress-fill").style.width = `${(count / PILLARS.length) * 100}%`;
  document.querySelector(".progress-track").setAttribute("aria-valuenow", String(count));
}

function renderOverallComparison(score, peerAverage, leaderAverage) {
  const rows = [
    { label: "Your organisation", value: score, className: "you" },
    { label: "Synthetic peer average", value: peerAverage, className: "peer" },
    { label: "Leader group average", value: leaderAverage, className: "leader" }
  ];
  document.querySelector("#overall-comparison").innerHTML = rows.map((row) => `
    <div class="comparison-row"><span>${row.label}</span><div class="mini-track"><i class="mini-fill ${row.className}" style="width:${row.value}%"></i></div><strong>${row.value}</strong></div>`).join("");
}

function renderPillarChart(profileScores, peerAverages, leaderAverages) {
  document.querySelector("#pillar-chart").innerHTML = PILLARS.map((pillar) => `
    <div class="pillar-row">
      <div class="pillar-name">${escapeHtml(pillar.short)}</div>
      <div class="bar-track" aria-hidden="true">
        <span class="peer-tick" style="left:${peerAverages[pillar.id]}%"></span>
        <span class="leader-tick" style="left:${leaderAverages[pillar.id]}%"></span>
        <span class="your-bar" style="width:${profileScores[pillar.id]}%"></span>
      </div>
      <div class="bar-value">${profileScores[pillar.id]}<span> / 100</span></div>
    </div>`).join("");
}

function renderResults() {
  const profileScores = Object.fromEntries(PILLARS.map((pillar) => [pillar.id, Number(answers[pillar.id])]));
  const score = calculateOverallScore(profileScores);
  const percentile = calculatePercentile(score, SYNTHETIC_PEERS);
  const band = getScoreBand(score);
  const leaderGroup = getLeaderGroup(SYNTHETIC_PEERS);
  const peerAverages = calculatePillarAverages(SYNTHETIC_PEERS);
  const leaderAverages = calculatePillarAverages(leaderGroup);
  const peerAverage = calculateCohortOverallAverage(SYNTHETIC_PEERS);
  const leaderAverage = calculateCohortOverallAverage(leaderGroup);
  const extremes = getPillarExtremes(profileScores, peerAverages);

  document.querySelector("#overall-score").textContent = score;
  document.querySelector("#score-band").textContent = band.name;
  document.querySelector("#band-summary").textContent = band.summary;
  document.querySelector("#percentile-score").textContent = `${percentile}th`;
  document.querySelector("#percentile-copy").textContent = `Your score is at or above ${percentile}% of the synthetic peer group (n = ${SYNTHETIC_PEERS.length}).`;
  document.querySelector("#recommendation-title").textContent = band.recommendation;
  document.querySelector("#recommendation-summary").textContent = band.summary;
  document.querySelector("#strongest-pillar").textContent = extremes.strongest.map(({ short }) => short).join(" · ");
  document.querySelector("#strength-guidance").textContent = extremes.strongest[0].strength;
  document.querySelector("#weakest-guidance").innerHTML = extremes.weakest.map((pillar) => `
    <article class="guidance-item ${pillar.id === extremes.firstPriority.id ? "first-priority" : ""}">
      <span class="guidance-kicker">${pillar.id === extremes.firstPriority.id ? "FOCUS FIRST" : "ALSO TO STRENGTHEN"}</span>
      <h4>${escapeHtml(pillar.short)} <span>${pillar.score}/100</span></h4>
      <p>${escapeHtml(pillar.guidance)}</p>
    </article>`).join("");

  renderOverallComparison(score, peerAverage, leaderAverage);
  renderPillarChart(profileScores, peerAverages, leaderAverages);
  assessment.hidden = true;
  results.hidden = false;
  results.scrollIntoView({ behavior: "smooth", block: "start" });
}

questionStage.addEventListener("change", (event) => {
  if (!event.target.matches('input[type="radio"]')) return;
  answers[event.target.name] = Number(event.target.value);
  updateProgress();
  nextButton.disabled = false;
  document.querySelector("#form-hint").textContent = currentIndex === PILLARS.length - 1
    ? "Your illustrative benchmark is ready."
    : "Answer saved. Continue when you’re ready.";
});

previousButton.addEventListener("click", () => {
  if (currentIndex === 0) return;
  currentIndex -= 1;
  renderQuestion();
});

nextButton.addEventListener("click", () => {
  const pillar = PILLARS[currentIndex];
  if (answers[pillar.id] === undefined) return;
  if (currentIndex === PILLARS.length - 1) {
    renderResults();
    return;
  }
  currentIndex += 1;
  renderQuestion();
  questionStage.scrollIntoView({ behavior: "smooth", block: "center" });
});

document.querySelector("#retake").addEventListener("click", () => {
  for (const key of Object.keys(answers)) delete answers[key];
  currentIndex = 0;
  results.hidden = true;
  assessment.hidden = false;
  updateProgress();
  renderQuestion();
  assessment.scrollIntoView({ behavior: "smooth", block: "start" });
});

renderQuestion();
updateProgress();
