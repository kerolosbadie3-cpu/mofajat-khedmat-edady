// قاعدة بيانات الحاضرين بالاسم (سليمة ومفحوصة بالكامل)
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

// قائمة الهدايا المباشرة والمبسطة
const gifts = [
    "25 كارت",
    "30 كارت",
    "35 كارت",
    "40 كارت",
    "45 كارت",
    "50 كارت",
    "55 كارت"
];

// معالجة نصوص الحروف العربية بدقة متناهية لضمان البحث العادل
function normalizeArabic(text) {
    if (!text) return "";
    return text
        .replace(/[\u064B-\u065F]/g, "") // إزالة التشكيل
        .replace(/[أإآ]/g, "ا")         // توحيد الألفات
        .replace(/ة/g, "ه")            // توحيد الهاء المربوطة
        .replace(/ى/g, "ي")            // توحيد الياء
        .replace(/\s+/g, " ")          // إزالة المسافات الزائدة
        .trim();                       
}

// دالة البحث المباشر في السلسلة النصية بالكامل لضمان التوافق التام
function findUser(input) {
    const cleanInput = normalizeArabic(input);
    if (!cleanInput) return null;

    return allowedUsers.find(user => {
        const cleanDBName = normalizeArabic(user.name);
        return cleanDBName.includes(cleanInput) || cleanInput.includes(cleanDBName);
    });
}

// تشغيل الأكواد بالكامل بعد تحميل عناصر واجهة المستخدم لضمان الربط المليون بالمئة
document.addEventListener("DOMContentLoaded", () => {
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
    const userNameInput = document.getElementById('user-name');

    const canvas = document.getElementById('scratch-canvas');
    const ctx = canvas.getContext('2d');

    // كود إعداد وتجهيز كارت الخدش الرمادي
    function initScratchCard() {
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

    // الانتقال وعرض صفحة الهدايا والتحقق من التكرار
    function showGift(userFound) {
        errorMsg.innerText = "";
        currentUser = userFound;
        
        loginPage.classList.add('hidden');
        giftPage.classList.remove('hidden');
        
        welcomeUser.innerHTML = `مبروووووك يا بطل 🎉🥳 <br> <span style="font-size: 20px; display: block; margin-top: 8px; color: #0984e3;">يا ${userFound.name}</span>`;

        const savedGift = localStorage.getItem(`gift_${normalizeArabic(userFound.name)}`);
        
        if (savedGift) {
            currentGift = savedGift;
            giftResult.innerText = currentGift;
            scratchInstruction.innerText = "امسح واخدش من تاني عشان تشوف هديتك المحفوظة! 🎁✨";
        } else {
            const randomIndex = Math.floor(Math.random() * gifts.length);
            currentGift = gifts[randomIndex];
            giftResult.innerText = currentGift;
            scratchInstruction.innerText = "امسح واخدش المستطيل الرمادي اللي تحت عشان تكشف عن هديتك! 👇";
        }

        isSaved = false;
        isRewardTriggered = false; 
        canvas.style.display = "block";
        canvas.style.opacity = "1";
        initScratchCard();
    }

    // مستمع حدث الضغط على زر اكتشف هديتك
    if (btnCheck) {
        btnCheck.addEventListener('click', () => {
            const inputName = userNameInput.value;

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

    // دعم الضغط على زر Enter داخل حقل النص للبحث السريع
    if (userNameInput) {
        userNameInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                btnCheck.click();
            }
        });
    }

    // دالة المعالجة البصرية للحك والمسح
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

    // فحص نسبة المسح لكشف الجائزة وتفعيل تساقط الورد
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
            
            localStorage.setItem(`gift_${normalizeArabic(currentUser.name)}`, currentGift);
            startFlowerRain();
        }
    }

    // ربط مستمعات أحداث الماوس واللمس للهواتف بشكل سليم بالـ Canvas
    if (canvas) {
        canvas.addEventListener('mousedown', (e) => { isDrawing = true; scratch(e); });
        canvas.addEventListener('mousemove', scratch);
        window.addEventListener('mouseup', () => { isDrawing = false; });

        canvas.addEventListener('touchstart', (e) => { isDrawing = true; scratch(e); }, { passive: false });
        canvas.addEventListener('touchmove', scratch, { passive: false });
        window.addEventListener('touchend', () => { isDrawing = false; });
    }

    // زر خروج وتبديل الاسم
    if (btnLogout) {
        btnLogout.addEventListener('click', () => {
            userNameInput.value = "";
            giftPage.classList.add('hidden');
            loginPage.classList.remove('hidden');
        });
    }
});

// --- محرك محاكاة تساقط بتلات الورود الكلاسيكية (Flower Rain Engine) ---
const flowerCanvas = document.getElementById('flower-canvas');
let fCtx = null;
if (flowerCanvas) fCtx = flowerCanvas.getContext('2d');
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
        this.x = Math.random() * (flowerCanvas ? flowerCanvas.width : 500);
        this.y = Math.random() * -(flowerCanvas ? flowerCanvas.height : 500) - 20;
        this.size = Math.random() * 8 + 8; 
        this.speedY = Math.random() * 2 + 1.5; 
        this.speedX = Math.random() * 1 - 0.5; 
        this.angle = Math.random() * Math.PI * 2; 
        this.spin = Math.random() * 0.03 - 0.015; 
        const colors = ['#ff7675', '#fd79a8', '#e84393', '#ff7bab'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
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
        fCtx.save();
        fCtx.translate(this.x, this.y);
        fCtx.rotate(this.angle);
        fCtx.fillStyle = this.color;
        fCtx.beginPath();
