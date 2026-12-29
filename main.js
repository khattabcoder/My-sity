const link = ""; // ضع رابط التحميل هنا
document.getElementById("download").onclick = () => {
  if (link) location.href = link;
  else document.getElementById("msg").textContent = "رابط التحميل يُضاف قريباً.";
};
document.getElementById("theme").onclick = () =>
  document.documentElement.classList.toggle("light");
