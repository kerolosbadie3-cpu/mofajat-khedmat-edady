// ===== الإعدادات =====
const SALT = "2026-11";

// قاعدة بيانات الحاضرين بالاسم الرباعي
const allowedUsers = [
    { name: "كيرلس ايمن سعيد جميلر" },
    { name: "فادي غطاس شكري عياد" },
    { name: "جرجس صموئيل فرج hبيب" },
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

// قائمة الهدايا المباشرة والمبسطة بدون أي رموز أو بطاقات جانبية
const gifts = [
    "25 كارت",
    "30 كارت",
    "35 كارت",
    "40 كارت",
    "45 كارت",
    "50 كارت",
    "55 كارت"
];

let currentUser = null;
let currentGift = "";
let isDrawing = false;
let isSaved = false;

const loginPage = document.getElementById('login-page');
const giftPage = document.getElementById('gift-page');
const btnCheck = document.getElementById('btn-check');
const btnLogout = document.getElementById('btn-logout');
const errorMsg = document.getElementById('error-msg');
const welcomeUser = document.getElementById('welcome-user');
const giftResult = document.getElementById('gift-result');
const scratchInstruction = document.getElementById('scratch-instruction');

const canvas = document.getElementById('scratch-canvas');
const ctx = canvas.getContext('2d');

// دالة تنظيف الحروف المضمونة لإزالة الفروق الإملائية والمسافات
function normalizeArabic(text) {
    if (!text) return "";
    return text
        .replace(/[\u064B-\u065F\u0640]/g, "") 
        .replace(/[أإآ]/g, "ا")
        .replace(/ة/g, "ه")
        .replace(/ى/g, "ي")
        .replace(/\s+/g, " ")
        .trim();
}

function storageGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
}
function storageSet(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { }
}

function findUser(input) {
    const clean = normalizeArabic(input);
    if (clean.split(" ").length < 3) return { error: "short" };

    const exact = allowedUsers.filter(u => normalizeArabic(u.name) === clean);
    if (exact.length === 1) return { user: exact[0] };

    const starts = allowedUsers.filter(u => normalizeArabic(u.name).startsWith(clean + " "));
    if (starts.length === 1) return { user: starts[0] };

    return { error: starts.length > 1 ? "ambiguous" : "none" };
}

function giftFor(name) {
    const str = SALT + "|" + normalizeArabic(name);
    let h = 7;
    for (let i = 0; i < str.length; i++) {
        h = (h * 31 + str.charCodeAt(i)) >>> 0;
    }
    return gifts[h % gifts.length];
}

function storageKey(user) {
    return `revealed_${SALT}_${normalizeArabic(user.name)}`;
}

// ===== تسجيل الدخول =====
function handleCheck() {
    const inputName = nameInput.value;

    if (!inputName.trim()) {
        errorMsg.innerText = "من فضلك اكتب اسمك أولاً يا بطل! ⚠️";
        return;
    }

    const cleanInput = normalizeArabic(inputName);
    const inputWords = cleanInput.split(" ");
    const inputFirstWord = inputWords[0]; 

    // آلية بحث مبسطة ومضمونة تماماً ومحصنة ضد التعطيل
    const userFound = allowedUsers.find(user => {
        const cleanDBName = normalizeArabic(user.name);
        const dbWords = cleanDBName.split(" ");
        const dbFirstWord = dbWords[0];

        if (inputFirstWord !== dbFirstWord) return false;

        if (inputWords.length >= 2) {
            return cleanDBName.includes(inputWords[1]) || cleanDBName.includes(cleanInput);
        }
        
        return cleanDBName.includes(cleanInput);
    });

    if (userFound) {
        errorMsg.innerText = "";
        currentUser = userFound;
        
        loginPage.classList.add('hidden');
        giftPage.classList.remove('hidden');
        
        welcomeUser.innerHTML = `مبروووووك يا بطل 🎉🥳 <br> <span style="font-size: 20px; display: block; margin-top: 8px; color: #0984e3;">يا ${userFound.name}</span>`;

    welcomeUser.textContent = "";
    welcomeUser.appendChild(document.createTextNode("مبروووووك يا بطل 🎉🥳"));
    const nameSpan = document.createElement('span');
    nameSpan.className = 'welcome-name';
    nameSpan.textContent = user.name;
    welcomeUser.appendChild(nameSpan);

    // تعديل المنطق: لو دخل المرة الثانية نسمح له بالخدش التفاعلي مجدداً مع بقاء هديته المضمونة والثابتة
    if (storageGet(storageKey(user))) {
        scratchInstruction.innerText = "شوف هديتك المحفوظة تاني يا بطل واخدش المستطيل! 🎁👇";
    } else {
        scratchInstruction.innerText = "امسح واخدش المستطيل الرمادي اللي تحت عشان تكشف عن هديتك! 👇";
    }

    revealed = false;

    setTimeout(() => {
        initScratchCard();
    }, 60);
}

btnCheck.addEventListener('click', handleCheck);
nameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleCheck();
});

// تفعيل زر الدخول عند الضغط على Enter في الكيبورد لتسهيل الاستخدام
document.getElementById('user-name').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        btnCheck.click();
    }
});

// ===== كارت الخدش الصارم بأبعاد ثابتة صلبة =====
function initScratchCard() {
    canvas.style.transition = "none";
    canvas.style.opacity = 1;
    canvas.style.display = "block";

    // تثبيت المقاييس صراحة لمنع الـ CSS أو الـ Flexbox من تصفير الحجم
    canvas.width = 280;
    canvas.height = 90;
    canvas.style.width = "280px";
    canvas.style.height = "90px";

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
    // إصلاح الخلل البرمجي لدعم اللمس المتعدد على شاشات الهواتف بذكاء
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const x = (clientX - rect.left) * (canvas.width / rect.width);
    const y = (clientY - rect.top) * (canvas.height / rect.height);
    
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2); 
    ctx.fill();
    checkScratchPercentage();
}

function checkScratchPercentage(force) {
    if (revealed) return;

    const now = Date.now();
    if (!force && now - lastCheck < 120) return;
    lastCheck = now;

    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let clear = 0;
    let total = 0;
    for (let i = 3; i < pixels.length; i += 64) {
        total++;
        if (pixels[i] === 0) clear++;
    }
    if (clearPixels / (pixels.length / 4) > 0.35) {
        isSaved = true;
        isDrawing = false;
        
        canvas.style.transition = "opacity 0.4s ease";
        canvas.style.opacity = 0;
        setTimeout(() => { canvas.style.display = "none"; }, 400);
        
        // حفظ الجائزة في ذاكرة المتصفح الثابتة لو لم تكن محفوظة من قبل
        localStorage.setItem(`gift_${normalizeArabic(currentUser.name)}`, currentGift);
        
        triggerLocalConfetti();
    }
}

function revealGift() {
    revealed = true;
    drawing = false;

    canvas.style.transition = "opacity 0.4s ease";
    canvas.style.opacity = 0;
    setTimeout(() => { canvas.style.display = "none"; }, 400);

    if (currentUser) storageSet(storageKey(currentUser), "1");
    triggerLocalConfetti();
}

function triggerLocalConfetti() {
    console.log("🎉 مبروك! تم كشف الهدية الثابتة.");
}

// ===== أحداث الـ Pointer Events =====
canvas.addEventListener('pointerdown', (e) => {
    if (revealed) return;
    drawing = true;
    canvas.setPointerCapture(e.pointerId);
    const pos = getPos(e);
    lastX = pos.x;
    lastY = pos.y;
    scratchLine(lastX, lastY, pos.x, pos.y);
});

canvas.addEventListener('pointermove', (e) => {
    if (!drawing || revealed) return;
    const pos = getPos(e);
    scratchLine(lastX, lastY, pos.x, pos.y);
    lastX = pos.x;
    lastY = pos.y;
    checkScratchPercentage(false);
});

canvas.addEventListener('pointerup', (e) => {
    if (!drawing) return;
    drawing = false;
    canvas.releasePointerCapture(e.pointerId);
    checkScratchPercentage(true);
});

canvas.addEventListener('pointercancel', () => {
    drawing = false;
});
