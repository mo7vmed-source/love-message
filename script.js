let step = 0;

function step1() {
    if (step === 0) {
        document.getElementById('buttons-container').innerHTML = '<button class="btn" onclick="step1()">اضغطي كمان مرة 💕</button>';
        step = 1;
    } else if (step === 1) {
        document.getElementById('buttons-container').innerHTML = '<button class="btn" onclick="step1()">لو بتحبيني... اضغطي مرة أخيرة 🥺</button>';
        step = 2;
    } else if (step === 2) {
        document.getElementById('buttons-container').innerHTML = '';
        document.getElementById('message').classList.remove('hidden');
    }
}