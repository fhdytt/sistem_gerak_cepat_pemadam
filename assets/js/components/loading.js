export function withLoading(btn, fn) {
  return async (...a) => {
    const old = btn.textContent; btn.disabled = true; btn.textContent = "Menghitung…";
    try { return await fn(...a); } finally { btn.disabled = false; btn.textContent = old; }
  };
}
