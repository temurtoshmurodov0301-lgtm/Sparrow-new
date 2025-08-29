

function animateBalance(targetValue, duration = 1200) {
  const el = document.getElementById('balance-amount');
  if (!el) return;

  const startText = el.textContent.replace(/[^\d\.\-]/g, '');
  const start = parseFloat(startText) || 0;
  const end = parseFloat(targetValue) || 0;
  const startTime = performance.now();

  function formatVal(v) {
    return '£' + v.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
  }

  function step(now) {
    const t = Math.min(1, (now - startTime) / duration);
    // easing (easeOutCubic)
    const eased = 1 - Math.pow(1 - t, 3);
    const current = start + (end - start) * eased;
    el.textContent = formatVal(current);
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function updateBreakdown(parent, temur, brother) {
  const vals = document.querySelectorAll('.break-value');
  if (vals.length >= 3) {
    vals[0].textContent = `£${Number(parent).toFixed(2)}`;
    vals[1].textContent = `£${Number(temur).toFixed(2)}`;
    vals[2].textContent = `£${Number(brother).toFixed(2)}`;
  }
}

