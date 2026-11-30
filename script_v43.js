const allowedUsers = [
    { name: "كيرلس ايمن سعيد" },
    { name: "فادي غطاس شكري" },
    { name: "جرجس صموئيل فرج" },
    { name: "يوحنا عماد ميلاد" },
    { name: "أبانوب اسعد وليم" },
    { name: "مايكل منير شفيق" },
    { name: "إسحق ناصر رفعت" },
    { name: "ملاك فايز عادل" },
    { name: "تادرس بهجت صبحي" },
    { name: "توماس أمير وجيه" },
    { name: "مينا سمير فؤاد" },
    { name: "أندرو سامح نصيف" },
    { name: "شنودة ممدوح كمال" },
    { name: "أرسانيوس أشرف رزق" },
    { name: "بولا إيهاب هاني" },
    { name: "ماريو رفعت شحاتة" },
    { name: "أبراهام نجيب سعيد" },
    { name: "متى هاني نبيل" },
    { name: "توني عادل رمزي" },
    { name: "بافلي مايكل ناجي" },
    { name: "كيرلس رزق منير" },
    { name: "يوسف ممدوح نصحي" },
    { name: "ميرون فايز صبري" },
    { name: "إيليا رأفت كمال" },
    { name: "إرميا سامح عياد" },
    { name: "يوستوس عادل فرج" },
    { name: "أنطونيوس ممدوح صبري" },
    { name: "جرجس رأفت شفيق" },
    { name: "مينا أشرف رزق" },
    { name: "أندرو ناصر شكري" }
];

const gifts = ["25 كارت", "30 كارت", "35 كارت", "40 كارت", "45 كارت", "50 كارت", "55 كارت"];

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

// توحيد الحروف العربية لضمان ثبات الاسم مهما اختلفت طريقة الكتابة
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

// مطابقة دقيقة للاسم الثلاثي بعد التوحيد
function findUser(input) {
    const cleanInput = normalizeArabic(input);
    if (!cleanInput) return null;
    return allowedUsers.find(user => normalizeArabic(user.name) === cleanInput);
}

// تحويل النص إلى رقم ثابت لا يتغير
function hashCode(str) {
    let hash = 2166136261;
    for (let i = 0; i < str.length; i++) {
        hash ^= str.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
}

// اختيار هدية عشوائية ولكن ثابتة لنفس الاسم خلال نفس الشهر
function getGiftForUser(userName) {
    const cleanName = normalizeArabic(userName);
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const monthKey = `${year}-${month}`;

    const seed = hashCode(`${cleanName}::${monthKey}`);
    const index = seed % gifts.length;
    return gifts[index];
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
    if ( welcomeUser ) 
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
    canvas.width = canvas.parentElement.clientWidth || 280;
    canvas.height = canvas.parentElement.clientHeight || 90;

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
    const point = e.touches && e.touches.length > 0 ? e.touches[0] : e;

    const x = (point.clientX - rect.left) * (canvas.width / rect.width);
    const y = (point.clientY - rect.top) * (canvas.height / rect.height);

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 25, 0, Math.PI * 2);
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

        // تشغيل تساقط الورود بعد الخدش فقط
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

// --- محرك تساقط بتلات الورود (يعمل فقط عند الخدش) ---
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
        const w = flowerCanvas ? flowerCanvas.width : window.innerWidth;
        const h = flowerCanvas ? flowerCanvas.height : window.innerHeight;
        this.x = Math.random() * w;
        this.y = Math.random() * -h - 20;
        this.size = Math.random() * 8 + 8;
        this.speedY = Math.random() * 2 + 1.5;
        this.speedX = Math.random() * 1 - 0.5;
        this.angle = Math.random() * Math.PI * 2;
        this.spin = Math.random() * 0.03 - 0.015;
        this.color = ['#ff7675', '#fd79a8', '#e84393', '#ff7bab'][Math.floor(Math.random() * 4)];
    }

    update() {
        const w = flowerCanvas ? flowerCanvas.width : window.innerWidth;
        const h = flowerCanvas ? flowerCanvas.height : window.innerHeight;
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(this.y / 30) * 0.5;
        this.angle += this.spin;

        if (this.y > h + 20) {
            this.y = -20;
            this.x = Math.random() * w;
        }
    }

    draw() {
        if (!fCtx) return;
        fCtx.save();
        fCtx.translate(this.x, this.y);
        fCtx.rotate(this.angle);
        fCtx.fillStyle = this.color;
        fCtx.beginPath();
        fCtx.ellipse(0, 0, this.size, this.size / 1.5, 0, 0, Math.PI * 2);
        fCtx.fill();
        fCtx.restore();
    }
}

function startFlowerRain() {
    stopFlowerRain();
    resizeFlowerCanvas();
    flowers = [];
    for (let i = 0; i < 50; i++) {
        flowers.push(new Petal());
    }
    animateFlowers();
}

function stopFlowerRain() {
    if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
    }
    flowers = [];
    if (fCtx && flowerCanvas) {
        fCtx.clearRect(0, 0, flowerCanvas.width, flowerCanvas.height);
    }
}

function animateFlowers() {
    if (!fCtx || !flowerCanvas) return;
    fCtx.clearRect(0, 0, flowerCanvas.width, flowerCanvas.height);
    flowers.forEach(flower => {
        flower.update();
        flower.draw();
    });
    animationFrameId = requestAnimationFrame(animateFlowers);
}