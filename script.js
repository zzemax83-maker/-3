// قاعدة بيانات الأسئلة
const questions = [
    {q:"من هو الهداف التاريخي لدوري أبطال أوروبا؟", options:["ميسي","كريستيانو رونالدو","ليفاندوفسكي","بنزيما"], answer:"كريستيانو رونالدو"},
    {q:"أي منتخب فاز بكأس العالم 2018؟", options:["فرنسا","البرازيل","ألمانيا","إسبانيا"], answer:"فرنسا"},
    {q:"من هو أكثر لاعب فاز بالكرة الذهبية؟", options:["رونالدو","ميسي","زيدان","مودريتش"], answer:"ميسi"},
    {q:"من فاز بدوري أبطال أوروبا 2022؟", options:["ليفربول","ريال مدريد","مانشستر سيتي","بايرن ميونخ"], answer:"ريال مدريد"},
    {q:"أي منتخب فاز بأول كأس عالم 1930؟", options:["الأرجنتين","أوروجواي","إيطاليا","البرازيل"], answer:"أوروجواي"},
    {q:"من هو الهداف التاريخي لكأس العالم؟", options:["كلوزه","رونالدو الظاهرة","بيليه","مارادونا"], answer:"كلوزه"},
    {q:"من فاز بكأس الأمم الإفريقية 2021؟", options:["مصر","السنغال","الجزائر","الكاميرون"], answer:"السنغال"},
    {q:"أي فريق إنجليزي يلقب بالشياطين الحمر؟", options:["ليفربول","مانشستر يونايتد","آرسنال","تشيلسي"], answer:"مانشستر يونايتد"},
    {q:"كم عدد لاعبي كرة القدم داخل الملعب لكل فريق؟", options:["9","10","11","12"], answer:"11"},
    {q:"من فاز بالكرة الذهبية 2007؟", options:["كاكا","رونالدo","ميسي","رونالدينيو"], answer:"كاكا"},
    {q:"أين أقيمت كأس العالم 2014؟", options:["ألمانيا","جنوب إفريقيا","البرازيل","روسيا"], answer:"البرازيل"},
    {q:"من هو أول منتخب إفريقي يصل نصف نهائي كأس العالم؟", options:["مصر","السنغال","المغرب","الكamيرون"], answer:"المغرب"},
    {q:"من هو النادي الأكثر تتويجًا بدوري أبطال أوروبا؟", options:["برشلونة","ريال مدريد","ميلان","ليفربول"], answer:"ريال مدريد"},
    {q:"من هو هداف كأس العالم 2022؟", options:["مبابي","ميسي","رونالدو","هالاند"], answer:"مبابي"},
    {q:"كم عدد بطولات كأس العالم التي فازت بها البرازيل؟", options:["4","5","6","3"], answer:"5"},
    {q:"من هو اللاعب المصري الذي يلعب في ليفربول؟", options:["النني","صلاح","مرموش","فتحي"], answer:"صلاح"},
    {q:"من فاز بالكرة الذهبية 2018؟", options:["مودريتش","رونالدو","ميسي","صلاح"], answer:"مودريتش"},
    {q:"أي منتخب استضاف كأس العالم 2006؟", options:["فرنسا","إيطاليا","ألمانيا","إسبانيا"], answer:"ألمانيا"},
    {q:"من هو المدرب الحالي لمانشستر سيتي (2025)؟", options:["غوارديولا","أنشيلوتي","كلوب","مورينيو"], answer:"غوارديولا"},
    {q:"من هو أكثر منتخب فاز بكأس الأمم الإفريقية؟", options:["مصر","الكاميرون","الجزائر","نيجيريا"], answer:"مصر"},
    {q:"أي نادٍ إنجليزي يلقب بالبلوز؟", options:["تشيلسي","مانشستر سيتي","ليفربول","آرسنال"], answer:"تشيلسي"},
    {q:"من هو اللاعب الذي لقب بالظاهرة؟", options:["رونالدو البرازيلي","روماريو","رونالدينيو","بيليه"], answer:"رونالدو البرازيلي"},
    {q:"من هو الهداف التاريخي لريال مدريد؟", options:["ميسي","كريستيانو رونالدo","بنزيما","راؤول"], answer:"كريستيانو رونالدو"},
    {q:"من هو النادي الأكثر فوزًا بالدوري الإنجليزي؟", options:["ليفربول","آرسنال","مانشستر يونايتد","تشيلسي"], answer:"مانشستر يونايتد"},
    {q:"من هو الهداف التاريخي لبرشلونة؟", options:["رونالدينيو","سواريز","ميسي","إيتو"], answer:"ميسي"},
    {q:"أي منتخب فاز بكأس العالم 2010؟", options:["إسبانيا","هولندا","ألمانيا","إيطاليا"], answer:"إسبانيا"},
    {q:"من هو الحارس الذي حصل على جائزة أفضل حارس في مونديال 2022؟", options:["كورتوا","مارتينيز","لوريس","نوير"], answer:"مارتينيز"},
    {q:"من هو النادي الأكثر تتويجًا بالدوري الإسباني؟", options:["برشلونة","ريال مدريد","أتلتيكو مدريد","فالنسيا"], answer:"ريال مدريد"},
    {q:"من هو اللاعب العربي الذي لعب لفيورنتينا وروما؟", options:["مرموش","محمد صلاح","رياض محرز","النني"], answer:"محمد صلاح"},
    {q:"أي منتخب فاز بكأس العالم 2002؟", options:["البرازيل","ألمانيا","إيطاليا","الأرجنتين"], answer:"البرازيل"},
    {q:"من هو اللاعب الذي سجل هدف الفوز لإسبانيا في نهائي 2010؟", options:["إنييستا","تشافي","تورes","فيا"], answer:"إنييستا"},
    {q:"أي منتخب أحرز لقب يورo 2016؟", options:["إسبانيا","البرتغال","فرنسا","إيطاليا"], answer:"البرتغال"},
    {q:"من هو الهداف التاريخي للدوري الإنجليزي الممتاز؟", options:["روني","آلان شيرار","هاري كين","أوين"], answer:"آلان شيرار"},
    {q:"من هو اللاعب الذي سجل هاتريك في نهائي كأس العالم 2022؟", options:["مبابي","ميسي","جيرو","دي ماريا"], answer:"مبابي"},
    {q:"كم مرة فازت الأرجنتين بكأس العالم؟", options:["2","3","4","5"], answer:"3"},
    {q:"من هو اللاعب الذي لقب بالملك؟", options:["بيليه","مارادونا","زيدان","ميسي"], answer:"بيليه"},
    {q:"من فاز بدوري أبطال أوروبا 2019؟", options:["ليفربول","توتنهام","برشلونة","ريال مدريد"], answer:"ليفربول"},
    {q:"أي منتخب عربي فاز بكأس آسيا 2019؟", options:["قطر","السعودية","الإمارات","العراق"], answer:"قطر"},
    {q:"من هو اللاعب الذي سجل أكثر أهداف في تاريخ اليورo؟", options:["رونالدو","بلاتيني","ميسي","إبراهيموفيتش"], answer:"رونالدو"},
    {q:"من هو النادي الإيطالي الذي يلقب بالسيدة العجوز؟", options:["ميلان","يوفنتوس","إنتر","نابولي"], answer:"يوفنتوس"},
    {q:"من هو اللاعب الذي قاد فرنسا للفوز بكأس العالم 1998؟", options:["زيدان","هنري","بلان","فييرا"], answer:"زيدان"},
    {q:"من فاز بالكرة الذهبية 2021؟", options:["ليفاندوفسكي","ميسي","بنزيما","صلاح"], answer:"ميسي"},
    {q:"أي منتخب فاز بكأس العالم 2006؟", options:["فرنسا","إيطاليا","ألمانيا","البرازيل"], answer:"إيطاليا"},
    {q:"من هو اللاعب المصري الذي يلعب في آينتراخت فرانكفورت؟", options:["صلاح","مرموش","النني","حجازي"], answer:"مرموش"},
    {q:"أي منتخب يلقب بالأزرق السماوي؟", options:["إيطاليا","الأرجنتين","أوروجواي","فرنسا"], answer:"أوروجواي"},
    {q:"من هو الهداف التاريخي لمنتخب مصر؟", options:["حسام حسن","صلاح","زيدان المصري","أبو تريكة"], answer:"حسام حسن"},
    {q:"من هو النادي الأكثر فوزًا بكأس السوبر الأوروبي؟", options:["ريال مدريد","برشلونة","ميلان","ليفربول"], answer:"برشلونة"},
    {q:"أي منتخب فاز بكأس العالم 1994؟", options:["الأرجنتين","البرازيل","ألمانيا","إيطاليا"], answer:"البرازيل"},
    {q:"من هو اللاعب البرتغالي الذي سجل في نهائي يورo 2016؟", options:["رونالدو","إيدر","كواريزما","ناني"], answer:"إيدر"},
    {q:"من هو النادي الفرنسي الذي يلقب بالباريسي؟", options:["مارسيليa","ليون","باريس سان جيرمان","ليل"], answer:"باريس سان جيرمان"},
    {q:"كم مرة فاز ريال مدريد بدوري الأبطال حتى 2023؟", options:["13","14","15","16"], answer:"14"},
    {q:"من هو الحارس الذي حصل على أفضل حارس في العالم 2019؟", options:["أليسون","نوير","كورتوا","أوبلاك"], answer:"أليسون"},
    {q:"أي منتخب فاز بكأس العالم 1986؟", options:["الأرجنتين","إيطاليا","ألمانيا","البرازيل"], answer:"الأرجنتين"},
    {q:"من هو اللاعب الذي لقب بالفرعون المصري؟", options:["مرموش","صلاح","النني","حجازي"], answer:"صلاح"},
    {q:"من فاز بكوبا أمريكا 2021؟", options:["البرازيل","الأرجنتين","تشيلي","كولومبيا"], answer:"الأرجنتين"},
    {q:"من هو اللاعب الذي فاز بالكرة الذهبية 2005؟", options:["رونالدينيو","ميسي","كاكا","رونالدo"], answer:"رونالدينيو"},
    {q:"من هو المدرب الذي قاد ريال مدريد لثلاثية الأبطال 2016-2018؟", options:["مورينيو","زيدان","أنشيلوتي","بينيتز"], answer:"زيدان"},
    {q:"أي منتخب فاز بيورo 2004؟", options:["إسبانيا","إيطاليا","اليونان","البرتغال"], answer:"اليونان"},
    {q:"من هو اللاعب الذي سجل أكثر من 800 هدف في مسيرته؟", options:["ميسي","رونالدo","بيليه","مارادونا"], answer:"رونالدو"},
    {q:"من هو النادي الألماني الأكثر فوزًا بالبوندسليغا؟", options:["دورتموند","بايرن ميونخ","هامبورغ","لايبزيغ"], answer:"بايرن ميونخ"},
    {q:"من هو اللاعب الفرنسي الذي فاز بالكرة الذهبية 2022؟", options:["جريزمان","بنزيما","مبابي","بوجبا"], answer:"بنزيما"},
    {q:"من فاز بدوري أبطال أوروبا 2020؟", options:["بايرن ميونخ","باريس","ريال مدريد","يوفنتوس"], answer:"بايرن ميونخ"},
    {q:"أي منتخب فاز بأول نسخة من كأس الأمم الإفريقية 1957؟", options:["مصر","السودان","إثيوبيا","غانا"], answer:"مصر"},
    {q:"من هو اللاعب الذي سجل أسرع هدف في كأس العالم؟", options:["هاكان شوكور","صلاح","بيليه","زيدان"], answer:"هاكان شوكور"},
    {q:"من هو اللاعب الذي لقب بالساحر البرازيلي؟", options:["بيليه","رونالدينيو","كافو","ريفالدو"], answer:"رونالدينيو"},
    {q:"أي منتخب فاز بكأس العالم 1970؟", options:["ألمانيا","الأرجنتين","البرازيل","إيطاليا"], answer:"البرازيل"},
    {q:"من هو اللاعب الذي سجل هدف القرن في 1986؟", options:["ميسي","مارادونا","رونالدo","كاكا"], answer:"مارادونا"},
    {q:"أي فريق فاز بالدوري المصري 2023؟", options:["الأهلي","الزمالك","بيراميدز","المقاولون"], answer:"الأهli"},
    {q:"من هو اللاعب الذي يلقب بالدون؟", options:["رونالدo","ميسي","نيمار","زيدان"], answer:"رونالدو"},
    {q:"من هو أكثر لاعب سجل أهدافًا دولية؟", options:["رونالدo","ميسi","بيليه","علي دائي"], answer:"رونالدو"},
    {q:"من فاز بكأس العالم 1998؟", options:["فرنسا","إيطاليا","ألمانيا","الأرجنتين"], answer:"فرنسا"},
    {q:"من هو النادي الأكثر تتويجًا بكأس مصر؟", options:["الأهلي","الزمالك","الإسماعيلي","المقاولون"], answer:"الزمالك"},
    {q:"من هو اللاعب الذي سجل أكثر أهداف في الكلاسيكو؟", options:["رونالدo","ميسi","راؤول","بنزيما"], answer:"ميسي"},
    {q:"من هو المدرب الحالي لريال مدريد (2025)؟", options:["زيدان","أنشيلوتي","مورينيو","لوبيتيغي"], answer:"أنشيلوتي"},
    {q:"من هو اللاعب الذي سجل هدف الفوز في نهائي دوري أبطال 2014؟", options:["بيل","راموس","رونالدo","دي ماريا"], answer:"بيل"},
    {q:"أي منتخب فاز بكأس إفريقيا 2019؟", options:["مصر","الجزائر","السنغال","نيجيريا"], answer:"الجزائر"},
    {q:"من هو اللاعب الذي لعب لبرشلونة وباريس سان جيرمان؟", options:["ميسي","نيمار","سواريز","رونالدينيو"], answer:"نيمار"},
    {q:"من هو النادي الأكثر فوزًا بالدوري الفرنسي؟", options:["ليون","مارسيليا","باريس سان جيرمان","سانت إيتيان"], answer:"سانت إيتيان"},
    {q:"من هو اللاعب الهولندي الذي لقب بالطائر؟", options:["كرويف","روبين","بيركامب","فان نيستلروي"], answer:"كرويف"},
    {q:"من هو اللاعب الذي سجل هاتريك في مانشستر يونايتد بدوري الأبطال 2003؟", options:["رونالدو البرازيلي","رونالدو البرتغالي","راؤول","زيدان"], answer:"رونالدو البرازيلي"},
    {q:"من هو النادي الإنجليزي الذي فاز بدوري الأبطال 2021؟", options:["تشيلسي","سيتي","ليفربول","آرسنال"], answer:"تشيلسي"},
    {q:"أي منتخب فاز بكأس العالم 2014؟", options:["ألمانيا","الأرجنتين","البرازيل","هولندا"], answer:"ألمانيا"},
    {q:"من هو الهداف التاريخي لليفربول؟", options:["صلاح","إيان راش","جيرارد","توريس"], answer:"إيان راش"},
    {q:"من هو اللاعب الذي لقب بالمايسترو الإيطالي؟", options:["بيرلو","مالديني","توتي","ديل بييرo"], answer:"بيرلو"},
    {q:"من هو المنتخب الذي فاز بكأس القارات 2013؟", options:["إسبانيا","البرازيل","الأرجنتين","إيطاليا"], answer:"البرازيل"},
    {q:"من هو الحارس الذي لقب بالقديس؟", options:["كاسياس","نوير","بوفون","تشيك"], answer:"كاسياس"},
    {q:"من هو اللاعب الذي لقب بالساحر المصري؟", options:["أبو تريكة","صلاح","حسام حسن","زيدان"], answer:"أبو تريكة"},
    {q:"أي منتخب يلقب بالسامبا؟", options:["البرازيل","الأرجنتين","إسبانيا","البرتغال"], answer:"البرازيل"},
    {q:"من هو اللاعب الذي سجل هدف القرن في ليفربول 2005؟", options:["جيرارد","صلاح","كراوتش","توريس"], answer:"جيرارد"},
    {q:"أي منتخب فاز بكأس العالم 1966؟", options:["إنجلترا","ألمانيا","البرازيل","إيطاليا"], answer:"إنجلترا"},
    {q:"من هو اللاعب الذي فاز بالكرة الذهبية 1997؟", options:["رونالدو البرازيلي","زيدان","مالديني","باتيستوتا"], answer:"رونالدو البرازيلي"},
    {q:"أي منتخب يلقب بالأولاد؟", options:["نيجيريا","غانا","جنوب إفريقيا","المغرب"], answer:"جنوب إفريقيا"},
    {q:"من هو اللاعب الذي سجل الهدف الذهبي لفرنسا في يورo 2000؟", options:["تريزيغيه","زيدan","هنري","بلان"], answer:"تريزيغيه"}
];

// متغيرات اللعبة
let currentQuestionIndex = 0;
let currentLevel = 1;
let selectedQuestions = [];
let usedQuestions = new Set();
let fiftyFiftyUsed = false;
let askAudienceUsed = false;
const prizes = [
    "100 جنيه", "200 جنيه", "300 جنيه", "500 جنيه", "1,000 جنيه",
    "2,000 جنيه", "4,000 جنيه", "8,000 جنيه", "16,000 جنيه", "32,000 جنيه",
    "64,000 جنيه", "125,000 جنيه", "250,000 جنيه", "500,000 جنيه", "1,000,000 جنيه"
];

// عناصر DOM
const questionElement = document.getElementById('question');
const optionA = document.getElementById('optionA');
const optionB = document.getElementById('optionB');
const optionC = document.getElementById('optionC');
const optionD = document.getElementById('optionD');
const currentLevelElement = document.getElementById('currentLevel');
const currentPrizeElement = document.getElementById('currentPrize');
const progressElement = document.getElementById('progress');
const restartBtn = document.getElementById('restart');
const fiftyFiftyBtn = document.getElementById('fiftyFiftyBtn');
const askAudienceBtn = document.getElementById('askAudienceBtn');

// تهيئة اللعبة
function initGame() {
    currentLevel = 1;
    currentQuestionIndex = 0;
    fiftyFiftyUsed = false;
    askAudienceUsed = false;
    usedQuestions.clear();
    
    // إعادة تعيين أزرار المساعدة
    fiftyFiftyBtn.classList.remove('used');
    askAudienceBtn.classList.remove('used');
    
    // إخفاء زر إعادة اللعبة
    restartBtn.style.display = 'none';
    
    // إعداد الأسئلة
    prepareQuestions();
    
    // تحديث واجهة المستخدم
    updateLevelDisplay();
    showQuestion();
}

// تحضير الأسئلة بشكل عشوائي
function prepareQuestions() {
    selectedQuestions = [];
    const questionPool = [...questions];
    
    // نضمن أن لدينا 15 سؤالاً على الأقل
    while (selectedQuestions.length < 15 && questionPool.length > 0) {
        const randomIndex = Math.floor(Math.random() * questionPool.length);
        const question = questionPool.splice(randomIndex, 1)[0];
        
        // نتأكد من عدم تكرار الأسئلة
        if (!usedQuestions.has(question.q)) {
            selectedQuestions.push(question);
            usedQuestions.add(question.q);
        }
    }
    
    // إذا لم يكن لدينا أسئلة كافية، نعيد استخدام بعضها
    while (selectedQuestions.length < 15) {
        const randomIndex = Math.floor(Math.random() * questions.length);
        const question = questions[randomIndex];
        if (!selectedQuestions.includes(question)) {
            selectedQuestions.push(question);
        }
    }
}

// عرض السؤال الحالي
function showQuestion() {
    if (currentQuestionIndex >= selectedQuestions.length) {
        endGame(true);
        return;
    }
    
    const currentQuestion = selectedQuestions[currentQuestionIndex];
    questionElement.textContent = currentQuestion.q;
    
    // تعيين خيارات الإجابة
    optionA.textContent = currentQuestion.options[0];
    optionB.textContent = currentQuestion.options[1];
    optionC.textContent = currentQuestion.options[2];
    optionD.textContent = currentQuestion.options[3];
    
    // إعادة تعيين خيارات الإجابة
    [optionA, optionB, optionC, optionD].forEach(option => {
        option.disabled = false;
        option.classList.remove('correct', 'wrong');
        option.style.visibility = 'visible';
        option.style.opacity = '1';
    });
}

// تحديث عرض المستوى الحالي
function updateLevelDisplay() {
    currentLevelElement.textContent = currentLevel;
    currentPrizeElement.textContent = prizes[currentLevel - 1];
    progressElement.style.width = `${(currentLevel / 15) * 100}%`;
}

// التحقق من الإجابة
function checkAnswer(selectedOption) {
    const currentQuestion = selectedQuestions[currentQuestionIndex];
    const selectedAnswer = selectedOption.textContent;
    
    // تعطيل جميع الخيارات بعد الاختيار
    [optionA, optionB, optionC, optionD].forEach(option => {
        option.disabled = true;
    });
    
    if (selectedAnswer === currentQuestion.answer) {
        // إجابة صحيحة
        selectedOption.classList.add('correct');
        
        setTimeout(() => {
            currentLevel++;
            currentQuestionIndex++;
            
            if (currentLevel > 15) {
                endGame(true);
            } else {
                updateLevelDisplay();
                showQuestion();
            }
        }, 1500);
    } else {
        // إجابة خاطئة
        selectedOption.classList.add('wrong');
        
        // إظهار الإجابة الصحيحة
        [optionA, optionB, optionC, optionD].forEach(option => {
            if (option.textContent === currentQuestion.answer) {
                option.classList.add('correct');
            }
        });
        
        setTimeout(() => {
            endGame(false);
        }, 2000);
    }
}

// إنهاء اللعبة
function endGame(isWinner) {
    if (isWinner) {
        alert(`مبروك! فزت بـ ${prizes[14]}!`);
    } else {
        alert(`للأسف، إجابتك خاطئة. اللعبة انتهت.`);
    }
    
    // إظهار زر إعادة اللعبة
    restartBtn.style.display = 'block';
}

// خاصية 50:50
function useFiftyFifty() {
    if (fiftyFiftyUsed) return;
    
    fiftyFiftyUsed = true;
    fiftyFiftyBtn.classList.add('used');
    
    const currentQuestion = selectedQuestions[currentQuestionIndex];
    const correctAnswer = currentQuestion.answer;
    const options = [
        optionA.textContent,
        optionB.textContent, 
        optionC.textContent,
        optionD.textContent
    ];
    
    // إزالة إجابتين خاطئتين عشوائياً
    let wrongOptions = options.filter(option => option !== correctAnswer);
    wrongOptions = wrongOptions.sort(() => 0.5 - Math.random()).slice(0, 2);
    
    [optionA, optionB, optionC, optionD].forEach(option => {
        if (wrongOptions.includes(option.textContent)) {
            option.style.visibility = 'hidden';
        }
    });
}

// خاصية مساعدة الجمهور
function useAskAudience() {
    if (askAudienceUsed) return;
    
    askAudienceUsed = true;
    askAudienceBtn.classList.add('used');
    
    const currentQuestion = selectedQuestions[currentQuestionIndex];
    const correctAnswer = currentQuestion.answer;
    
    // محاكاة تصويت الجمهور (70% للإجابة الصحيحة)
    alert(`تصويت الجمهور:\n${correctAnswer}: 70%\nالباقي موزع على الإجابات الأخرى`);
}

// إضافة مستمعي الأحداث
optionA.addEventListener('click', () => checkAnswer(optionA));
optionB.addEventListener('click', () => checkAnswer(optionB));
optionC.addEventListener('click', () => checkAnswer(optionC));
optionD.addEventListener('click', () => checkAnswer(optionD));
fiftyFiftyBtn.addEventListener('click', useFiftyFifty);
askAudienceBtn.addEventListener('click', useAskAudience);
restartBtn.addEventListener('click', initGame);

// بدء اللعبة عند تحميل الصفحة
window.addEventListener('load', initGame);