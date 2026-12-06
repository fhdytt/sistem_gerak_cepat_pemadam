export const dec = (v, d = 1) => Number(v).toFixed(d).replace(".", ",");
export const menit = (v) => `${dec(v)} menit`;
export const approx = (v) => `±${Math.round(v)} menit`;
export const num = (v) => Number(v).toLocaleString("id-ID");
export const jam = (d = new Date()) => d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }).replace(":", ".");
export const bulan = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
