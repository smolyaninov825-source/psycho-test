const answers = { A: 0, B: 0, C: 0, D: 0 };
const userAnswers = new Array(10).fill(null);
let currentSlide = 0;

function startTest() { showSlide(1); }

function showSlide(n) {
    document.querySelectorAll('.slide').forEach(s => s.classList.remove('active'));
    document.getElementById(`slide-${n}`).classList.add('active');
    currentSlide = n;
    if (n >= 1 && n <= 10) highlightSelected(n, userAnswers[n - 1]);
}

function selectAnswer(questionNum, answer) {
    const oldAnswer = userAnswers[questionNum - 1];
    if (oldAnswer && oldAnswer !== answer) answers[oldAnswer]--;
    if (!oldAnswer) answers[answer]++;
    else if (oldAnswer !== answer) answers[answer]++;

    userAnswers[questionNum - 1] = answer;
    highlightSelected(questionNum, answer);

    setTimeout(() => {
        if (questionNum < 10) showSlide(questionNum + 1);
        else showResults();
    }, 280);
}

function goBack() {
    if (currentSlide > 1) showSlide(currentSlide - 1);
}

function highlightSelected(questionNum, answer) {
    const slide = document.getElementById(`slide-${questionNum}`);
    const options = slide.querySelectorAll('.option');
    options.forEach(opt => opt.classList.remove('selected'));
    if (answer) {
        const map = { 'A': 0, 'B': 1, 'C': 2, 'D': 3 };
        options[map[answer]].classList.add('selected');
    }
}

function showResults() {
    const total = 10;
    const pct = {};
    for (let k in answers) pct[k] = Math.round((answers[k] / total) * 100);
    const maxKey = Object.keys(pct).reduce((a, b) => pct[a] > pct[b] ? a : b);

    const arch = {
        A: { name: 'Архитектор', color: '#667eea' },
        B: { name: 'Хранитель',  color: '#764ba2' },
        C: { name: 'Искатель',   color: '#f093fb' },
        D: { name: 'Наблюдатель',color: '#4facfe' }
    };

    const desc = {
        A: `<h3>🏛️ Архитектор (Структура и Смысл)</h3>
            <p><strong>Суперсила:</strong> умение создавать устойчивые системы, видеть суть вещей и быть опорой для других в кризисе.</p>
            <p><strong>Зона роста:</strong> излишний контроль и ригидность — иногда вы пытаетесь «взломать» то, что должно просто существовать.</p>
            <p><strong>Мантра:</strong> «Порядок внутри создаёт спокойствие снаружи»</p>`,
        B: `<h3>🛡️ Хранитель (Связь и Чувствование)</h3>
            <p><strong>Суперсила:</strong> невероятная интуиция, умение создавать безопасное пространство и исцелять присутствием.</p>
            <p><strong>Зона роста:</strong> склонность к слиянию с чужими проблемами и игнорирование собственных границ.</p>
            <p><strong>Мантра:</strong> «Мои чувства — мой самый точный компас»</p>`,
        C: `<h3>🔥 Искатель (Импульс и Свобода)</h3>
            <p><strong>Суперсила:</strong> смелость, креативность и способность находить нестандартные выходы там, где другие сдаются.</p>
            <p><strong>Зона роста:</strong> бегство от ответственности — азарт нового мешает доводить начатое до конца.</p>
            <p><strong>Мантра:</strong> «Жизнь начинается там, где заканчивается зона комфорта»</p>`,
        D: `<h3>🌙 Наблюдатель (Глубина и Автономность)</h3>
            <p><strong>Суперсила:</strong> мудрость, объективность и способность видеть ситуацию целиком, не вовлекаясь в эмоциональные качели.</p>
            <p><strong>Зона роста:</strong> эмоциональная диссоциация — позиция «со стороны» становится защитой от уязвимости.</p>
            <p><strong>Мантра:</strong> «В тишине рождаются самые точные ответы»</p>`
    };

    let chart = '';
    for (let k in pct) {
        chart += `<div class="result-item">
            <div class="result-label">${arch[k].name}</div>
            <div class="result-bar">
                <div class="result-fill" style="width:${pct[k]}%;background:${arch[k].color}">${pct[k]}%</div>
            </div>
        </div>`;
    }
    document.getElementById('resultChart').innerHTML = chart;
    document.getElementById('resultDescription').innerHTML =
        `<div class="archetype-title">Ваш приоритетный тип: ${arch[maxKey].name}</div>${desc[maxKey]}`;
    showSlide(11);
}

function restartTest() {
    for (let k in answers) answers[k] = 0;
    for (let i = 0; i < userAnswers.length; i++) userAnswers[i] = null;
    showSlide(0);
}