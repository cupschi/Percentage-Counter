const MakeMadBtn = document.getElementById('Mad');
const PercentText = document.getElementById('Percentage');
let percent = 0;


MakeMadBtn?.addEventListener('click', () => {
    //change percentage
    PercentText.textContent = percent + '%';
    if (percent >= 100) {
        percent = 0
    } else {
        percent += 1;
    }

    if (percent >= 90) {
        PercentText.style.color = '#ff0000';
    } else if (percent >= 80) {
        PercentText.style.color = '#ff9100';
    } else if (percent >= 70) {
        PercentText.style.color = '#ffee00';
    } else if (percent >= 60) {
        PercentText.style.color = '#18f118';
    } else if (percent >= 50) {
        PercentText.style.color = '#00fcfc';
    } else if (percent >= 40) {
        PercentText.style.color = '#0011ff';
    } else if (percent >= 30) {
        PercentText.style.color = '#b700ff';
    } else if (percent >= 20) {
        PercentText.style.color = '#ff00f2';
    } else if (percent >= 10) {
        PercentText.style.color = '#ff006a';
    } else {
        PercentText.style.color = '#FFFFFF';
    }
    
});