// Interactive ranking on the landing page. Mirrors
// GitHubService.rank_and_sort_by_relevance in gitradar/services/github.py.
(() => {
  const SVG = "http://www.w3.org/2000/svg";
  const RADIUS = 100;
  const plot = document.getElementById("scope-plot");
  const rows = document.getElementById("scope-rows");
  const slider = document.getElementById("threshold");
  const output = document.getElementById("threshold-value");
  const status = document.getElementById("scope-status");

  const repos = [...rows.rows].map((row) => ({
    row,
    angle: (Number(row.dataset.angle) * Math.PI) / 180,
    relevance: Number(row.cells[1].textContent),
    stars: Number(row.cells[2].textContent),
  }));
  const maxStars = Math.max(...repos.map((repo) => repo.stars));

  const draw = (name, attributes) => {
    const node = document.createElementNS(SVG, name);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    return plot.appendChild(node);
  };

  for (const r of [100, 75, 50, 25]) draw("circle", { r, class: `depth depth-${r}` });
  draw("path", { d: "M-100 0H100M0-100V100", class: "axis" });
  draw("path", { d: "M0 0V-100A100 100 0 0 1 70.7-70.7Z", class: "sweep" });
  const ring = draw("circle", { r: 50, class: "ring" });

  for (const repo of repos) {
    const starScore = Math.min(100, (Math.log10(repo.stars + 1) / Math.log10(Math.max(maxStars, 10) + 1)) * 100);
    const distance = RADIUS - repo.relevance;
    repo.score = repo.relevance * 0.7 + starScore * 0.3;
    repo.dot = draw("circle", {
      cx: Math.cos(repo.angle) * distance,
      cy: Math.sin(repo.angle) * distance,
      r: 2 + (starScore / 100) ** 3 * 5,
      class: "blip",
    });
    repo.row.cells[2].textContent = repo.stars.toLocaleString("en-US");
    repo.row.cells[3].textContent = repo.score.toFixed(1);
  }
  repos.sort((a, b) => b.score - a.score);

  const update = () => {
    const threshold = Number(slider.value);
    let cutoff = threshold;
    let kept = repos.filter((repo) => repo.relevance >= cutoff);
    if (!kept.length) {
      cutoff = Math.max(30, threshold - 20);
      kept = repos.filter((repo) => repo.relevance >= cutoff);
    }
    const relaxed = cutoff !== threshold;
    ring.setAttribute("r", RADIUS - cutoff);
    output.textContent = threshold;
    status.textContent = relaxed
      ? `Nothing scores ${threshold}, so GitRadar relaxes the limit to ${cutoff} and keeps ${kept.length}.`
      : `${kept.length} of ${repos.length} repositories go into the report.`;
    for (const repo of repos) {
      const dropped = !kept.includes(repo);
      repo.row.classList.toggle("dropped", dropped);
      repo.dot.classList.toggle("dropped", dropped);
    }
    rows.append(...kept.map((repo) => repo.row), ...repos.filter((repo) => !kept.includes(repo)).map((repo) => repo.row));
  };

  slider.addEventListener("input", update);
  plot.removeAttribute("hidden");
  document.getElementById("scope-control").hidden = false;
  update();

  for (const button of document.querySelectorAll("[data-copy]")) {
    if (!navigator.clipboard) continue;
    button.hidden = false;
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(document.getElementById(button.dataset.copy).textContent);
        button.textContent = "Copied";
      } catch {
        button.textContent = "Copy failed";
      }
      setTimeout(() => { button.textContent = "Copy"; }, 2000);
    });
  }
})();
