$(document).ready(function () {
    let colors = ["red", "green", "blue", "yellow", "pink", "purple"];
    let intervalId = null;

    function renderQueue() {
        $('#entering-block').css('background-color', colors[0]);

    
        $('#q1').css('background-color', colors[1]);
        $('#q2').css('background-color', colors[2]);
        $('#q3').css('background-color', colors[3]);
        $('#q4').css('background-color', colors[4]);

    
        $('#exiting-block').css('background-color', colors[5]);
    }

    function step() {
    
        let lastColor = colors.pop();
        colors.unshift(lastColor);
        renderQueue();
    }

    $('#btnStart').click(function () {
        if (!intervalId) {
            intervalId = setInterval(step, 1000); 
        }
    });

    $('#btnStop').click(function () {
        clearInterval(intervalId);
        intervalId = null;
    });

    renderQueue();
});