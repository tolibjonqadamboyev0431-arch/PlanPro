// Kunlar va dars jadvali
const days = ['dushanba', 'seshanba', 'chorshanba', 'payshanba', 'juma', 'shanba'];

const dayNames = {
    dushanba: 'DUSHANBA, 1-dek',
    seshanba: 'SESHANBA, 2-dek',
    chorshanba: 'CHORSHANBA, 3-dek',
    payshanba: 'PAYSHANBA, 4-dek',
    juma: 'JUMA, 5-dek',
    shanba: 'SHANBA, 6-dek'
};

const schedule = {
    dushanba: [
        { time: '9:20-10:05', subject: 'Kielajak soati' },
        { time: '10:10-10:55', subject: 'Adabiyot' },
        { time: '11:05-11:50', subject: 'Biologiya' },
        { time: '11:05-11:50', subject: 'Onatili' },
        { time: '11:55-12:40', subject: 'Informatika' },
        { time: '12:45-13:30', subject: 'Algebra' },
        { time: '15:00-16:30', subject: 'Matematika togaragi', isCircle: true, homework: 'Topshiriqlarni bajarish' }
    ],
    seshanba: [
        { time: '9:20-10:05', subject: 'Kimyo' },
        { time: '10:10-10:55', subject: 'Huquq' },
        { time: '10:10-10:55', subject: 'Jismoniy madaniyat' },
        { time: '11:05-11:50', subject: 'Geometriya' },
        { time: '11:55-12:40', subject: 'Fizika' },
        { time: '12:45-13:30', subject: 'Ingliz tili' },
        { time: '16:00-18:00', subject: 'Dasturlash togaragi', isCircle: true, homework: 'Loyihani davom ettirish' }
    ],
    chorshanba: [
        { time: '9:20-10:05', subject: 'Ona tili' },
        { time: '10:10-10:55', subject: 'Qoraqalpoq tili' },
        { time: '10:10-10:25', subject: 'OQ tarixi' },
        { time: '11:05-11:30', subject: 'Informatika' },
        { time: '11:55-12:40', subject: 'Algebra' },
        { time: '12:45-13:30', subject: 'Rustil (n)' },
        { time: '15:00-16:30', subject: 'Matematika togaragi', isCircle: true, homework: 'Topshiriqlarni bajarish' }
    ],
    payshanba: [
        { time: '9:20-10:05', subject: 'Adabiyot' },
        { time: '10:10-10:55', subject: 'Tarbiya' },
        { time: '10:10-10:55', subject: 'Jismoniy madaniyat' },
        { time: '11:05-11:50', subject: 'Ingliz tili' },
        { time: '11:55-12:40', subject: 'Geografiya' },
        { time: '12:45-13:30', subject: 'Ozb tarix' },
        { time: '16:00-18:00', subject: 'Dasturlash togaragi', isCircle: true, homework: 'Loyihani davom ettirish' }
    ],
    juma: [
        { time: '9:20-10:05', subject: 'Kimyo' },
        { time: '10:10-10:55', subject: 'Huquq' },
        { time: '10:10-10:55', subject: 'Texnologiya' },
        { time: '11:05-11:50', subject: 'Geometriya' },
        { time: '11:55-12:40', subject: 'Fizika' },
        { time: '15:00-16:30', subject: 'Matematika togaragi', isCircle: true, homework: 'Topshiriqlarni bajarish' }
    ],
    shanba: [
        { time: '9:20-10:05', subject: 'Umumjahon tarixi' },
        { time: '10:10-10:55', subject: 'Biologiya' },
        { time: '10:10-10:55', subject: 'Algebra' },
        { time: '11:05-11:50', subject: 'Ingliz tili' },
        { time: '11:55-12:40', subject: 'OQ savod xatligi' },
        { time: '12:45-13:30', subject: 'Rustil (n)' },
        { time: '16:00-18:00', subject: 'Dasturlash togaragi', isCircle: true, homework: 'Loyihani davom ettirish' }
    ]
};

// Global o'zgaruvchilar
let selectedDay = '';
let tasks = {};

// Sahifalar o'rtasida o'tish
function goToSection(sectionNumber) {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById('section' + sectionNumber).classList.add('active');

    // Section 2 ga o'tganda dars jadvalini yuklash
    if (sectionNumber === 2) {
        loadSchedule();
    }

    // Section 3 ga o'tganda vazifalarni yuklash
    if (sectionNumber === 3) {
        loadTasksSection();
    }
}

// Dars jadvalini yuklash
function loadSchedule() {
    const scheduleGrid = document.getElementById('scheduleGrid');
    scheduleGrid.innerHTML = '';

    days.forEach(day => {
        const dayCard = document.createElement('div');
        dayCard.className = 'day-card';

        let lessonsHTML = '';
        schedule[day].forEach(lesson => {
            const circleClass = lesson.isCircle ? 'circle' : '';
            const circleBadge = lesson.isCircle ? '<span class="circle-badge">Togarak</span>' : '';

            lessonsHTML += `
                <div class="lesson-item ${circleClass}">
                    <div class="lesson-time">${lesson.time}</div>
                    <div class="lesson-subject">${lesson.subject}</div>
                    ${lesson.homework ? `<div class="lesson-homework">📝 ${lesson.homework}</div>` : ''}
                    ${lesson.note ? `<div class="lesson-note">📌 ${lesson.note}</div>` : ''}
                    ${circleBadge}
                </div>
            `;
        });

        dayCard.innerHTML = `
            <div class="day-header">
                <div class="day-name">${dayNames[day]}</div>
                <div class="day-count">${schedule[day].length} dars</div>
            </div>
            <div class="lessons-list">
                ${lessonsHTML}
            </div>
        `;

        scheduleGrid.appendChild(dayCard);
    });
}

// Vazifalar bo'limini yuklash
function loadTasksSection() {
    // Vazifalarni yaratish (agar mavjud bo'lmasa)
    if (Object.keys(tasks).length === 0) {
        days.forEach(day => {
            tasks[day] = schedule[day].map((lesson, index) => ({
                ...lesson,
                id: `${day}-${index}`,
                completed: false
            }));
        });
    }

    // Bugungi kunni aniqlash
    if (!selectedDay) {
        const today = new Date().getDay();
        const dayIndex = today === 0 ? 5 : today - 1;
        selectedDay = days[dayIndex];
    }

    // Kun tanlash tugmalarini yaratish
    const daySelector = document.getElementById('daySelector');
    daySelector.innerHTML = '';

    days.forEach(day => {
        const progress = getDayProgress(day);
        const btn = document.createElement('button');
        btn.className = 'day-btn' + (day === selectedDay ? ' active' : '');
        btn.innerHTML = `
            ${dayNames[day].split(',')[0]}
            <div class="day-progress">${progress}%</div>
        `;
        btn.onclick = () => selectDay(day);
        daySelector.appendChild(btn);
    });

    // Tanlangan kunning vazifalarini ko'rsatish
    showDayTasks();
}

// Kunni tanlash
function selectDay(day) {
    selectedDay = day;

    // Tugmalarni yangilash
    document.querySelectorAll('.day-btn').forEach((btn, index) => {
        if (days[index] === day) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Vazifalarni ko'rsatish
    showDayTasks();
}

// Tanlangan kunning vazifalarini ko'rsatish
function showDayTasks() {
    const tasksContainer = document.getElementById('tasksContainer');
    const dayTasks = tasks[selectedDay];
    const completed = dayTasks.filter(t => t.completed).length;

    let tasksHTML = '';
    dayTasks.forEach(task => {
        const completedClass = task.completed ? 'completed' : '';
        const circleClass = task.isCircle ? 'circle' : '';
        const circleBadge = task.isCircle ? '<span class="circle-badge">Togarak</span>' : '';

        tasksHTML += `
            <div class="task-item ${completedClass} ${circleClass}" onclick="toggleTask('${task.id}')">
                <div class="task-checkbox"></div>
                <div class="task-content">
                    <div class="task-header">
                        <span class="task-time">${task.time}</span>
                        <span class="task-subject">${task.subject}</span>
                        ${circleBadge}
                    </div>
                    ${task.homework ? `<div class="task-homework">📝 ${task.homework}</div>` : ''}
                    ${task.note ? `<div class="task-note">📌 ${task.note}</div>` : ''}
                </div>
            </div>
        `;
    });

    tasksContainer.innerHTML = `
        <div class="tasks-header">
            <div class="tasks-title">${dayNames[selectedDay]}</div>
            <div class="progress-info">
                <div class="progress-label">Bajarilgan</div>
                <div class="progress-number">${completed}/${dayTasks.length}</div>
            </div>
        </div>
        <div class="tasks-list">
            ${tasksHTML}
        </div>
    `;
}

// Vazifani bajarildi/bajarilmadi deb belgilash
function toggleTask(taskId) {
    tasks[selectedDay] = tasks[selectedDay].map(task => {
        if (task.id === taskId) {
            return { ...task, completed: !task.completed };
        }
        return task;
    });

    showDayTasks();

    // Kun tugmasidagi progress ni yangilash
    const dayIndex = days.indexOf(selectedDay);
    const progress = getDayProgress(selectedDay);
    const dayBtns = document.querySelectorAll('.day-btn');
    if (dayBtns[dayIndex]) {
        const progressDiv = dayBtns[dayIndex].querySelector('.day-progress');
        if (progressDiv) {
            progressDiv.textContent = progress + '%';
        }
    }
}

// Kun uchun progress hisoblash
function getDayProgress(day) {
    if (!tasks[day]) return 0;
    const dayTasks = tasks[day];
    const completed = dayTasks.filter(t => t.completed).length;
    return dayTasks.length > 0 ? Math.round((completed / dayTasks.length) * 100) : 0;
}

// Sahifa yuklanganda
document.addEventListener('DOMContentLoaded', function () {
    console.log('Sayt yuklandi!');
});
// 4-bolim: Kundalik Tartiblar
let routines = [
    { id: 'routine-1', text: 'Ertalab uyg’onish va 10 daqiqa stretching', completed: false },
    { id: 'routine-2', text: 'Nonushta qilish', completed: false },
    { id: 'routine-3', text: 'Darslarni qayta ko‘rib chiqish', completed: false },
    { id: 'routine-4', text: 'Mashq qilish yoki sport bilan shug‘ullanish', completed: false },
    { id: 'routine-5', text: 'Kitob o‘qish yoki yangi bilim olish', completed: false },
    { id: 'routine-6', text: 'Uy vazifalarini bajarish', completed: false },
    { id: 'routine-7', text: 'Kechki ovqat va dam olish', completed: false },
];

// Rutine qo'shish
function addRoutine() {
    const input = document.getElementById('routineInput');
    const value = input.value.trim();
    if (value === '') return;

    const newRoutine = {
        id: 'routine-' + Date.now(),
        text: value,
        completed: false
    };

    routines.push(newRoutine);
    input.value = '';
    renderRoutines();
}

// Rutine ro'yxatini ko'rsatish
function renderRoutines() {
    const list = document.getElementById('routineList');
    list.innerHTML = '';

    routines.forEach(routine => {
        const item = document.createElement('div');
        item.className = 'routine-item' + (routine.completed ? ' completed' : '');
        item.innerHTML = `
            <span onclick="toggleRoutine('${routine.id}')">${routine.text}</span>
            <button onclick="deleteRoutine('${routine.id}')">✕</button>
        `;
        list.appendChild(item);
    });
}

// Rutine bajarilgan/bajarilmagan deb belgilash
function toggleRoutine(id) {
    routines = routines.map(r => r.id === id ? { ...r, completed: !r.completed } : r);
    renderRoutines();
}

// Rutine o'chirish
function deleteRoutine(id) {
    routines = routines.filter(r => r.id !== id);
    renderRoutines();
}

// Section4 ochilganda ro'yxatni ko'rsatish
document.addEventListener('DOMContentLoaded', function () {
    renderRoutines();
});
// ======== LOCK SCREEN VA PASSWORD ========

// Soat va sanani yangilash (O'zbekiston vaqti)
function updateLockScreen() {
    const now = new Date();

    // Soat (O'zbekiston vaqti - UTC+5)
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    // Sana
    const days = ['Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'];
    const months = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'];

    const dayName = days[now.getDay()];
    const monthName = months[now.getMonth()];
    const date = now.getDate();
    const year = now.getFullYear();

    // Yangilash
    const clockEl = document.getElementById('lockClock');
    const dateEl = document.getElementById('lockDate');

    if (clockEl) clockEl.textContent = `${hours}:${minutes}:${seconds}`;
    if (dateEl) dateEl.textContent = `${dayName}, ${date} ${monthName} ${year}`;
}

// Lock screen'ni ochish
function unlockScreen() {
    const lockScreen = document.getElementById('lockScreen');
    const passwordScreen = document.getElementById('passwordScreen');

    lockScreen.classList.add('unlocking');

    setTimeout(() => {
        lockScreen.classList.add('hidden');
        passwordScreen.classList.add('active');
        document.getElementById('passwordInput').focus();
    }, 600);
}

// Enter tugmasi bilan ham ochish
document.addEventListener('keydown', function (e) {
    const lockScreen = document.getElementById('lockScreen');
    const passwordScreen = document.getElementById('passwordScreen');

    if (e.key === 'Enter' && !lockScreen.classList.contains('hidden')) {
        unlockScreen();
    }

    if (e.key === 'Enter' && passwordScreen.classList.contains('active')) {
        checkPassword();
    }
});

// Parolni tekshirish
function checkPassword() {
    const input = document.getElementById('passwordInput');
    const errorEl = document.getElementById('passwordError');
    const passwordScreen = document.getElementById('passwordScreen');
    const container = document.querySelector('.container');

    if (input.value === '0131') {
        passwordScreen.classList.remove('active');
        container.style.display = 'block';
        errorEl.classList.remove('show');
        input.value = '';
    } else {
        errorEl.classList.add('show');
        input.value = '';
        input.focus();

        setTimeout(() => {
            errorEl.classList.remove('show');
        }, 2000);
    }
}

// Soatni har soniyada yangilash
setInterval(updateLockScreen, 1000);
updateLockScreen();

// ======== ANIME RO'YXATI ========

// Anime ro'yxati - localStorage'dan yuklash
let animeList = JSON.parse(localStorage.getItem('animeList')) || [
    'Alya bazan men bilan rus tilida noz karashma qiladi ( sevimli animeyim )',
    'Lv2 Super Aldash Mahoratlarim Bilan Oʻzga Dunyoda Hayot',
    'Naruto',
    'JJK ( jodugarlar jangi )',
    'Demon Slayer ( iblisllar Qotili )',
    'Yetti o\'lim gunohlari',
    'Omadsizning qayta tug\'ilishi',
    'Meni oyga olib ket',
    'Franksdagi sevgilim',
    'Soyada ko\'tarilish',
    'Elf rafiqamni qanday sevishim mumkin',
    'Qo\'shni farishta',
    'Monster',
    'Farmatsevt Manalogi',
    'Shiunji oilasining farzandlari',
    'Jahannam Jannati',
    'Tokyo qasoskorlari',
    'Bir xonada quyosh va farishta',
    'Bizning hikoyamiz: Tajribali sen va tajribasiz men',
    'Yolg\'izlikd adaraja kotarish',
    'Horimiya',
    'Tungi boyqushlar kuyi',
    'Meni qizcham nafaqat go\'zal',
    'Bu ahmoq cho\'chqa quyon qizni orzularini tushunmaydi',
    'Uch mikadono opa-singillar',
    'G\'urur bilan gullaydigan qiz',
    'Bu chinni qiz sevib qoldi',
    'Amagami oilasi bilan nikoh rishtalari',
    'Yigit va qiz o\'rtasid ado\'stlik bolishi mumkinmi',
    'Xizmatkor',
    'Men yomon ko\'rgan sinfdoshimga uylandim',
    'O\'zga dunyoda yolg\'iz hujum',
    'Nier avtomatlari',
    'Ko\'k zindon',
    'Besh kelin',
    'Davolovchi qahramon',
    'Elita sinfi',
    'Ovoz shakli',
    'Qalbimdagi xavf-xatar',
    'Gachiakuta',
    'Bir zarbli odam',
    'Komi-san muloqot qila olmaydi',
    'Arra odam',
    'Qora klever',
    'Yuqori maktab DXD',
    'Yamada-kunga boʻlgan sevgim Lvl 999',
    'Davolash sehridan foydalanishni noto\'g\'ri usuli',
    'O\'gay singlim bilan kunlarim',
    'Bo\'sani jalb etib',
    'Yolbars va baliq',
    'Trinity yetti sehirgar',
    'Shokolad kupidoni',
    'Jonli sana',
    'Witch watch',
    'Ogay onamning qizi mening sobiq sevgilim',
    'Berserk',
    'Meni sevgilim kozoynagini unutdi',
    'Baholovchi',
    'Osmon ustida',
    'Josus x oilasi',
    'Medaka meni jozibadorligimni tushunmaydi',
    'O\'lmas qirol kundalik hayot',
    'Tokyo guli',
    'Chunibyou',
    'yomon korgan sinifdoshimga uylandim',
    'Qalqon Qahramon',
    'Qilich sa\'nati online'
];

// Anime ro'yxatini localStorage'ga saqlash
function saveAnimeList() {
    localStorage.setItem('animeList', JSON.stringify(animeList));
}

// Anime ro'yxatini ko'rsatish
function renderAnimeList() {
    const list = document.getElementById('animeList');
    if (!list) return;

    list.innerHTML = '';

    // Anime sonini ko'rsatish
    const countDiv = document.createElement('div');
    countDiv.className = 'anime-count';
    countDiv.textContent = `Jami: ${animeList.length} ta anime`;
    list.parentElement.insertBefore(countDiv, list);

    animeList.forEach((anime, index) => {
        const item = document.createElement('div');
        item.className = 'anime-item';
        item.innerHTML = `
            <span class="anime-name">${index + 1}. ${anime}</span>
            <button onclick="deleteAnime(${index})" title="O'chirish">✕</button>
        `;
        list.appendChild(item);
    });
}

// Yangi anime qo'shish
function addAnime() {
    const input = document.getElementById('animeInput');
    const value = input.value.trim();

    if (value === '') {
        alert('⚠️ Anime nomini kiriting!');
        return;
    }

    animeList.push(value);
    saveAnimeList();
    input.value = '';
    renderAnimeList();
}

// Anime o'chirish
function deleteAnime(index) {
    if (confirm('❓ Ushbu animeni o\'chirmoqchimisiz?')) {
        animeList.splice(index, 1);
        saveAnimeList();
        renderAnimeList();
    }
}

// Sahifa yuklanganda anime ro'yxatini ko'rsatish
document.addEventListener('DOMContentLoaded', function () {
    renderAnimeList();
});