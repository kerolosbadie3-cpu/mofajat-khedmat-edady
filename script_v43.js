const allowedUsers = [
    { name: "بافلي مينا ثروت" },
    { name: "بولا اميل الفي" },
    { name: "جورج روماني عادل" },
    { name: "فليمون سامح يوحنا" },
    { name: "كيرلس الهامي صبيح" },
    { name: "كيفين ممدوح رفائيل" },
    { name: "ماثيو روماني عياد" },
    { name: "مارسلينو جبران هلال" },
    { name: "ونس نادر ناجي" },
    { name: "يوسف نبيل عشم" },
    { name: "يوسف هاني هلال" }
];

let currentUser = null;
let currentGift = "";
let isDrawing = false;
let isSaved = false;
let isRewardTriggered = false;

const loginPage = document.getElementById('login-page');
const giftPage = document.getElementById('gift-page');
const btnCheck = document.getElementById('btn-check');
const btnLogout = document.getElementById('btn-logout');
const errorMsg = document.getElementById('error-msg');
const welcomeUser = document.getElementById('welcome-user');
const giftResult = document.getElementById('gift-result');
const scratchInstruction = document.getElementById('scratch-instruction');
const canvas = document.getElementById('scratch-canvas');
const ctx = canvas ? canvas.getContext('2d') : null;

function normalizeArabic(text) {
    if (!text) return "";
    return text
        .replace(/[\u064B-\u065F]/g, "")
        .replace(/[أإآ]/g, "ا")
        .replace(/ة/g, "ه")
        .replace(/ى/g, "ي")
        .replace(/\s+/g, " ")
        .trim();
}

function findUser(input) {
    const cleanInput = normalizeArabic(input);
    if (!cleanInput) return null;
    return allowedUsers.find(user => normalizeArabic(user.name) === cleanInput);
}

// دالة توليد الأرقام العشوائية الثابتة بناءً على مفتاح (Seed)
function seededRandom(seed) {
    const x = Math.sin(seed++) * 10000;
    return x - Math.floor(x);
}

// دالة ذكية لخلط وتوزيع الجوائز الصارمة بناءً على الشهر الحالي
function getGiftForUser(userName) {
    const cleanName = normalizeArabic(userName);
    
    // الحصول على مفتاح الشهر الحالي (مثال: 2026-12) ليكون الخلط ثابت طوال الشهر
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const monthKey = `${year}-${month}`;

    // تحويل مفتاح الشهر إلى رقم ثابت لاستخدامه في الخلط
    let monthSeed = 0;
    for (let i = 0; i < monthKey.length; i++) {
        monthSeed += monthKey.charCodeAt(i);
    }

    // عمل نسخة من مصفوفة الطلاب لترتيبها عشوائياً بناءً على الشهر
    let shuffledUsers = [...allowedUsers].map(u => normalizeArabic(u.name));
    
    // خلط الأسماء عشوائياً بطريقة خوارزمية ثابتة للشهر الحالي فقط
    for (let i = shuffledUsers.length - 1; i > 0; i--) {
        const r = Math.floor(seededRandom(monthSeed + i) * (i + 1));
        const temp = shuffledUsers[i];
        shuffledUsers[i] = shuffledUsers[r];
        shuffledUsers[r] = temp;
    }

    // معرفة الترتيب العشوائي للولد الحالي بعد الخلط
    const userIndex = shuffledUsers.indexOf(cleanName);

    // تطبيق أعداد وتوزيع الميزانية الصارم بناءً على الترتيب العشوائي الجديد
    if (userIndex === 0) {
        return "30 كارت"; // ولد واحد فقط محظوظ وعشوائي كل شهر
    } else if (userIndex >= 1 && userIndex <= 3) {
        return "20 كارت"; // 3 أولاد فقط فئة 20 كارت
    } else {
        return "10 كروت"; // باقي الـ 11 ولد فئة 10 كروت (7 أولاد)
    }
}

if (btnCheck) {
    btnCheck.addEventListener('click', () => {
        const inputEl = document.getElementById('user-name');
        const inputName = inputEl ? inputEl.value : "";

        if (!inputName.trim()) {
            errorMsg.innerText = "من فضلك اكتب اسمك الثلاثي أولاً يا بطل! ⚠️";
            return;
        }

        const userFound = findUser(inputName);
        if (userFound) {
            showGift(userFound);
        } else {
            errorMsg.innerText = "عاش يا بطل على المحاولة! تأكد من كتابة اسمك الثلاثي كما هو في الكشف، وشد حيلك الجمعة الجاية 🤍";
        }
    });
}

function showGift(userFound) {
    errorMsg.innerText = "";
    currentUser = userFound;
    stopFlowerRain();

    if (loginPage && giftPage) {
        loginPage.classList.add('hidden');
        giftPage.classList.remove('hidden');
    }
    if (welcomeUser) 
        welcomeUser.innerHTML = `مبروووووك يا بطل 🎉🥳 <br><span class="welcome-name" style="white-space: nowrap;">(${userFound.name})</span>`;

    currentGift = getGiftForUser(userFound.name);

    if (giftResult) {
        giftResult.innerText = currentGift;
    }
    if (scratchInstruction) {
        scratchInstruction.innerText = "اخدش باصبعك في المستطيل الرمادي اللي تحت عشان تكشف عن هديتك! 👇";
    }

    isSaved = false;
    isRewardTriggered = false;

    if (canvas) {
        canvas.classList.remove('hidden');
        canvas.style.display = "block";
        canvas.style.opacity = "1";
        canvas.style.transition = "";
        initScratchCard();
    }
}

function initScratchCard() {
    if (!canvas || !ctx) return;
    canvas.width = 280;
    canvas.height = 90;

    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = '#b2bec3';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = '600 16px Cairo, Tahoma, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('اخدش هنا عشان تشوف هديتك ✨', canvas.width / 2, canvas.height / 2);
}

function scratch(e) {
    if (!isDrawing || isSaved || !canvas || !ctx) return;
    if (e.cancelable) e.preventDefault();

    const rect = canvas.getBoundingClientRect();
    const point = e.touches && e.touches.length > 0 ? e.touches : e;

    const x = (point.clientX - rect.left) * (canvas.width / rect.width);
    const y = (point.clientY - rect.top) * (canvas.height / rect.height);

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 20, 0, Math.PI * 2);
    ctx.fill();

    checkScratchPercentage();
}

function checkScratchPercentage() {
    if (isSaved || isRewardTriggered || !canvas || !ctx) return;

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    let clearPixels = 0;
    let sampledPixels = 0;

    for (let i = 3; i < pixels.length; i += 16) {
        sampledPixels++;
        if (pixels[i] === 0) clearPixels++;
    }

    if (sampledPixels > 0 && (clearPixels / sampledPixels) > 0.35) {
        isSaved = true;
        isRewardTriggered = true;
        isDrawing = false;

        canvas.style.transition = "opacity 0.4s ease";
        canvas.style.opacity = "0";
        setTimeout(() => {
            canvas.style.display = "none";
        }, 400);

        startFlowerRain();
    }
}

if (canvas) {
    canvas.addEventListener('mousedown', (e) => { isDrawing = true; scratch(e); });
    canvas.addEventListener('mousemove', scratch);
    window.addEventListener('mouseup', () => { isDrawing = false; });

    canvas.addEventListener('touchstart', (e) => { isDrawing = true; scratch(e); }, { passive: false });
    canvas.addEventListener('touchmove', scratch, { passive: false });
    window.addEventListener('touchend', () => { isDrawing = false; });
}

if (btnLogout) {
    btnLogout.addEventListener('click', () => {
        stopFlowerRain();
        const inputEl = document.getElementById('user-name');
        if (inputEl) inputEl.value = "";
        if (giftPage) giftPage.classList.add('hidden');
        if (loginPage) loginPage.classList.remove('hidden');
    });
}

// --- محرك تساقط بتلات الورود ---
const flowerCanvas = document.getElementById('flower-canvas');
const fCtx = flowerCanvas ? flowerCanvas.getContext('2d') : null;
let flowers = [];
let animationFrameId = null;

function resizeFlowerCanvas() {
    if (!flowerCanvas) return;
    flowerCanvas.width = window.innerWidth;
    flowerCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeFlowerCanvas);
resizeFlowerCanvas();

class Petal {
    constructor() {
        this.reset();
        this.y = Math.random() * -window.innerHeight; 
    }
    reset() {
        this.x = Math.random() * (flowerCanvas ? flowerCanvas.width : window.innerWidth);
        this.y = -20;
        this.size = Math.random() * 8 + 8;
        this.speedY = Math.random() * 2 + 1.5;
        this.speedX = Math.random() * 1 - 0.5;
        this.angle = Math.random() * Math.PI * 2;
        this.spin = Math.random() * 0.02 - 0.01;
    }
    update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.angle += this.spin;
        if (this.y > (flowerCanvas ? flowerCanvas.height : window.innerHeight)) {
            this.reset();
        }
    }
    draw() {
        if (!fCtx) return;
        fCtx.save();
        fCtx.translate(this.x, this.y);
        fCtx.rotate(this.angle);
        fCtx.fillStyle = '#ff7675';
        fCtx.beginPath();
        fCtx.ellipse(0, 0, this.size, this.size / 2, 0, 0, Math.PI * 2);
        fCtx.fill();
        fCtx.restore();
    }
}

function startFlowerRain() {
    if (!flowerCanvas || animationFrameId) return;
    flowers = [];
    for (let i = 0; i < 50; i++) {
        flowers.push(new Petal());
    }
    function animate() {
        if (!fCtx || !flowerCanvas) return;
        fCtx.clearRect(0, 0, flowerCanvas.width, flowerCanvas.height);
        flowers.forEach(p => {
            p.update();
            p.draw();
        });
        animationFrameId = requestAnimationFrame(animate);
    }
    animate();
}

function stopFlowerRain() {
    if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
    }
    if (fCtx && flowerCanvas) {
        fCtx.clearRect(0, 0, flowerCanvas.width, flowerCanvas.height);
    }
    flowers = [];
}
