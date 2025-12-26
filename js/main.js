function startMagic() {
  // Small delay for magic feeling
  document.body.style.opacity = "0";
  setTimeout(() => {
    window.location.href = "sleigh.html";
  }, 800);
}



// santa js 
// For now, just a placeholder
// Next step: click → presents explosion 🎁✨

document.addEventListener("click", () => {
  console.log("Santa clicked!");
});
