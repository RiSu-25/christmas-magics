const fireworkContainer = document.getElementById("firework-container");

// Auto fireworks
setInterval(() => {
  explode(
    Math.random() * window.innerWidth,
    Math.random() * window.innerHeight * 0.6
  );
}, 1300);

// Click fireworks
document.addEventListener("click", (e) => {
  explode(e.clientX, e.clientY);
});

function explode(x, y) {
  for (let i = 0; i < 30; i++) {
    const spark = document.createElement("div");
    spark.className = "firework";

    spark.style.left = x + "px";
    spark.style.top = y + "px";

    const fx = (Math.random() - 0.5) * 280;
    const fy = (Math.random() - 0.5) * 280;

    spark.style.setProperty("--fx", fx + "px");
    spark.style.setProperty("--fy", fy + "px");

    fireworkContainer.appendChild(spark);
    setTimeout(() => spark.remove(), 1200);
  }
}

function restart() {
  window.location.href = "index.html";
}
