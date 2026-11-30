// قاعدة بيانات الحاضرين بالاسم (سليمة وتم فحصها بالكامل)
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

// قائمة الجوائز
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
    const inputWords = cleanInput.split(" ");
    
    return allowedUsers.find(user => {
        const cleanDBName = normalizeArabic(user.name);
        const dbWords = cleanDBName.split(" ");
        
        if (inputWords[0] !== dbWords[0]) return false;

        if (inputWords.length >= 2) {
            return cleanDBName.includes(inputWords[1]) || cleanDBName.includes(cleanInput);
        }
        return cleanDBName.includes(cleanInput);
    });
}

// دالة رياضية عبقرية لتوليد هدية ثابتة ومستحيل تتغير للاسم حتى لو اتمسح الكاش أو دخل ملو متصفح خفي
function generateFixedGift(name) {
    const cleanName = normalizeArabic(name);
    let hash = 0;
    for (let i = 0; i < cleanName.length; i++) {
        hash = cleanName.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % gifts.length;
    return gifts[index];
}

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

function showGift(userFound) {
    errorMsg.innerText = "";
    currentUser = userFound;
    
    loginPage.classList.add('hidden');
    giftPage.classList.remove('hidden');
    
    welcomeUser.innerHTML = `مبروووووك يا بطل 🎉🥳 <br> <span style="font-size: 20px; display: block; margin-top: 8px; color: #0984e3;">يا ${userFound.name}</span>`;

    // الهدية ثابتة مبنية على معادلة الاسم الرياضية لحمايتها من التغير تماماً
    currentGift = generateFixedGift(userFound.name);
    giftResult.innerText = currentGift;
    scratchInstruction.innerText = "امسح واخدش المستطيل الرمادي اللي تحت عشان تكشف عن هديتك! 👇";

    isSaved = false;
    canvas.style.display = "block";
    canvas.style.opacity = 1;
    initScratchCard();
}

document.getElementById('user-name').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') btnCheck.click();
});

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

function scratch(e) {
    if (!isDrawing || isSaved) return;
    e.preventDefault(); 
    const rect = canvas.getBoundingClientRect();
    
    // إصلاح صارم وجذري لقراءة اللمس على الموبايل
    const clientX = (e.touches && e.touches.length > 0) ? e.touches[0].clientX : e.clientX;
    const clientY = (e.touches && e.touches.length > 0) ? e.touches[0].clientY : e.clientY;
    
    const x = (clientX - rect.left) * (canvas.width / rect.width);
    const y = (clientY - rect.top) * (canvas.height / rect.height);
    
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 35, 0, Math.PI * 2); 
    ctx.fill();
    checkScratchPercentage();
}

function checkScratchPercentage() {
    if (isSaved) return;
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    let clearPixels = 0;
    for (let i = 3; i < pixels.length; i += 32) { 
        if (pixels[i] === 0) clearPixels++;
    }
    if (clearPixels / (pixels.length / 4) > 0.15) {
        isSaved = true;
        isDrawing = false;
        
        canvas.style.transition = "opacity 0.3s ease";
        canvas.style.opacity = 0;
        setTimeout(() => { canvas.style.display = "none"; }, 300);
        
        triggerLocalConfetti();
    }
}

// دالة قصاصات ورقية كلاسيكية تعتمد على الـ CSS Animation ومجربة وآمنة لكل الهواتف
function triggerLocalConfetti() {
    const colors = ['#ff7675', '#74b9ff', '#55efc4', '#ffeaa7', '#a29bfe', '#fd79a8'];
    
    // إضافة كود ستايل متحرك مؤقت في الصفحة لحركة سقوط القصاصات بسلاسة
    if (!document.getElementById('confetti-styles')) {
        const style = document.createElement('style');
        style.id = 'confetti-styles';
        style.innerHTML = `
            @keyframes fall {
                0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
                100% { transform: translateY(105vh) rotate(360deg); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }

    for (let i = 0; i < 60; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = Math.random() * 8 + 6 + 'px';
        confettiElementHeight = Math.random() * 8 + 6 + 'px';
        confetti.style.height = confettiElementHeight;
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-20px';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '1px';
        confetti.style.zIndex = '99999';
        confetti.style.pointerEvents = 'none';
        
        // استخدام أنميشن الـ CSS لضمان عملها بقوة على كرت شاشة الموبايل واللاب توب
        confetti.style.animation = `fall ${Math.random() * 2 + 1.5}s linear forwards`;
        
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 3500);
    }
}

canvas.addEventListener('mousedown', (e) => { isDrawing = true; scratch(e); });
canvas.addEventListener('mousemove', scratch);
window.addEventListener('mouseup', () => { isDrawing = false; });

canvas.addEventListener('touchstart', (e) => { isDrawing = true; scratch(e); }, { passive: false });
canvas.addEventListener('touchmove', scratch, { passive: false });
window.addEventListener('touchend', () => { isDrawing = false; });

btnLogout.addEventListener('click', () => {
    document.getElementById('user-name').value = "";
    currentUser = null;
    currentGift = "";
    isDrawing = false;
    isSaved = false;
    giftPage.classList.add('hidden');
    loginPage.classList.remove('hidden');
});
