function calculateOverallScore(scores) {
  return Math.round(PILLARS.reduce((sum, pillar) => sum + Number(scores[pillar.id] ?? 0), 0) / PILLARS.length);
}

function calculatePercentile(score, peers) {
  if (!peers.length) return 0;
  const atOrBelow = peers.filter((peer) => calculateOverallScore(peer.scores) <= score).length;
  return Math.round((atOrBelow / peers.length) * 100);
}

function calculatePillarAverages(peers) {
  return Object.fromEntries(PILLARS.map((pillar) => [pillar.id,
    peers.length ? Math.round(peers.reduce((sum, peer) => sum + peer.scores[pillar.id], 0) / peers.length) : 0
  ]));
}

function calculateCohortOverallAverage(peers) {
  if (!peers.length) return 0;
  return Math.round(peers.reduce((sum, peer) => sum + calculateOverallScore(peer.scores), 0) / peers.length);
}

function getLeaderGroup(peers) {
  const ordered = [...peers].sort((a, b) => calculateOverallScore(b.scores) - calculateOverallScore(a.scores));
  return ordered.slice(0, Math.max(1, Math.ceil(ordered.length * 0.2)));
}

function getScoreBand(score) {
  return SCORE_BANDS.find((band) => score >= band.min && score <= band.max) || SCORE_BANDS[0];
}

function getPillarExtremes(scores, peerAverages) {
  const values = PILLARS.map((pillar) => ({ ...pillar, score: scores[pillar.id] }));
  const highest = Math.max(...values.map((pillar) => pillar.score));
  const lowest = Math.min(...values.map((pillar) => pillar.score));
  const strongest = values.filter((pillar) => pillar.score === highest);
  const weakest = values.filter((pillar) => pillar.score === lowest);
  const firstPriority = [...weakest].sort((a, b) =>
    (peerAverages[b.id] - b.score) - (peerAverages[a.id] - a.score)
  )[0];
  return { strongest, weakest, firstPriority };
}
