// База данных имен по категориям, стилям и тематикам
const namesDatabase = {
    character: {
        cute: {
            nature: ["Лилия Лучезарная", "Зефирка Облачная", "Бархат Лепестковый", "Искорка Сверкающая", "Пушинка Мягкая"],
            space: ["Луна Звездная", "Комета Сияющая", "Небо Глубокое", "Созвездие Мечты", "Туманность Радужная"],
            magic: ["Фея Волшебная", "Искорка Чародейства", "Эльфийка Светлая", "Волшебница Рассвета", "Чародейка Лунная"],
            animal: ["Котенок Пушистый", "Зайчонок Ушастый", "Лисичка Рыжая", "Медвежонок Топтыжка", "Енотик Полосатик"]
        },
        fantasy: {
            nature: ["Арагорн Лесной", "Элвин Древний", "Тариэль Листопад", "Галадриэль Светлая", "Леголас Стрелок"],
            space: ["Астрарион Звездный", "Нова Космическая", "Орион Скиталец", "Целестия Лунная", "Сирена Галактики"],
            magic: ["Мерлин Могущественный", "Моргана Чародейка", "Гэндальф Серый", "Радагаст Бурый", "Сараман Белый"],
            animal: ["Грифон Крылатый", "Дракон Огненный", "Единорог Серебряный", "Феникс Возрожденный", "Кентавр Стремительный"]
        },
        modern: {
            nature: ["Алекс Ривз", "Джейми Форрест", "Райли Брук", "Морган Стоун", "Тейлор Грин"],
            space: ["Нил Армстронг", "Валентина Терешкова", "Юрий Гагарин", "Базз Олдрин", "Салли Райд"],
            magic: ["Гарри Поттер", "Гермиона Грейнджер", "Рон Уизли", "Джеймс Поттер", "Лили Поттер"],
            animal: ["Лео Пантера", "Вольф Грей", "Фокс Рейнольдс", "Беар Гриллс", "Хоук Винд"]
        },
        mystical: {
            nature: ["Селена Теней", "Морфей Сновидений", "Люцифер Утренний", "Вельзевул Повелитель", "Азазель Падший"],
            space: ["Нюкта Ночи", "Хаос Первозданный", "Эреб Мрак", "Тартар Бездна", "Эфир Света"],
            magic: ["Цирцея Чародейка", "Геката Трехликая", "Медиуса Змеевласая", "Нимве Заклинательница", "Моргана Ле Фей"],
            animal: ["Анубис Шакалоголовый", "Бастет Кошачья", "Сет Пустынный", "Хорус Соколиный", "Тот Ибисоголовый"]
        }
    },
    company: {
        cute: {
            nature: ["Цветочная Феерия", "Облачные Мечты", "Радужные Капли", "Солнечные Улыбки", "Пушистые Тучки"],
            space: ["Звездный Блеск", "Лунные Сны", "Галактический Шарм", "Сияющие Планеты", "Космическое Очарование"],
            magic: ["Волшебные Искры", "Чародейские Сны", "Феечка Креатив", "Магический Узор", "Эльфийское Вдохновение"],
            animal: ["Милые Лапки", "Пушистые Друзья", "Зайкина Радость", "Котячий Мир", "Медвежьи Объятия"]
        },
        fantasy: {
            nature: ["Древо Жизни", "Эльфийские Леса", "Драконьи Земли", "Волшебные Рощи", "Древние Тропы"],
            space: ["Звездные Врата", "Галактический Орден", "Созвездие Мудрости", "Планета Фантазий", "Космический Замок"],
            magic: ["Волшебный Источник", "Магический Кристалл", "Чародейская Башня", "Гримуар Тайн", "Алхимическая Лаборатория"],
            animal: ["Грифонье Гнездо", "Драконья Пещера", "Единорожья Тропа", "Фениксово Гнездо", "Кентавров Бег"]
        },
        modern: {
            nature: ["Грин Тек", "Эко Инновации", "Форест Дизайн", "Натурал Солюшнс", "Био Креатив"],
            space: ["Спейс Иноватион", "Галактик Софт", "Орбита Девелопмент", "Астро Технолоджи", "Космос Креатив"],
            magic: ["Виртуал Мэджик", "Дижитал Чарм", "Кибер Волшебство", "Техно Колдовство", "Интерактив Сорсери"],
            animal: ["Пантера Софт", "Волф Дизайн", "Фокс Медиа", "Беар Консалтинг", "Хоук Маркетинг"]
        },
        mystical: {
            nature: ["Теневой Лес", "Туманная Долина", "Призрачная Роща", "Зачарованный Бор", "Мистическая Чаща"],
            space: ["Звезда Судьбы", "Черная Дыра", "Туманность Иллюзий", "Галактика Загадок", "Созвездие Тайн"],
            magic: ["Оккультные Знания", "Древние Ритуалы", "Магия Теней", "Темные Искусства", "Забытые Заклинания"],
            animal: ["Шакалья Тропа", "Кошачье Царство", "Змеиное Логово", "Воронье Гнездо", "Паучья Сеть"]
        }
    },
    project: {
        cute: {
            nature: ["Сад Радужных Цветов", "Облачный Замок", "Река Блесток", "Луг Бабочек", "Озеро Лепестков"],
            space: ["Звездный Поезд", "Лунная Станция", "Планета Сладостей", "Галактика Игрушек", "Космический Карнавал"],
            magic: ["Волшебная Карусель", "Заколдованный Сад", "Феечкина Мастерская", "Чародейский Фестиваль", "Магический Пикник"],
            animal: ["Дом Пушистиков", "Лапки Дружбы", "Зайкин Огород", "Котячий Театр", "Медвежья Ярмарка"]
        },
        fantasy: {
            nature: ["Поиск Эльфийского Артефакта", "Защита Древа Мира", "Путешествие в Зачарованный Лес", "Тайна Древнего Руина", "Спасение Волшебного Источника"],
            space: ["Экспедиция к Далекой Звезде", "Колонизация Новой Планеты", "Исследование Черной Дыры", "Построение Космической Станции", "Контакты с Внеземными Цивилизациями"],
            magic: ["Создание Великого Заклинания", "Поиск Утраченных Гримуаров", "Восстановление Магического Баланса", "Защита от Темных Чар", "Обучение Новых Чародеев"],
            animal: ["Спасение Мифических Существ", "Изучение Языка Зверей", "Защита Драконьих Яиц", "Поиск Единорогов", "Восстановление Популяции Грифонов"]
        },
        modern: {
            nature: ["Эко-Город Будущего", "Вертикальные Сады", "Чистая Энергия", "Умное Земледелие", "Возобновляемые Ресурсы"],
            space: ["Марсианская Колония", "Космический Туризм", "Солнечные Паруса", "Астероидная Добыча", "Межзвездные Путешествия"],
            magic: ["Виртуальная Магия", "Дополненная Реальность для Чародеев", "ИИ-Предсказания", "Цифровые Заклинания", "Кибернетические Таланты"],
            animal: ["Сохранение Вымирающих Видов", "Искусственная Среда Обитания", "Изучение Поведения Животных", "Био-Технологии", "Клонирование Древних Существ"]
        },
        mystical: {
            nature: ["Пробуждение Древних Духов", "Исследование Забытых Культов", "Ритуал Вечной Ночи", "Тайна Проклятого Леса", "Поиск Врат в Иной Мир"],
            space: ["Путешествие в Параллельную Вселенную", "Контакты с Сущностями из Иных Измерений", "Исследование Аномалий Пространства-Времени", "Поиск Темной Материи", "Экспедиция в Край Вселенной"],
            magic: ["Воскрешение Древних Богов", "Создание Философского Камня", "Поиск Источника Вечной Жизни", "Изучение Запретных Заклинаний", "Контроль над Стихиями"],
            animal: ["Создание Гибридных Существ", "Исследование Мифических Геномов", "Пробуждение Древних Инстинктов", "Коммуникация с Духами Природы", "Создание Тотемных Защитников"]
        }
    }
};

// Текущие настройки
let currentType = 'character';
let currentFilter = 'all';
let currentTheme = 'all';
let generatedNames = [];
let savedNames = JSON.parse(localStorage.getItem('savedNames')) || [];

// DOM элементы
const typeButtons = document.querySelectorAll('.type-btn');
const filterButtons = document.querySelectorAll('.filter-btn[data-filter]');
const themeButtons = document.querySelectorAll('.filter-btn[data-theme]');
const generateBtn = document.getElementById('generate-btn');
const resultsContainer = document.getElementById('results-container');
const savedContainer = document.getElementById('saved-container');
const copyAllBtn = document.getElementById('copy-all-btn');
const saveAllBtn = document.getElementById('save-all-btn');
const clearSavedBtn = document.getElementById('clear-saved-btn');
const quantitySelect = document.getElementById('quantity');
const notification = document.getElementById('notification');
const notificationText = document.getElementById('notification-text');

// Инициализация
function init() {
    // Установка обработчиков событий
    typeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            typeButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentType = btn.dataset.type;
            generateNames();
        });
    });

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            generateNames();
        });
    });

    themeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            themeButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentTheme = btn.dataset.theme;
            generateNames();
        });
    });

    generateBtn.addEventListener('click', generateNames);
    copyAllBtn.addEventListener('click', copyAllNames);
    saveAllBtn.addEventListener('click', saveAllNames);
    clearSavedBtn.addEventListener('click', clearSavedNames);

    // Загрузка сохраненных имен
    renderSavedNames();
}

// Генерация имен
function generateNames() {
    const quantity = parseInt(quantitySelect.value);
    
    // Определяем какие имена использовать в зависимости от фильтров
    let namePool = [];
    
    if (currentFilter === 'all' && currentTheme === 'all') {
        // Все стили и тематики
        Object.values(namesDatabase[currentType]).forEach(style => {
            Object.values(style).forEach(themeNames => {
                namePool = namePool.concat(themeNames);
            });
        });
    } else if (currentFilter === 'all') {
        // Все стили, конкретная тематика
        Object.values(namesDatabase[currentType]).forEach(style => {
            if (style[currentTheme]) {
                namePool = namePool.concat(style[currentTheme]);
            }
        });
    } else if (currentTheme === 'all') {
        // Конкретный стиль, все тематики
        Object.values(namesDatabase[currentType][currentFilter]).forEach(themeNames => {
            namePool = namePool.concat(themeNames);
        });
    } else {
        // Конкретный стиль и тематика
        namePool = namesDatabase[currentType][currentFilter][currentTheme] || [];
    }
    
    // Перемешиваем массив
    namePool = shuffleArray([...namePool]);
    
    // Берем нужное количество
    generatedNames = namePool.slice(0, Math.min(quantity, namePool.length));
    
    // Отображаем имена
    renderGeneratedNames();
    
    showNotification(`Сгенерировано ${generatedNames.length} имен!`);
}

// Отображение сгенерированных имен
function renderGeneratedNames() {
    if (generatedNames.length === 0) {
        resultsContainer.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-heart"></i>
                <p>Не найдено имен с выбранными фильтрами. Попробуйте изменить настройки!</p>
            </div>
        `;
        return;
    }
    
    resultsContainer.innerHTML = '';
    
    generatedNames.forEach((name, index) => {
        const nameCard = document.createElement('div');
        nameCard.className = 'name-card';
        
        // Определяем стиль и тему для этого имени
        let style = currentFilter === 'all' ? getRandomStyle() : currentFilter;
        let theme = currentTheme === 'all' ? getRandomTheme() : currentTheme;
        
        nameCard.innerHTML = `
            <div class="name-text">${name}</div>
            <div class="name-meta">
                <span class="name-type">${getTypeName(currentType)}</span>
                <span class="name-style">${getStyleName(style)}</span>
            </div>
            <div class="name-actions">
                <button class="name-btn copy-btn" data-index="${index}">
                    <i class="far fa-copy"></i>
                </button>
                <button class="name-btn save-btn ${isNameSaved(name) ? 'saved' : ''}" data-name="${name}" data-style="${style}" data-theme="${theme}">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
        `;
        
        resultsContainer.appendChild(nameCard);
    });
    
    // Добавляем обработчики для кнопок копирования и сохранения
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = parseInt(e.currentTarget.dataset.index);
            copyToClipboard(generatedNames[index]);
        });
    });
    
    document.querySelectorAll('.save-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const name = e.currentTarget.dataset.name;
            const style = e.currentTarget.dataset.style;
            const theme = e.currentTarget.dataset.theme;
            toggleSaveName(name, style, theme, e.currentTarget);
        });
    });
}

// Отображение сохраненных имен
function renderSavedNames() {
    if (savedNames.length === 0) {
        savedContainer.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-star"></i>
                <p>Сохраняйте понравившиеся имена, нажимая на кнопку 💜</p>
            </div>
        `;
        return;
    }
    
    savedContainer.innerHTML = '';
    
    savedNames.forEach((item, index) => {
        const nameCard = document.createElement('div');
        nameCard.className = 'name-card';
        
        nameCard.innerHTML = `
            <div class="name-text">${item.name}</div>
            <div class="name-meta">
                <span class="name-style">${getStyleName(item.style)}</span>
                <span class="name-theme">${getThemeName(item.theme)}</span>
            </div>
            <div class="name-actions">
                <button class="name-btn copy-btn" data-saved-index="${index}">
                    <i class="far fa-copy"></i>
                </button>
                <button class="name-btn save-btn saved" data-saved-index="${index}">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
        `;
        
        savedContainer.appendChild(nameCard);
    });
    
    // Добавляем обработчики для кнопок
    document.querySelectorAll('.copy-btn[data-saved-index]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = parseInt(e.currentTarget.dataset.savedIndex);
            copyToClipboard(savedNames[index].name);
        });
    });
    
    document.querySelectorAll('.save-btn[data-saved-index]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = parseInt(e.currentTarget.dataset.savedIndex);
            removeSavedName(index);
        });
    });
}

// Копирование в буфер обмена
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification(`Скопировано: "${text}"`);
    }).catch(err => {
        console.error('Ошибка копирования: ', err);
        showNotification('Не удалось скопировать текст');
    });
}

// Копирование всех имен
function copyAllNames() {
    if (generatedNames.length === 0) {
        showNotification('Нет имен для копирования!');
        return;
    }
    
    const textToCopy = generatedNames.join('\n');
    copyToClipboard(textToCopy);
}

// Сохранение всех имен
function saveAllNames() {
    if (generatedNames.length === 0) {
        showNotification('Нет имен для сохранения!');
        return;
    }
    
    let addedCount = 0;
    
    generatedNames.forEach(name => {
        // Проверяем, не сохранено ли уже это имя
        if (!savedNames.some(item => item.name === name)) {
            const style = currentFilter === 'all' ? getRandomStyle() : currentFilter;
            const theme = currentTheme === 'all' ? getRandomTheme() : currentTheme;
            
            savedNames.push({
                name: name,
                type: currentType,
                style: style,
                theme: theme
            });
            addedCount++;
        }
    });
    
    localStorage.setItem('savedNames', JSON.stringify(savedNames));
    renderSavedNames();
    
    // Обновляем кнопки сохранения в сгенерированных именах
    document.querySelectorAll('.save-btn').forEach(btn => {
        const name = btn.dataset.name;
        if (isNameSaved(name)) {
            btn.classList.add('saved');
        }
    });
    
    showNotification(`Добавлено ${addedCount} имен в сохраненные!`);
}

// Очистка сохраненных имен
function clearSavedNames() {
    if (savedNames.length === 0) {
        showNotification('Нет сохраненных имен для очистки!');
        return;
    }
    
    if (confirm('Вы уверены, что хотите удалить все сохраненные имена?')) {
        savedNames = [];
        localStorage.setItem('savedNames', JSON.stringify(savedNames));
        renderSavedNames();
        showNotification('Все сохраненные имена удалены!');
    }
}

// Переключение сохранения имени
function toggleSaveName(name, style, theme, button) {
    // Проверяем, сохранено ли уже это имя
    const existingIndex = savedNames.findIndex(item => item.name === name);
    
    if (existingIndex >= 0) {
        // Удаляем из сохраненных
        savedNames.splice(existingIndex, 1);
        button.classList.remove('saved');
        showNotification(`Удалено из сохраненных: "${name}"`);
    } else {
        // Добавляем в сохраненные
        savedNames.push({
            name: name,
            type: currentType,
            style: style,
            theme: theme
        });
        button.classList.add('saved');
        showNotification(`Добавлено в сохраненные: "${name}"`);
    }
    
    localStorage.setItem('savedNames', JSON.stringify(savedNames));
    renderSavedNames();
}

// Удаление сохраненного имени
function removeSavedName(index) {
    const name = savedNames[index].name;
    savedNames.splice(index, 1);
    localStorage.setItem('savedNames', JSON.stringify(savedNames));
    renderSavedNames();
    showNotification(`Удалено из сохраненных: "${name}"`);
}

// Проверка, сохранено ли имя
function isNameSaved(name) {
    return savedNames.some(item => item.name === name);
}

// Вспомогательные функции
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function getRandomStyle() {
    const styles = ['cute', 'fantasy', 'modern', 'mystical'];
    return styles[Math.floor(Math.random() * styles.length)];
}

function getRandomTheme() {
    const themes = ['nature', 'space', 'magic', 'animal'];
    return themes[Math.floor(Math.random() * themes.length)];
}

function getTypeName(type) {
    const typeNames = {
        character: 'Персонаж',
        company: 'Компания',
        project: 'Проект'
    };
    return typeNames[type] || type;
}

function getStyleName(style) {
    const styleNames = {
        cute: 'Милый',
        fantasy: 'Фэнтези',
        modern: 'Современный',
        mystical: 'Мистический',
        all: 'Все'
    };
    return styleNames[style] || style;
}

function getThemeName(theme) {
    const themeNames = {
        nature: 'Природа',
        space: 'Космос',
        magic: 'Магия',
        animal: 'Животные',
        all: 'Все'
    };
    return themeNames[theme] || theme;
}

// Показать уведомление
function showNotification(message) {
    notificationText.textContent = message;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Запуск приложения
document.addEventListener('DOMContentLoaded', () => {
    init();
    generateNames(); // Автоматически генерируем имена при загрузке
});