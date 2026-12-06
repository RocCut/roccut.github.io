document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("scratchCanvas");
  const card = document.getElementById("scratchCard");
  if (!canvas || !card) return;

  const ctx = canvas.getContext("2d");
  let isDrawing = false;

  function initCanvas() {
    const rect = card.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    ctx.fillStyle = "#44475a";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#bd93f9";
    ctx.font = "600 14px 'Fira Code', monospace";
    ctx.textAlign = "center";
    ctx.fillText("[ RASPÁ AQUÍ ]", canvas.width / 2, canvas.height / 2 - 4);

    ctx.fillStyle = "#f8f8f2";
    ctx.font = "400 11px 'Fira Code', monospace";
    ctx.fillText("descubrir contacto", canvas.width / 2, canvas.height / 2 + 18);
  }

  function getCoords(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  }

  function scratch(e) {
    if (!isDrawing) return;
    e.preventDefault();
    const { x, y } = getCoords(e);
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
  }

  canvas.addEventListener("mousedown", (e) => {
    isDrawing = true;
    scratch(e);
  });
  window.addEventListener("mouseup", () => (isDrawing = false));
  canvas.addEventListener("mousemove", scratch);

  canvas.addEventListener("touchstart", (e) => {
    isDrawing = true;
    scratch(e);
  }, { passive: false });
  canvas.addEventListener("touchend", () => (isDrawing = false));
  canvas.addEventListener("touchmove", scratch, { passive: false });

  initCanvas();
});
