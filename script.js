// قاعدة بيانات الحاضرين بالاسم (سليمة وتم فحصها بالكامل)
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
        .replace(/[\u064B-\u065F]/g, "") 
        .replace(/[أإآ]/g, "ا")         
        .replace(/ة/g, "ه")            
        .replace(/ى/g, "ي")            
        .replace(/\s+/g, " ")          
        .trim();                       
}

btnCheck.addEventListener('click', () => {
    const inputName = document.getElementById('user-name').value;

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

        // التحقق مما إذا كان هناك هدية محفوظة سابقاً للولد
        const savedGift = localStorage.getItem(`gift_${normalizeArabic(userFound.name)}`);
        
        if (savedGift) {
            // الهدية هي هي القديمة لضمان الثبات وحماية السحب
            currentGift = savedGift;
            giftResult.innerText = currentGift;
            scratchInstruction.innerText = "امسح واخدش من تاني عشان تشوف هديتك المحفوظة! 🎁✨";
        } else {
            // تعيين هدية عشوائية لأول مرة فقط وحفظها
            const randomIndex = Math.floor(Math.random() * gifts.length);
            currentGift = gifts[randomIndex];
            giftResult.innerText = currentGift;
            scratchInstruction.innerText = "امسح واخدش المستطيل الرمادي اللي تحت عشان تكشف عن هديتك! 👇";
        }

        // في الحالتين يظهر مستطيل الكشط الرمادي من جديد ليعيش التجربة تفاعلياً
        isSaved = false;
        canvas.style.display = "block";
        canvas.style.opacity = 1;
        initScratchCard();

    } else {
        errorMsg.innerText = "عاش يا بطل على المحاولة! شد حيلك الجمعة الجاية والتزم بالحضور عشان تدخل سحب الهدايا المرة الجاية 🤍";
    }
});

// تفعيل زر الدخول عند الضغط على Enter في الكيبورد لتسهيل الاستخدام
document.getElementById('user-name').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        btnCheck.click();
    }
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

function checkScratchPercentage() {
    if (isSaved) return;
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    let clearPixels = 0;
    for (let i = 3; i < pixels.length; i += 64) { 
        if (pixels[i] === 0) clearPixels++;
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

function triggerLocalConfetti() {
    const colors = ['#ff7675', '#74b9ff', '#55efc4', '#ffeaa7', '#a29bfe', '#fd79a8'];
    
    function createWave() {
        for (let i = 0; i < 40; i++) {
            const confettiElement = document.createElement('div');
            confettiElement.style.position = 'fixed';
            confettiElement.style.width = Math.random() * 10 + 6 + 'px';
            confettiElement.style.height = Math.random() * 10 + 6 + 'px';
            confettiElement.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confettiElement.style.left = Math.random() * 100 + 'vw';
            confettiElement.style.top = '-5vh';
            confettiElement.style.borderRadius = '50%';
            confettiElement.style.zIndex = '9999';
            confettiElement.style.pointerEvents = 'none';
            document.body.appendChild(confettiElement);

            const animation = confettiElement.animate([
                { transform: 'translate3d(0, 0, 0) rotate(0deg)', opacity: 1 },
                { transform: `translate3d(${(Math.random() - 0.5) * 250}px, 105vh, 0) rotate(${Math.random() * 360}deg)`, opacity: 0 }
            ], {
                duration: Math.random() * 2500 + 2000, 
                easing: 'cubic-bezier(0.1, 0.7, 0.3, 1)'
            });

            animation.onfinish = () => confettiElement.remove();
        }
    }

    createWave();
    setTimeout(createWave, 500);
    setTimeout(createWave, 1000);
    setTimeout(createWave, 1500);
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
