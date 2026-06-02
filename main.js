
window.addEventListener("keydown", (e) => {

  if (e.key === "ArrowDown") {
    window.scrollBy({
      top: 100,
      behavior: "smooth"
    });
  }

  if (e.key === "ArrowUp") {
    window.scrollBy({
      top: -100,
      behavior: "smooth"
    });
  }

});
