// Animate skill bars when page loads
window.addEventListener("load", () => {
  document.querySelectorAll(".bar").forEach(bar => {
    bar.style.width = bar.getAttribute("data-width");
  });
});

// Contact form alert
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("✅ Message Sent Successfully!");
});
