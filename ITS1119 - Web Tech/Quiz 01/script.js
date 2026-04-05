$(function () { 
  const letters = ["A","B","C","D","E","F"];
  let timer = null;

  function refreshLabels() {
    $(".label").each((i, el) => {
      $(el).text(letters[i] || "");
    });
  }

  function rotateQueue() {
    const last = letters.pop();
    if (last !== undefined) letters.unshift(last);
    refreshLabels();
  }

  function startRotation() {
    if (timer === null) {
      timer = setInterval(rotateQueue, 1000);
    }
  }

  function stopRotation() {
    if (timer !== null) {
      clearInterval(timer);
      timer = null;
    }
  }

  refreshLabels();

  $("#btnStart").on("click", startRotation);
  $("#btnStop").on("click", stopRotation);


});