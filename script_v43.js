const allowedUsers = [
    { name: "كيرلس ايمن سعيد جميلر" },
    { name: "فادي غطاس شكري عياد" },
    { name: "جرجس صموئيل فرج حبيب" },
    { name: "يوحنا عماد ميلاد منير" },
    { name: "أبانوب اسعد وليم عياد" },
    { name: "مايكل منير شفيق نسيم" },
    { name: "إسحق ناصر رفعت لبيب" },
    { name: "ملاك فايز عادل توفيق" },
    { name: "تادرس بهجت صبحي كامل" },
    { name: "توماس أمير وجيه وهبه" },
    { name: "مينا سمير فؤاد غالي" },
    { name: "أندرو سامح نصيف عازر" },
    { name: "شنودة ممدوح كمال صبري" },
    { name: "أرسانيوس أشرف رزق قزمان" },
    { name: "بولا إيهاب هاني رزق" },
    { name: "ماريو رفعت شحاتة بديع" },
    { name: "أبراهام نجيب سعيد منقريوس" },
    { name: "متى هاني نبيل فرج" },
    { name: "توني عادل رمزي فوزي" },
    { name: "بافلي مايكل ناجي خليل" },
    { name: "كيرلس رزق منير شفيق" },
    { name: "يوسف ممدوح نصحي فايز" },
    { name: "ميرون فايز صبري عازر" },
    { name: "إيليا رأفت كمال توفيق" },
    { name: "إرميا سامح عياد رزق" },
    { name: "يوستوس عادل فرج حبيب" },
    { name: "أنطونيوس ممدوح صبري عازر" },
    { name: "جرجس رأفت شفيق منير" },
    { name: "مينا أشرف رزق شحاتة" },
    { name: "أندرو ناصر شكري وديع" }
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

function normalizeArabic(text) {
    if (!text) return "";
    return text.replace(/[\u064B-\u065F]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/\s+/g, " ").trim();                       
}

function findUser(input) {
    const cleanInput = normalizeArabic(input);
    if (!cleanInput) return null;
    return allowedUsers.find(user => normalizeArabic(user.name).includes(cleanInput));
}

// دالة تحول حروف النص (الاسم + الشهر) إلى رقم فريد ثابت لا يتغير
function hashCode(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    return Math.abs(hash);
}

// دالة تختار الهدية عشوائياً بناءً على الاسم وتتغير تلقائياً كل شهر
function getGiftForUser(userName) {
    const cleanName = normalizeArabic(userName);
    
    // جلب الشهر الحالي والسنة الحالية تلقائياً (مثال: "2026-11")
    const currentDate = new Date();
    const currentMonthKey = currentDate.getFullYear() + "-" + (currentDate.getMonth() + 1);
    
    // دمج اسم الطالب مع الشهر الحالي لتوليد بذرة تتغير فقط بتغير الشهر
    const seedText = cleanName + "_" + currentMonthKey;
    const seed = hashCode(seedText);
    
    // معادلة رياضية لتوليد الاختيار العشوائي الثابت
    const x = Math.sin(seed) * 10000;
    const lcgRandom = x - Math.floor(x); 
    
    const index = Math.floor(lcgRandom * gifts.length);
    return gifts[index];
}

if (btnCheck) {
    btnCheck.addEventListener('click', () => {
        const inputName = document.getElementById('user-name').value;
        if (!inputName.trim()) {
            errorMsg.innerText = "من فضلك اكتب اسمك أولاً يا بطل! ⚠️";
            return;
        }
        const userFound = findUser(inputName);
        if (userFound) {
            showGift(userFound);
        } else {
            errorMsg.innerText = "عاش يا بطل على المحاولة! شد حيلك الجمعة الجاية والتزم بالحضور عشان تدخل سحب الهدايا المرة الجاية 🤍";
        }
    });
}

function showGift(userFound) {
    errorMsg.innerText = "";
    currentUser = userFound;
    loginPage.classList.add('hidden');
    giftPage.classList.remove('hidden');
    welcomeUser.innerHTML = `مبروووووك يا بطل 🎉🥳 <br> <span style="font-size: 20px; display: block; margin-top: 8px; color: #0984e3;">يا ${userFound.name}</span>`;

    // جلب الهدية المربوطة رياضياً باسم الطالب والشهر الحالي
    currentGift = getGiftForUser(userFound.name);
    
    giftResult.innerText = currentGift;
    scratchInstruction.innerText = "امسح واخدش المستطيل الرمادي اللي تحت عشان تكشف عن هديتك! 👇";

    isSaved = false;
    isRewardTriggered = false; 
    
    if (canvas) {
        canvas.style.display = "block";
        canvas.style.opacity = "1";
        initScratchCard();
    }
}

function initScratchCard() {
    if (!canvas) return;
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
    if (!isDrawing || isSaved) return;
    e.preventDefault(); 
    const rect = canvas.getBoundingClientRect();
    
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    
    const x = (clientX - rect.left) * (canvas.width / rect.width);
    const y = (clientY - rect.top) * (canvas.height / rect.height);
    
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 25, 0, Math.PI * 2); 
    ctx.fill();
    checkScratchPercentage();
}

function checkScratchPercentage() {
    if (isSaved || isRewardTriggered) return;
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    let clearPixels = 0;
    for (let i = 3; i < pixels.length; i += 64) { 
        if (pixels[i] === 0) clearPixels++;
    }
    if (clearPixels / (pixels.length / 4) > 0.20) {
        isSaved = true;
        isRewardTriggered = true;
        isDrawing = false;
        canvas.style.transition = "opacity 0.4s ease";
        canvas.style.opacity = "0";
        setTimeout(() => { canvas.style.display = "none"; }, 400);
        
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
        document.getElementById('user-name').value = "";
        giftPage.classList.add('hidden');
        loginPage.classList.remove('hidden');
    });
}

// --- محرك تساقط بتلات الورود ---
const flowerCanvas = document.getElementById('flower-canvas');
const fCtx = flowerCanvas ? flowerCanvas.getContext('2d') : null;
let flowers = [];
let animationFrameId;

function resizeFlowerCanvas() {
    if (!flowerCanvas) return;
    flowerCanvas.width = window.innerWidth;
    flowerCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeFlowerCanvas);
resizeFlowerCanvas();

class Petal {
    constructor() {
        this.x = Math.random() * (flowerCanvas ? flowerCanvas.width : window.innerWidth);
        this.y = Math.random() * -(flowerCanvas ? flowerCanvas.height : window.innerHeight) - 20;
        this.size = Math.random() * 8 + 8; 
        this.speedY = Math.random() * 2 + 1.5; 
        this.speedX = Math.random() * 1 - 0.5; 
        this.angle = Math.random() * Math.PI * 2; 
        this.spin = Math.random() * 0.03 - 0.015; 
        this.color = ['#ff7675', '#fd79a8', '#e84393', '#ff7bab'][Math.floor(Math.random() * 4)];
    }
    update() {
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(this.y / 30) * 0.5; 
        this.angle += this.spin;
        if (flowerCanvas && this.y > flowerCanvas.height + 20) {
            this.y = -20;
            this.x = Math.random() * flowerCanvas.width;
        }
    }
    draw() {
        if (!fCtx) return;
        fCtx.save(); fCtx.translate(this.x, this.y); fCtx.rotate(this.angle); fCtx.fillStyle = this.color;
        fCtx.beginPath(); fCtx.ellipse(0, 0, this.size, this.size / 1.5, 0, 0, Math.PI * 2); fCtx.fill(); fCtx.restore();
    }
}

function startFlowerRain() {
    flowers = [];
    if(animationFrameId) cancelAnimationFrame(animationFrameId);
    for (let i = 0; i < 50; i++) {
        flowers.push(new Petal());
    }
    animateFlowers();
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
