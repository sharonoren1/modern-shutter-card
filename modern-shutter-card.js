/**
 * Modern Shutter Card for Home Assistant
 * Repository: https://github.com/sharonoren1/modern-shutter-card
 * Author: Oren Sharon (sharonoren1)
 * License: MIT
 */

const CARD_VERSION = '2.0.3';
const SUPPORT_SET_TILT_POSITION = 128;

const DEFAULT_PRESETS = [
  { label: '0%', position: 0 },
  { label: '15%', position: 15 },
  { label: '50%', position: 50 },
  { label: '100%', position: 100 },
];

const RTL_LANGS = new Set(['he', 'ar', 'fa', 'ur']);

const COVER_TYPES = ['auto', 'shutter', 'curtain', 'curtain_left', 'curtain_right', 'roller', 'venetian'];
const HORIZONTAL_TYPES = new Set(['curtain', 'curtain_left', 'curtain_right']);
const BG_PRESETS = new Set(['weather', 'auto', 'sky', 'sunny', 'sea', 'sunset', 'mountains', 'night']);

const TRANSLATIONS = {
  en: {
    open: 'Open',
    closed: 'Closed',
    opening: 'Opening...',
    closing: 'Closing...',
    unavailable: 'Unavailable',
    windowOpen: 'Window open',
    closeBlocked: 'Closing blocked — window is open',
    tilt: 'Tilt',
    up: 'Up',
    stop: 'Stop',
    down: 'Down',
    openAction: 'Open',
    closeAction: 'Close',
    openAll: 'Open all',
    stopAll: 'Stop all',
    closeAll: 'Close all',
    edGeneral: 'General Settings',
    edTitle: 'Card Title',
    edOptionalTitle: 'Optional title',
    edLanguage: 'Language',
    edAuto: 'Auto (Home Assistant)',
    edCoverType: 'Cover Type',
    edTypeAuto: 'Auto (Device Class)',
    edTypeShutter: 'Rolling Shutter',
    edTypeCurtain: 'Sliding Curtain (Double)',
    edTypeCurtainLeft: 'Sliding Curtain (Left)',
    edTypeCurtainRight: 'Sliding Curtain (Right)',
    edTypeRoller: 'Roller Shade / Blind',
    edTypeVenetian: 'Venetian Blinds',
    edCardDefault: '-- Card Default --',
    edSlatsColor: 'Color / Material',
    edColorGray: 'Gray (Aluminum)',
    edColorWhite: 'White',
    edColorWood: 'Wood',
    edColorBlack: 'Black (Anthracite)',
    edColorBeige: 'Beige (Linen)',
    edColorNavy: 'Navy Blue',
    edColorSage: 'Sage Green',
    edColorBurgundy: 'Burgundy',
    edWindowBg: 'Window Background',
    edBgWeather: 'Live Weather (Day / Night)',
    edBgAuto: 'Auto (Day / Sunrise / Sunset / Night)',
    edBgSky: 'Sky',
    edBgSunny: 'Sunny Day',
    edBgSea: 'Sea View',
    edBgSunset: 'Sunset',
    edBgMountains: 'Mountains',
    edBgNight: 'Night',
    edWeatherEntity: 'Weather Entity',
    edAutoWeather: 'Default (weather.home)',
    edButtonsPos: 'Buttons Position',
    edPosLeft: 'Left',
    edPosRight: 'Right',
    edCompact: 'Compact Mode (Side-by-Side)',
    edShowGroupControls: 'Show Group Controls (All)',
    edShowPresets: 'Show Quick Presets',
    edShowButtons: 'Show Open / Stop / Close',
    edShowPct: 'Show Percentage Badge',
    edShowWindowGrid: 'Show Window Dividers',
    edAnimateBg: 'Animate Background',
    edInvertGlobal: 'Invert Position (Global)',
    edInvertPctGlobal: 'Invert Percentage (Display Only)',
    edDisableTouchDrag: 'Disable touch/drag control',
    edHaptic: 'Haptic Feedback',
    edPresets: 'Quick Presets',
    edPresetLabel: 'Label',
    edPresetPos: 'Position (%)',
    edAddPreset: '+ Add Preset',
    edDragReorder: 'Drag to reorder',
    edShutters: 'Covers & Shutters',
    edShutter: 'Cover',
    edRemove: 'Remove',
    edCoverEntity: 'Cover Entity',
    edCustomName: 'Custom Name (optional)',
    edFriendlyName: 'Friendly name',
    edWindowSensor: 'Window Sensor (optional)',
    edNone: '-- None --',
    edBlockClose: 'Block close if window open',
    edInvertEntity: 'Invert position',
    edInvertPctEntity: 'Invert percentage (display only)',
    edAddShutter: '+ Add Cover',
  },
  he: {
    open: 'פתוח',
    closed: 'סגור',
    opening: 'נפתח...',
    closing: 'נסגר...',
    unavailable: 'לא זמין',
    windowOpen: 'חלון פתוח',
    closeBlocked: 'הסגירה נחסמה — החלון פתוח',
    tilt: 'זווית',
    up: 'למעלה',
    stop: 'עצור',
    down: 'למטה',
    openAction: 'פתח',
    closeAction: 'סגור',
    openAll: 'פתח הכל',
    stopAll: 'עצור הכל',
    closeAll: 'סגור הכל',
    edGeneral: 'הגדרות כלליות',
    edTitle: 'כותרת הכרטיס',
    edOptionalTitle: 'כותרת אופציונלית',
    edLanguage: 'שפה',
    edAuto: 'אוטומטי (Home Assistant)',
    edCoverType: 'סוג תריס / וילון',
    edTypeAuto: 'אוטומטי (לפי סוג הישות)',
    edTypeShutter: 'תריס גלילה',
    edTypeCurtain: 'וילון הזזה (דו-כנפי)',
    edTypeCurtainLeft: 'וילון הזזה (נאסף שמאלה)',
    edTypeCurtainRight: 'וילון הזזה (נאסף ימינה)',
    edTypeRoller: 'וילון גלילה / בד',
    edTypeVenetian: 'תריס ונציאני',
    edCardDefault: '-- ברירת מחדל של הכרטיס --',
    edSlatsColor: 'צבע / חומר',
    edColorGray: 'אפור (אלומיניום)',
    edColorWhite: 'לבן',
    edColorWood: 'עץ',
    edColorBlack: 'שחור (אנתרציט)',
    edColorBeige: 'בז׳ (פשתן)',
    edColorNavy: 'כחול נייבי',
    edColorSage: 'ירוק מרווה',
    edColorBurgundy: 'בורדו',
    edWindowBg: 'רקע חלון',
    edBgWeather: 'מזג אוויר חי (יום / זריחה / שקיעה / לילה)',
    edBgAuto: 'אוטומטי (יום / זריחה / שקיעה / לילה)',
    edBgSky: 'שמיים',
    edBgSunny: 'יום שמשי',
    edBgSea: 'נוף לים',
    edBgSunset: 'שקיעה',
    edBgMountains: 'הרים וטבע',
    edBgNight: 'לילה',
    edWeatherEntity: 'ישות מזג אוויר (Weather)',
    edAutoWeather: 'ברירת מחדל (weather.home)',
    edButtonsPos: 'מיקום כפתורי שליטה',
    edPosLeft: 'שמאל',
    edPosRight: 'ימין',
    edCompact: 'מצב קומפקטי (זה לצד זה)',
    edShowGroupControls: 'הצג שליטה קבוצתית (הכל)',
    edShowPresets: 'הצג כפתורי מצבים מהירים',
    edShowButtons: 'הצג כפתורי פתיחה / עצור / סגירה',
    edShowPct: 'הצג אחוז פתיחה',
    edShowWindowGrid: 'הצג חלוקת חלון (צלב)',
    edAnimateBg: 'הנפשת רקע (אנימציה)',
    edInvertGlobal: 'היפוך כיוון (גלובלי)',
    edInvertPctGlobal: 'היפוך אחוזים (תצוגה בלבד)',
    edDisableTouchDrag: 'בטל שליטה במגע/גרירה',
    edHaptic: 'רטט במגע (Haptic)',
    edPresets: 'מצבים מהירים (Presets)',
    edPresetLabel: 'תווית',
    edPresetPos: 'אחוז (%)',
    edAddPreset: '+ הוסף מצב',
    edDragReorder: 'גרור לשינוי סדר',
    edShutters: 'תריסים ווילונות',
    edShutter: 'תריס / וילון',
    edRemove: 'הסר',
    edCoverEntity: 'ישות תריס / וילון (Cover)',
    edCustomName: 'שם מותאם אישית (אופציונלי)',
    edFriendlyName: 'שם תצוגה',
    edWindowSensor: 'חיישן חלון (אופציונלי)',
    edNone: '-- ללא --',
    edBlockClose: 'חסום סגירה כשהחלון פתוח',
    edInvertEntity: 'היפוך כיוון',
    edInvertPctEntity: 'היפוך אחוזים (תצוגה בלבד)',
    edAddShutter: '+ הוסף תריס / וילון',
  },
  ar: {
    open: 'مفتوح',
    closed: 'مغلق',
    opening: 'جاري الفتح...',
    closing: 'جاري الإغلاق...',
    unavailable: 'غير متاح',
    windowOpen: 'النافذة مفتوحة',
    closeBlocked: 'تم منع الإغلاق — النافذة مفتوحة',
    tilt: 'الإمالة',
    up: 'أعلى',
    stop: 'إيقاف',
    down: 'أسفل',
    openAction: 'فتح',
    closeAction: 'إغلاق',
    openAll: 'فتح الكل',
    stopAll: 'إيقاف الكل',
    closeAll: 'إغلاق الكل',
    edGeneral: 'الإعدادات العامة',
    edTitle: 'عنوان البطاقة',
    edOptionalTitle: 'عنوان اختياري',
    edLanguage: 'اللغة',
    edAuto: 'تلقائي (Home Assistant)',
    edCoverType: 'نوع الستارة',
    edTypeAuto: 'تلقائي (حسب الجهاز)',
    edTypeShutter: 'شتر دوار',
    edTypeCurtain: 'ستارة سحب (مزدوجة)',
    edTypeCurtainLeft: 'ستارة سحب (يسار)',
    edTypeCurtainRight: 'ستارة سحب (يمين)',
    edTypeRoller: 'ستارة رول',
    edTypeVenetian: 'ستارة فينيسية',
    edCardDefault: '-- افتراضي البطاقة --',
    edSlatsColor: 'اللون / الخامة',
    edColorGray: 'رمادي (ألمنيوم)',
    edColorWhite: 'أبيض',
    edColorWood: 'خشبي',
    edColorBlack: 'أسود',
    edColorBeige: 'بيج (كتان)',
    edColorNavy: 'أزرق كحلي',
    edColorSage: 'أخضر مريمية',
    edColorBurgundy: 'عنابي',
    edWindowBg: 'خلفية النافذة',
    edBgWeather: 'الطقس المباشر (نهار / ليل)',
    edBgAuto: 'تلقائي (نهار / شروق / غروب / ليل)',
    edBgSky: 'سماء',
    edBgSunny: 'يوم مشمس',
    edBgSea: 'إطلالة بحرية',
    edBgSunset: 'غروب الشمس',
    edBgMountains: 'جبال وطبيعة',
    edBgNight: 'ليل',
    edWeatherEntity: 'كيان الطقس (Weather)',
    edAutoWeather: 'الافتراضي (weather.home)',
    edButtonsPos: 'موضع الأزرار',
    edPosLeft: 'يسار',
    edPosRight: 'يمين',
    edCompact: 'الوضع المدمج',
    edShowGroupControls: 'إظهار التحكم الجماعي (الكل)',
    edShowPresets: 'إظهار الأزرار السريعة',
    edShowButtons: 'إظهار أزرار الفتح / الإيقاف / الإغلاق',
    edShowPct: 'إظهار نسبة الفتح',
    edShowWindowGrid: 'إظهار تقسيم النافذة',
    edAnimateBg: 'تحريك الخلفية',
    edInvertGlobal: 'عكس الاتجاه (عام)',
    edInvertPctGlobal: 'عكس النسبة المئوية (للعرض فقط)',
    edHaptic: 'اهتزاز اللمس',
    edPresets: 'الأزرار السريعة',
    edPresetLabel: 'التسمية',
    edPresetPos: 'النسبة (%)',
    edAddPreset: '+ إضافة زر',
    edDragReorder: 'اسحب لإعادة الترتيب',
    edShutters: 'الستائر',
    edShutter: 'ستارة',
    edRemove: 'حذف',
    edCoverEntity: 'كيان الستارة (Cover)',
    edCustomName: 'اسم مخصص (اختياري)',
    edFriendlyName: 'الاسم الظاهر',
    edWindowSensor: 'حساس النافذة (اختياري)',
    edNone: '-- بدون --',
    edBlockClose: 'منع الإغلاق عند فتح النافذة',
    edInvertEntity: 'عكس الاتجاه',
    edInvertPctEntity: 'عكس النسبة المئوية (للعرض فقط)',
    edAddShutter: '+ إضافة ستارة',
  },
  ru: {
    open: 'Открыто',
    closed: 'Закрыто',
    opening: 'Открывается...',
    closing: 'Закрывается...',
    unavailable: 'Недоступно',
    windowOpen: 'Окно открыто',
    closeBlocked: 'Закрытие заблокировано — окно открыто',
    tilt: 'Наклон',
    up: 'Вверх',
    stop: 'Стоп',
    down: 'Вниз',
    openAction: 'Открыть',
    closeAction: 'Закрыть',
    openAll: 'Открыть все',
    stopAll: 'Остановить все',
    closeAll: 'Закрыть все',
    edGeneral: 'Общие настройки',
    edTitle: 'Заголовок карточки',
    edOptionalTitle: 'Необязательный заголовок',
    edLanguage: 'Язык',
    edAuto: 'Авто (Home Assistant)',
    edCoverType: 'Тип шторы / жалюзи',
    edTypeAuto: 'Авто (класс устройства)',
    edTypeShutter: 'Рольставни',
    edTypeCurtain: 'Раздвижные шторы (двойные)',
    edTypeCurtainLeft: 'Штора (сдвиг влево)',
    edTypeCurtainRight: 'Штора (сдвиг вправо)',
    edTypeRoller: 'Рулонная штора',
    edTypeVenetian: 'Горизонтальные жалюзи',
    edCardDefault: '-- По умолчанию --',
    edSlatsColor: 'Цвет / Материал',
    edColorGray: 'Серый (Алюминий)',
    edColorWhite: 'Белый',
    edColorWood: 'Дерево',
    edColorBlack: 'Чёрный (Антрацит)',
    edColorBeige: 'Бежевый (Лён)',
    edColorNavy: 'Тёмно-синий',
    edColorSage: 'Шалфейный',
    edColorBurgundy: 'Бордовый',
    edWindowBg: 'Фон окна',
    edBgWeather: 'Погода в реальном времени',
    edBgAuto: 'Авто (День / Рассвет / Закат / Ночь)',
    edBgSky: 'Небо',
    edBgSunny: 'Солнечный день',
    edBgSea: 'Вид на море',
    edBgSunset: 'Закат',
    edBgMountains: 'Горы',
    edBgNight: 'Ночь',
    edWeatherEntity: 'Объект погоды (Weather)',
    edAutoWeather: 'По умолчанию (weather.home)',
    edButtonsPos: 'Позиция кнопок',
    edPosLeft: 'Слева',
    edPosRight: 'Справа',
    edCompact: 'Компактный режим',
    edShowGroupControls: 'Групповое управление (Все)',
    edShowPresets: 'Показать быстрые кнопки',
    edShowButtons: 'Показать Открыть / Стоп / Закрыть',
    edShowPct: 'Показать проценты',
    edShowWindowGrid: 'Показать переплёт окна',
    edAnimateBg: 'Анимация фона',
    edInvertGlobal: 'Инвертировать позицию',
    edInvertPctGlobal: 'Инвертировать проценты (только отображение)',
    edHaptic: 'Виброотклик',
    edPresets: 'Быстрые кнопки',
    edPresetLabel: 'Подпись',
    edPresetPos: 'Позиция (%)',
    edAddPreset: '+ Добавить кнопку',
    edDragReorder: 'Перетащите для сортировки',
    edShutters: 'Жалюзи / Шторы',
    edShutter: 'Штора',
    edRemove: 'Удалить',
    edCoverEntity: 'Объект (Cover)',
    edCustomName: 'Имя (необязательно)',
    edFriendlyName: 'Отображаемое имя',
    edWindowSensor: 'Датчик окна (необязательно)',
    edNone: '-- Нет --',
    edBlockClose: 'Блокировать закрытие при открытом окне',
    edInvertEntity: 'Инвертировать позицию',
    edInvertPctEntity: 'Инвертировать проценты (только отображение)',
    edAddShutter: '+ Добавить штору',
  },
  fr: {
    open: 'Ouvert',
    closed: 'Fermé',
    opening: 'Ouverture...',
    closing: 'Fermeture...',
    unavailable: 'Indisponible',
    windowOpen: 'Fenêtre ouverte',
    closeBlocked: 'Fermeture bloquée — fenêtre ouverte',
    tilt: 'Inclinaison',
    up: 'Monter',
    stop: 'Arrêter',
    down: 'Descendre',
    openAction: 'Ouvrir',
    closeAction: 'Fermer',
    openAll: 'Tout ouvrir',
    stopAll: 'Tout arrêter',
    closeAll: 'Tout fermer',
    edGeneral: 'Paramètres généraux',
    edTitle: 'Titre de la carte',
    edOptionalTitle: 'Titre optionnel',
    edLanguage: 'Langue',
    edAuto: 'Auto (Home Assistant)',
    edCoverType: 'Type de volet / rideau',
    edTypeAuto: 'Auto (classe d’appareil)',
    edTypeShutter: 'Volet roulant',
    edTypeCurtain: 'Rideau coulissant (Double)',
    edTypeCurtainLeft: 'Rideau coulissant (Gauche)',
    edTypeCurtainRight: 'Rideau coulissant (Droite)',
    edTypeRoller: 'Store enrouleur',
    edTypeVenetian: 'Store vénitien',
    edCardDefault: '-- Défaut de la carte --',
    edSlatsColor: 'Couleur / Matériau',
    edColorGray: 'Gris (Aluminium)',
    edColorWhite: 'Blanc',
    edColorWood: 'Bois',
    edColorBlack: 'Noir (Anthracite)',
    edColorBeige: 'Beige (Lin)',
    edColorNavy: 'Bleu marine',
    edColorSage: 'Vert sauge',
    edColorBurgundy: 'Bordeaux',
    edWindowBg: 'Arrière-plan de fenêtre',
    edBgWeather: 'Météo en direct (Jour / Nuit)',
    edBgAuto: 'Auto (Jour / Aube / Crépuscule / Nuit)',
    edBgSky: 'Ciel',
    edBgSunny: 'Journée ensoleillée',
    edBgSea: 'Vue sur la mer',
    edBgSunset: 'Coucher de soleil',
    edBgMountains: 'Montagnes',
    edBgNight: 'Nuit',
    edWeatherEntity: 'Entité météo (Weather)',
    edAutoWeather: 'Par défaut (weather.home)',
    edButtonsPos: 'Position des boutons',
    edPosLeft: 'Gauche',
    edPosRight: 'Droite',
    edCompact: 'Mode compact (côte à côte)',
    edShowGroupControls: 'Contrôle groupé (Tous)',
    edShowPresets: 'Afficher les préréglages',
    edShowButtons: 'Afficher Ouvrir / Stop / Fermer',
    edShowPct: 'Afficher le pourcentage',
    edShowWindowGrid: 'Afficher les croisillons',
    edAnimateBg: 'Animer l’arrière-plan',
    edInvertGlobal: 'Inverser la position (Global)',
    edInvertPctGlobal: 'Inverser le pourcentage (Affichage)',
    edHaptic: 'Retour haptique',
    edPresets: 'Préréglages rapides',
    edPresetLabel: 'Libellé',
    edPresetPos: 'Position (%)',
    edAddPreset: '+ Ajouter',
    edDragReorder: 'Glisser pour réorganiser',
    edShutters: 'Volets & Rideaux',
    edShutter: 'Volet / Rideau',
    edRemove: 'Supprimer',
    edCoverEntity: 'Entité (Cover)',
    edCustomName: 'Nom personnalisé (optionnel)',
    edFriendlyName: 'Nom affiché',
    edWindowSensor: 'Capteur de fenêtre (optionnel)',
    edNone: '-- Aucun --',
    edBlockClose: 'Bloquer la fermeture si fenêtre ouverte',
    edInvertEntity: 'Inverser la position',
    edInvertPctEntity: 'Inverser le pourcentage (affichage)',
    edAddShutter: '+ Ajouter un volet / rideau',
  },
  de: {
    open: 'Offen',
    closed: 'Geschlossen',
    opening: 'Öffnet...',
    closing: 'Schließt...',
    unavailable: 'Nicht verfügbar',
    windowOpen: 'Fenster offen',
    closeBlocked: 'Schließen blockiert — Fenster offen',
    tilt: 'Neigung',
    up: 'Hoch',
    stop: 'Stopp',
    down: 'Runter',
    openAction: 'Öffnen',
    closeAction: 'Schließen',
    openAll: 'Alle öffnen',
    stopAll: 'Alle stoppen',
    closeAll: 'Alle schließen',
    edGeneral: 'Allgemeine Einstellungen',
    edTitle: 'Kartentitel',
    edOptionalTitle: 'Optionaler Titel',
    edLanguage: 'Sprache',
    edAuto: 'Auto (Home Assistant)',
    edCoverType: 'Typ (Rollladen / Vorhang)',
    edTypeAuto: 'Auto (Geräteklasse)',
    edTypeShutter: 'Rollladen',
    edTypeCurtain: 'Schiebevorhang (Doppelt)',
    edTypeCurtainLeft: 'Schiebevorhang (Links)',
    edTypeCurtainRight: 'Schiebevorhang (Rechts)',
    edTypeRoller: 'Rollo / Stoffrollo',
    edTypeVenetian: 'Jalousie (Venezianisch)',
    edCardDefault: '-- Kartenstandard --',
    edSlatsColor: 'Farbe / Material',
    edColorGray: 'Grau (Aluminium)',
    edColorWhite: 'Weiß',
    edColorWood: 'Holz',
    edColorBlack: 'Schwarz (Anthrazit)',
    edColorBeige: 'Beige (Leinen)',
    edColorNavy: 'Marineblau',
    edColorSage: 'Salbeigrün',
    edColorBurgundy: 'Burgunderrot',
    edWindowBg: 'Fensterhintergrund',
    edBgWeather: 'Live-Wetter (Tag / Nacht)',
    edBgAuto: 'Auto (Tag / Sonnenauf- & Untergang / Nacht)',
    edBgSky: 'Himmel',
    edBgSunny: 'Sonniger Tag',
    edBgSea: 'Meerblick',
    edBgSunset: 'Sonnenuntergang',
    edBgMountains: 'Berge',
    edBgNight: 'Nacht',
    edWeatherEntity: 'Wetter-Entität (Weather)',
    edAutoWeather: 'Standard (weather.home)',
    edButtonsPos: 'Button-Position',
    edPosLeft: 'Links',
    edPosRight: 'Rechts',
    edCompact: 'Kompaktmodus (Nebeneinander)',
    edShowGroupControls: 'Gruppensteuerung (Alle)',
    edShowPresets: 'Schnellwahl-Buttons anzeigen',
    edShowButtons: 'Öffnen / Stopp / Schließen anzeigen',
    edShowPct: 'Prozentanzeige anzeigen',
    edShowWindowGrid: 'Fensterkreuz anzeigen',
    edAnimateBg: 'Hintergrund animieren',
    edInvertGlobal: 'Position invertieren (Global)',
    edInvertPctGlobal: 'Prozent invertieren (Nur Anzeige)',
    edHaptic: 'Haptisches Feedback',
    edPresets: 'Schnellwahl-Buttons',
    edPresetLabel: 'Beschriftung',
    edPresetPos: 'Position (%)',
    edAddPreset: '+ Hinzufügen',
    edDragReorder: 'Zum Sortieren ziehen',
    edShutters: 'Rollläden & Vorhänge',
    edShutter: 'Abdeckung',
    edRemove: 'Entfernen',
    edCoverEntity: 'Cover-Entität',
    edCustomName: 'Eigener Name (optional)',
    edFriendlyName: 'Anzeigename',
    edWindowSensor: 'Fenstersensor (optional)',
    edNone: '-- Keiner --',
    edBlockClose: 'Schließen bei offenem Fenster blockieren',
    edInvertEntity: 'Position invertieren',
    edInvertPctEntity: 'Prozent invertieren (nur Anzeige)',
    edAddShutter: '+ Hinzufügen',
  },
  es: {
    open: 'Abierto',
    closed: 'Cerrado',
    opening: 'Abriendo...',
    closing: 'Cerrando...',
    unavailable: 'No disponible',
    windowOpen: 'Ventana abierta',
    closeBlocked: 'Cierre bloqueado — ventana abierta',
    tilt: 'Inclinación',
    up: 'Subir',
    stop: 'Parar',
    down: 'Bajar',
    openAction: 'Abrir',
    closeAction: 'Cerrar',
    openAll: 'Abrir todo',
    stopAll: 'Parar todo',
    closeAll: 'Cerrar todo',
    edGeneral: 'Ajustes generales',
    edTitle: 'Título de la tarjeta',
    edOptionalTitle: 'Título opcional',
    edLanguage: 'Idioma',
    edAuto: 'Auto (Home Assistant)',
    edCoverType: 'Tipo de persiana / cortina',
    edTypeAuto: 'Auto (clase de dispositivo)',
    edTypeShutter: 'Persiana enrollable',
    edTypeCurtain: 'Cortina corredera (Doble)',
    edTypeCurtainLeft: 'Cortina corredera (Izquierda)',
    edTypeCurtainRight: 'Cortina corredera (Derecha)',
    edTypeRoller: 'Estor enrollable',
    edTypeVenetian: 'Persiana veneciana',
    edCardDefault: '-- Por defecto --',
    edSlatsColor: 'Color / Material',
    edColorGray: 'Gris (Aluminio)',
    edColorWhite: 'Blanco',
    edColorWood: 'Madera',
    edColorBlack: 'Negro (Antracita)',
    edColorBeige: 'Beige (Lino)',
    edColorNavy: 'Azul marino',
    edColorSage: 'Verde salvia',
    edColorBurgundy: 'Burdeos',
    edWindowBg: 'Fondo de ventana',
    edBgWeather: 'Clima en vivo (Día / Noche)',
    edBgAuto: 'Auto (Día / Amanecer / Atardecer / Noche)',
    edBgSky: 'Cielo',
    edBgSunny: 'Día soleado',
    edBgSea: 'Vista al mar',
    edBgSunset: 'Atardecer',
    edBgMountains: 'Montañas',
    edBgNight: 'Noche',
    edWeatherEntity: 'Entidad de clima (Weather)',
    edAutoWeather: 'Por defecto (weather.home)',
    edButtonsPos: 'Posición de botones',
    edPosLeft: 'Izquierda',
    edPosRight: 'Derecha',
    edCompact: 'Modo compacto',
    edShowGroupControls: 'Mostrar control grupal (Todo)',
    edShowPresets: 'Mostrar accesos rápidos',
    edShowButtons: 'Mostrar Abrir / Parar / Cerrar',
    edShowPct: 'Mostrar porcentaje',
    edShowWindowGrid: 'Mostrar división de ventana',
    edAnimateBg: 'Animar fondo',
    edInvertGlobal: 'Invertir posición (Global)',
    edInvertPctGlobal: 'Invertir porcentaje (Solo visualización)',
    edHaptic: 'Respuesta háptica',
    edPresets: 'Accesos rápidos',
    edPresetLabel: 'Etiqueta',
    edPresetPos: 'Posición (%)',
    edAddPreset: '+ Añadir',
    edDragReorder: 'Arrastrar para reordenar',
    edShutters: 'Persianas y Cortinas',
    edShutter: 'Persiana / Cortina',
    edRemove: 'Eliminar',
    edCoverEntity: 'Entidad (Cover)',
    edCustomName: 'Nombre personalizado (opcional)',
    edFriendlyName: 'Nombre visible',
    edWindowSensor: 'Sensor de ventana (opcional)',
    edNone: '-- Ninguno --',
    edBlockClose: 'Bloquear cierre si la ventana está abierta',
    edInvertEntity: 'Invertir posición',
    edInvertPctEntity: 'Invertir porcentaje (solo visualización)',
    edAddShutter: '+ Añadir persiana / cortina',
  },
  it: {
    open: 'Aperto',
    closed: 'Chiuso',
    opening: 'Apertura...',
    closing: 'Chiusura...',
    unavailable: 'Non disponibile',
    windowOpen: 'Finestra aperta',
    closeBlocked: 'Chiusura bloccata — finestra aperta',
    tilt: 'Inclinazione',
    up: 'Su',
    stop: 'Stop',
    down: 'Giù',
    openAction: 'Apri',
    closeAction: 'Chiudi',
    openAll: 'Apri tutto',
    stopAll: 'Ferma tutto',
    closeAll: 'Chiudi tutto',
    edGeneral: 'Impostazioni generali',
    edTitle: 'Titolo scheda',
    edOptionalTitle: 'Titolo opzionale',
    edLanguage: 'Lingua',
    edAuto: 'Auto (Home Assistant)',
    edCoverType: 'Tipo tapparella / tenda',
    edTypeAuto: 'Auto (classe dispositivo)',
    edTypeShutter: 'Tapparella avvolgibile',
    edTypeCurtain: 'Tenda scorrevole (Doppia)',
    edTypeCurtainLeft: 'Tenda scorrevole (Sinistra)',
    edTypeCurtainRight: 'Tenda scorrevole (Destra)',
    edTypeRoller: 'Tenda a rullo',
    edTypeVenetian: 'Veneziana',
    edCardDefault: '-- Predefinito --',
    edSlatsColor: 'Colore / Materiale',
    edColorGray: 'Grigio (Alluminio)',
    edColorWhite: 'Bianco',
    edColorWood: 'Legno',
    edColorBlack: 'Nero (Antracite)',
    edColorBeige: 'Beige (Lino)',
    edColorNavy: 'Blu navy',
    edColorSage: 'Verde salvia',
    edColorBurgundy: 'Bordeaux',
    edWindowBg: 'Sfondo finestra',
    edBgWeather: 'Meteo dal vivo (Giorno / Notte)',
    edBgAuto: 'Auto (Giorno / Alba / Tramonto / Notte)',
    edBgSky: 'Cielo',
    edBgSunny: 'Giornata di sole',
    edBgSea: 'Vista mare',
    edBgSunset: 'Tramonto',
    edBgMountains: 'Montagne',
    edBgNight: 'Notte',
    edWeatherEntity: 'Entità meteo (Weather)',
    edAutoWeather: 'Predefinito (weather.home)',
    edButtonsPos: 'Posizione pulsanti',
    edPosLeft: 'Sinistra',
    edPosRight: 'Destra',
    edCompact: 'Modalità compatta',
    edShowGroupControls: 'Controllo di gruppo (Tutti)',
    edShowPresets: 'Mostra preset rapidi',
    edShowButtons: 'Mostra Apri / Stop / Chiudi',
    edShowPct: 'Mostra percentuale',
    edShowWindowGrid: 'Mostra griglia finestra',
    edAnimateBg: 'Anima sfondo',
    edInvertGlobal: 'Inverti posizione (Globale)',
    edInvertPctGlobal: 'Inverti percentuale (Solo visualizzazione)',
    edHaptic: 'Feedback aptico',
    edPresets: 'Preset rapidi',
    edPresetLabel: 'Etichetta',
    edPresetPos: 'Posizione (%)',
    edAddPreset: '+ Aggiungi',
    edDragReorder: 'Trascina per riordinare',
    edShutters: 'Tapparelle e Tende',
    edShutter: 'Tapparella / Tenda',
    edRemove: 'Rimuovi',
    edCoverEntity: 'Entità (Cover)',
    edCustomName: 'Nome personalizzato (opzionale)',
    edFriendlyName: 'Nome visualizzato',
    edWindowSensor: 'Sensore finestra (opzionale)',
    edNone: '-- Nessuno --',
    edBlockClose: 'Blocca chiusura se finestra aperta',
    edInvertEntity: 'Inverti posizione',
    edInvertPctEntity: 'Inverti percentuale (solo visualizzazione)',
    edAddShutter: '+ Aggiungi',
  },
  nl: {
    open: 'Open',
    closed: 'Dicht',
    opening: 'Openen...',
    closing: 'Sluiten...',
    unavailable: 'Niet beschikbaar',
    windowOpen: 'Raam open',
    closeBlocked: 'Sluiten geblokkeerd — raam is open',
    tilt: 'Kantelen',
    up: 'Omhoog',
    stop: 'Stop',
    down: 'Omlaag',
    openAction: 'Openen',
    closeAction: 'Sluiten',
    openAll: 'Alles openen',
    stopAll: 'Alles stoppen',
    closeAll: 'Alles sluiten',
    edGeneral: 'Algemene instellingen',
    edTitle: 'Kaarttitel',
    edOptionalTitle: 'Optionele titel',
    edLanguage: 'Taal',
    edAuto: 'Auto (Home Assistant)',
    edCoverType: 'Type rolluik / gordijn',
    edTypeAuto: 'Auto (apparaatklasse)',
    edTypeShutter: 'Rolluik',
    edTypeCurtain: 'Schuifgordijn (Dubbel)',
    edTypeCurtainLeft: 'Schuifgordijn (Links)',
    edTypeCurtainRight: 'Schuifgordijn (Rechts)',
    edTypeRoller: 'Rolgordijn',
    edTypeVenetian: 'Jaloezieën',
    edCardDefault: '-- Kaartstandaard --',
    edSlatsColor: 'Kleur / Materiaal',
    edColorGray: 'Grijs (Aluminium)',
    edColorWhite: 'Wit',
    edColorWood: 'Hout',
    edColorBlack: 'Zwart (Antraciet)',
    edColorBeige: 'Beige (Linnen)',
    edColorNavy: 'Marineblauw',
    edColorSage: 'Saliegroen',
    edColorBurgundy: 'Bordeaux',
    edWindowBg: 'Raamachtergrond',
    edBgWeather: 'Live weer (Dag / Nacht)',
    edBgAuto: 'Auto (Dag / Zonsopgang / Ondergang / Nacht)',
    edBgSky: 'Lucht',
    edBgSunny: 'Zonnige dag',
    edBgSea: 'Zeezicht',
    edBgSunset: 'Zonsondergang',
    edBgMountains: 'Bergen',
    edBgNight: 'Nacht',
    edWeatherEntity: 'Weer-entiteit (Weather)',
    edAutoWeather: 'Standaard (weather.home)',
    edButtonsPos: 'Knoppositie',
    edPosLeft: 'Links',
    edPosRight: 'Rechts',
    edCompact: 'Compacte weergave',
    edShowGroupControls: 'Groepsbediening tonen (Alles)',
    edShowPresets: 'Snelle knoppen tonen',
    edShowButtons: 'Open / Stop / Dicht tonen',
    edShowPct: 'Percentage tonen',
    edShowWindowGrid: 'Raamverdeling tonen',
    edAnimateBg: 'Achtergrond animeren',
    edInvertGlobal: 'Positie omkeren (Globaal)',
    edInvertPctGlobal: 'Percentage omkeren (Alleen weergave)',
    edHaptic: 'Haptische feedback',
    edPresets: 'Snelle knoppen',
    edPresetLabel: 'Label',
    edPresetPos: 'Positie (%)',
    edAddPreset: '+ Toevoegen',
    edDragReorder: 'Slepen om te ordenen',
    edShutters: 'Rolluiken & Gordijnen',
    edShutter: 'Rolluik / Gordijn',
    edRemove: 'Verwijderen',
    edCoverEntity: 'Cover-entiteit',
    edCustomName: 'Eigen naam (optioneel)',
    edFriendlyName: 'Weergavenaam',
    edWindowSensor: 'Raamsensor (optioneel)',
    edNone: '-- Geen --',
    edBlockClose: 'Sluiten blokkeren bij open raam',
    edInvertEntity: 'Positie omkeren',
    edInvertPctEntity: 'Percentage omkeren (alleen weergave)',
    edAddShutter: '+ Toevoegen',
  },
};

const LANGUAGE_OPTIONS = [
  { code: 'auto', label: null },
  { code: 'en', label: 'English' },
  { code: 'he', label: 'עברית (Hebrew)' },
  { code: 'ar', label: 'العربية (Arabic)' },
  { code: 'ru', label: 'Русский (Russian)' },
  { code: 'fr', label: 'Français (French)' },
  { code: 'de', label: 'Deutsch (German)' },
  { code: 'es', label: 'Español (Spanish)' },
  { code: 'it', label: 'Italiano (Italian)' },
  { code: 'nl', label: 'Nederlands (Dutch)' },
];

const SLAT_THEMES = {
  gray: { base: '#9aa4b2', light: '#c7cfd9', dark: '#6c7685', bar: '#5c6675' },
  white: { base: '#eef1f5', light: '#ffffff', dark: '#cfd6df', bar: '#bfc7d1' },
  wood: { base: '#a6754b', light: '#c8986d', dark: '#754d2d', bar: '#5e3c22' },
  black: { base: '#2e333b', light: '#444b57', dark: '#191c21', bar: '#111317' },
  beige: { base: '#d8cbb8', light: '#efe6d8', dark: '#b4a38c', bar: '#8c7b65' },
  navy: { base: '#2d466b', light: '#466591', dark: '#1c2e4a', bar: '#132036' },
  sage: { base: '#7f9982', light: '#a4bca6', dark: '#5b735e', bar: '#455947' },
  burgundy: { base: '#7a2e3a', light: '#a14856', dark: '#541c25', bar: '#3d1219' },
};

const COLOR_OPTIONS = [
  { key: 'gray', labelKey: 'edColorGray' },
  { key: 'white', labelKey: 'edColorWhite' },
  { key: 'wood', labelKey: 'edColorWood' },
  { key: 'black', labelKey: 'edColorBlack' },
  { key: 'beige', labelKey: 'edColorBeige' },
  { key: 'navy', labelKey: 'edColorNavy' },
  { key: 'sage', labelKey: 'edColorSage' },
  { key: 'burgundy', labelKey: 'edColorBurgundy' },
];

const TYPE_OPTIONS = [
  { key: 'auto', labelKey: 'edTypeAuto' },
  { key: 'shutter', labelKey: 'edTypeShutter' },
  { key: 'curtain', labelKey: 'edTypeCurtain' },
  { key: 'curtain_left', labelKey: 'edTypeCurtainLeft' },
  { key: 'curtain_right', labelKey: 'edTypeCurtainRight' },
  { key: 'roller', labelKey: 'edTypeRoller' },
  { key: 'venetian', labelKey: 'edTypeVenetian' },
];

const BG_OPTIONS = [
  { key: 'weather', labelKey: 'edBgWeather' },
  { key: 'auto', labelKey: 'edBgAuto' },
  { key: 'sky', labelKey: 'edBgSky' },
  { key: 'sunny', labelKey: 'edBgSunny' },
  { key: 'sea', labelKey: 'edBgSea' },
  { key: 'sunset', labelKey: 'edBgSunset' },
  { key: 'mountains', labelKey: 'edBgMountains' },
  { key: 'night', labelKey: 'edBgNight' },
];

const ICONS = {
  up: '<svg viewBox="0 0 24 24"><path d="M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6z"/></svg>',
  stop: '<svg viewBox="0 0 24 24"><path d="M6 6h12v12H6z"/></svg>',
  down: '<svg viewBox="0 0 24 24"><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"/></svg>',
  openHoriz:
    '<svg viewBox="0 0 24 24"><path d="M9.5 16.5L5 12l4.5-4.5 1.4 1.4L7.8 12l3.1 3.1-1.4 1.4zm5 0l-1.4-1.4L16.2 12l-3.1-3.1 1.4-1.4L19 12l-4.5 4.5z"/></svg>',
  closeHoriz:
    '<svg viewBox="0 0 24 24"><path d="M5.5 7.5L10 12l-4.5 4.5-1.4-1.4L7.2 12 4.1 8.9l1.4-1.4zm13 0l1.4 1.4L16.8 12l3.1 3.1-1.4 1.4L14 12l4.5-4.5z"/></svg>',
  grip: '<svg viewBox="0 0 24 24"><circle cx="9" cy="6" r="1.7"/><circle cx="15" cy="6" r="1.7"/><circle cx="9" cy="12" r="1.7"/><circle cx="15" cy="12" r="1.7"/><circle cx="9" cy="18" r="1.7"/><circle cx="15" cy="18" r="1.7"/></svg>',
};

const RAIN_DROPS_SVG = `
  <g stroke="#bae6fd" stroke-width="1.5" stroke-linecap="round" opacity="0.8">
    <line class="msc-rain-drop" x1="18" y1="0" x2="14" y2="14" style="--d:0.85s;--del:-0.1s"/>
    <line class="msc-rain-drop" x1="42" y1="0" x2="38" y2="15" style="--d:0.95s;--del:-0.55s"/>
    <line class="msc-rain-drop" x1="68" y1="0" x2="64" y2="13" style="--d:0.8s;--del:-0.32s"/>
    <line class="msc-rain-drop" x1="94" y1="0" x2="90" y2="16" style="--d:1.0s;--del:-0.78s"/>
    <line class="msc-rain-drop" x1="120" y1="0" x2="116" y2="14" style="--d:0.88s;--del:-0.22s"/>
    <line class="msc-rain-drop" x1="146" y1="0" x2="142" y2="15" style="--d:0.92s;--del:-0.66s"/>
    <line class="msc-rain-drop" x1="172" y1="0" x2="168" y2="13" style="--d:0.82s;--del:-0.42s"/>
    <line class="msc-rain-drop" x1="30" y1="0" x2="26" y2="12" style="--d:1.05s;--del:-0.88s"/>
    <line class="msc-rain-drop" x1="82" y1="0" x2="78" y2="14" style="--d:0.9s;--del:-0.15s"/>
    <line class="msc-rain-drop" x1="134" y1="0" x2="130" y2="13" style="--d:0.98s;--del:-0.48s"/>
    <line class="msc-rain-drop" x1="186" y1="0" x2="182" y2="15" style="--d:0.86s;--del:-0.71s"/>
    <line class="msc-rain-drop" x1="55" y1="0" x2="51" y2="14" style="--d:0.93s;--del:-0.05s"/>
    <line class="msc-rain-drop" x1="108" y1="0" x2="104" y2="12" style="--d:0.84s;--del:-0.6s"/>
    <line class="msc-rain-drop" x1="160" y1="0" x2="156" y2="15" style="--d:1.02s;--del:-0.29s"/>
  </g>
`;

const SNOW_FLAKES_SVG = `
  <g fill="#ffffff">
    <circle class="msc-snow-flake" cx="20" cy="0" r="2.2" opacity="0.9" style="--d:4.2s;--del:-0.4s"/>
    <circle class="msc-snow-flake" cx="46" cy="0" r="1.6" opacity="0.75" style="--d:5.1s;--del:-2.1s"/>
    <circle class="msc-snow-flake" cx="74" cy="0" r="2.5" opacity="0.92" style="--d:3.9s;--del:-1.3s"/>
    <circle class="msc-snow-flake" cx="102" cy="0" r="1.8" opacity="0.8" style="--d:4.8s;--del:-3.2s"/>
    <circle class="msc-snow-flake" cx="130" cy="0" r="2.3" opacity="0.88" style="--d:4.4s;--del:-0.9s"/>
    <circle class="msc-snow-flake" cx="158" cy="0" r="1.7" opacity="0.78" style="--d:5.4s;--del:-2.7s"/>
    <circle class="msc-snow-flake" cx="182" cy="0" r="2.1" opacity="0.86" style="--d:4.1s;--del:-1.8s"/>
    <circle class="msc-snow-flake" cx="34" cy="0" r="1.5" opacity="0.7" style="--d:5.6s;--del:-3.8s"/>
    <circle class="msc-snow-flake" cx="88" cy="0" r="2.0" opacity="0.85" style="--d:4.6s;--del:-0.2s"/>
    <circle class="msc-snow-flake" cx="144" cy="0" r="2.4" opacity="0.9" style="--d:3.8s;--del:-2.4s"/>
    <circle class="msc-snow-flake" cx="60" cy="0" r="1.8" opacity="0.82" style="--d:4.9s;--del:-3.5s"/>
    <circle class="msc-snow-flake" cx="116" cy="0" r="1.5" opacity="0.74" style="--d:5.3s;--del:-1.5s"/>
  </g>
`;

const BIRDS_FLOCK_SVG = `
  <g class="msc-bird-flight" style="--d:17s;--del:-4s">
    <path class="msc-bird-wing" d="M0 44 Q4 39 8 43 Q12 39 16 44" fill="none" stroke="#1e293b" stroke-width="1.4" stroke-linecap="round" opacity="0.58" style="transform-origin:8px 43px;--d:0.75s;--del:0s"/>
    <path class="msc-bird-wing" d="M18 35 Q21 31 24 34 Q27 31 30 35" fill="none" stroke="#1e293b" stroke-width="1.2" stroke-linecap="round" opacity="0.48" style="transform-origin:24px 34px;--d:0.85s;--del:-0.25s"/>
    <path class="msc-bird-wing" d="M10 53 Q13 49 16 52 Q19 49 22 53" fill="none" stroke="#1e293b" stroke-width="1.1" stroke-linecap="round" opacity="0.42" style="transform-origin:16px 52px;--d:0.8s;--del:-0.45s"/>
  </g>
`;

function buildSunRaysSvg(cx, cy, innerR, outerR, count = 12) {
  const lines = [];
  for (let i = 0; i < count; i++) {
    const angle = (i * 2 * Math.PI) / count;
    const x1 = (cx + Math.cos(angle) * innerR).toFixed(1);
    const y1 = (cy + Math.sin(angle) * innerR).toFixed(1);
    const x2 = (cx + Math.cos(angle) * outerR).toFixed(1);
    const y2 = (cy + Math.sin(angle) * outerR).toFixed(1);
    lines.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`);
  }
  return `<g class="msc-sun-rays" stroke="#fef08a" stroke-width="2.2" stroke-linecap="round" opacity="0.72" style="transform-origin:${cx}px ${cy}px">${lines.join('')}</g>`;
}

const STATIC_SCENES = {
  sea: `<svg viewBox="0 0 200 165" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="msc-sea-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#38bdf8"/><stop offset="58%" stop-color="#bae6fd"/><stop offset="100%" stop-color="#e0f2fe"/>
      </linearGradient>
      <linearGradient id="msc-sea-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0284c7"/><stop offset="55%" stop-color="#0369a1"/><stop offset="100%" stop-color="#0c4a6e"/>
      </linearGradient>
    </defs>
    <rect width="200" height="102" fill="url(#msc-sea-sky)"/>
    ${buildSunRaysSvg(148, 36, 19, 27, 10)}
    <circle cx="148" cy="36" r="15" fill="#fef08a" opacity="0.95"/>
    <circle class="msc-sun-pulse" cx="148" cy="36" r="26" fill="#fef08a" opacity="0.25"/>
    <g class="msc-cloud-sway" fill="#ffffff" opacity="0.75" style="--d:18s;--del:-4s">
      <ellipse cx="54" cy="44" rx="20" ry="7"/><ellipse cx="66" cy="41" rx="13" ry="8"/>
    </g>
    <rect y="100" width="200" height="65" fill="url(#msc-sea-water)"/>
    <ellipse cx="148" cy="105" rx="26" ry="3" fill="#fef08a" opacity="0.45"/>
    <ellipse cx="148" cy="115" rx="18" ry="2.2" fill="#fef08a" opacity="0.32"/>
    <path class="msc-wave-sway" d="M-10 120 Q15 115 40 120 T90 120 T140 120 T190 120 T220 120" fill="none" stroke="#7dd3fc" stroke-width="2" opacity="0.45" style="--d:6s;--del:0s"/>
    <path class="msc-wave-sway" d="M-10 136 Q20 130 50 136 T110 136 T170 136 T220 136" fill="none" stroke="#bae6fd" stroke-width="2" opacity="0.38" style="--d:8s;--del:-2s"/>
    <path class="msc-wave-sway" d="M-10 151 Q15 146 40 151 T90 151 T140 151 T190 151 T220 151" fill="none" stroke="#e0f2fe" stroke-width="2" opacity="0.3" style="--d:7s;--del:-4s"/>
  </svg>`,

  mountains: `<svg viewBox="0 0 200 165" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="msc-mnt-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#60a5fa"/><stop offset="65%" stop-color="#dbeafe"/><stop offset="100%" stop-color="#f0fdf4"/>
      </linearGradient>
    </defs>
    <rect width="200" height="165" fill="url(#msc-mnt-sky)"/>
    <g class="msc-cloud-sway" fill="#ffffff" opacity="0.78" style="--d:20s;--del:-3s">
      <ellipse cx="48" cy="38" rx="18" ry="6"/><ellipse cx="58" cy="35" rx="12" ry="7"/><ellipse cx="148" cy="46" rx="16" ry="5.5"/>
    </g>
    <path d="M0 124 L42 74 L84 114 L132 62 L182 112 L200 94 L200 165 L0 165 Z" fill="#94a3b8"/>
    <path d="M132 62 L120 76 L130 73 L137 78 L144 75 Z" fill="#f8fafc" opacity="0.9"/>
    <path d="M42 74 L33 85 L42 82 L49 86 Z" fill="#f8fafc" opacity="0.85"/>
    <path d="M0 138 L55 96 L108 134 L160 88 L200 124 L200 165 L0 165 Z" fill="#475569"/>
    <path d="M0 150 Q55 128 110 144 T200 136 L200 165 L0 165 Z" fill="#15803d"/>
  </svg>`,
};

const DYNAMIC_SCENE_CACHE = new Map();

/**
 * Composes a seamless animated SVG combining:
 * 1) Time-of-day sky & sun/moon (day | sunrise | sunset | night)
 * 2) Live weather overlay (clear | partlycloudy | cloudy | rainy | pouring | lightning | snowy | heavy_snow | fog | windy)
 */
function buildDynamicSceneSvg(phase, weather) {
  const cacheKey = `${phase}:${weather}`;
  if (DYNAMIC_SCENE_CACHE.has(cacheKey)) {
    return DYNAMIC_SCENE_CACHE.get(cacheKey);
  }

  const gradId = `msc-sky-${phase}-${weather}`;
  const glowId = `msc-glow-${phase}-${weather}`;
  const blurId = `msc-blur-${phase}-${weather}`;

  const hideCelestial = weather === 'pouring' || weather === 'lightning' || weather === 'heavy_snow';
  const isHazy = weather === 'cloudy' || weather === 'rainy' || weather === 'snowy' || weather === 'fog';
  const blurStd = weather === 'fog' ? 3.2 : isHazy ? 1.6 : 0;
  const celestialOpacity = weather === 'fog' ? 0.45 : isHazy ? 0.58 : 1;
  const filterAttr = blurStd > 0 ? `filter="url(#${blurId})"` : '';
  const showBirds =
    (phase === 'day' || phase === 'sunrise') &&
    (weather === 'clear' || weather === 'partlycloudy');

  const skyStops = {
    day: `<stop offset="0%" stop-color="#38bdf8"/><stop offset="65%" stop-color="#bae6fd"/><stop offset="100%" stop-color="#fef9c3"/>`,
    sunrise: `<stop offset="0%" stop-color="#3b82f6"/><stop offset="38%" stop-color="#f472b6"/><stop offset="72%" stop-color="#fb923c"/><stop offset="100%" stop-color="#fef08a"/>`,
    sunset: `<stop offset="0%" stop-color="#312e81"/><stop offset="36%" stop-color="#be185d"/><stop offset="70%" stop-color="#f97316"/><stop offset="100%" stop-color="#fde047"/>`,
    night: `<stop offset="0%" stop-color="#0f172a"/><stop offset="65%" stop-color="#1e293b"/><stop offset="100%" stop-color="#334155"/>`,
  };

  let celestialSvg = '';
  if (phase === 'night') {
    const starOpacity = hideCelestial ? 0 : isHazy ? 0.3 : 1;
    celestialSvg = `
      ${
        starOpacity > 0
          ? `<g fill="#fef9c3" opacity="${starOpacity}">
              <circle class="msc-star-twinkle" cx="28" cy="26" r="1.4" style="--d:3.2s;--del:-0.4s"/>
              <circle class="msc-star-twinkle" cx="62" cy="18" r="1.1" style="--d:4.1s;--del:-1.8s"/>
              <circle class="msc-star-twinkle" cx="94" cy="34" r="1.5" style="--d:2.9s;--del:-0.9s"/>
              <circle class="msc-star-twinkle" cx="118" cy="20" r="1" style="--d:3.8s;--del:-2.2s"/>
              <circle class="msc-star-twinkle" cx="42" cy="58" r="1.2" style="--d:4.5s;--del:-1.1s"/>
              <circle class="msc-star-twinkle" cx="80" cy="68" r="1.1" style="--d:3.4s;--del:-2.7s"/>
              <circle class="msc-star-twinkle" cx="172" cy="62" r="1.3" style="--d:3.9s;--del:-0.6s"/>
              <circle class="msc-star-twinkle" cx="22" cy="92" r="1" style="--d:4.3s;--del:-1.5s"/>
              <circle class="msc-star-twinkle" cx="128" cy="84" r="1.2" style="--d:3.6s;--del:-2.0s"/>
            </g>`
          : ''
      }
      ${
        hideCelestial
          ? ''
          : `<g opacity="${celestialOpacity}" ${filterAttr}>
              <path d="M157 29 A14 14 0 1 0 163.5 50 A11.5 11.5 0 0 1 157 29 Z" fill="#fef08a"/>
            </g>`
      }
      <path d="M0 144 Q60 130 125 140 T200 135 L200 165 L0 165 Z" fill="#0f172a" opacity="0.65"/>
    `;
  } else if (phase === 'sunrise') {
    celestialSvg = `
      ${
        hideCelestial
          ? ''
          : `<g class="msc-sun-rise" opacity="${celestialOpacity}" ${filterAttr}>
              <circle class="msc-sun-pulse" cx="68" cy="116" r="42" fill="url(#${glowId})"/>
              ${buildSunRaysSvg(68, 116, 24, 34, 12)}
              <circle cx="68" cy="116" r="20" fill="#fef08a" opacity="0.95"/>
            </g>`
      }
      <path d="M0 124 Q55 114 115 124 T200 118 L200 165 L0 165 Z" fill="#431407" opacity="0.32"/>
    `;
  } else if (phase === 'sunset') {
    celestialSvg = `
      ${
        hideCelestial
          ? ''
          : `<g class="msc-sun-set" opacity="${celestialOpacity}" ${filterAttr}>
              <circle class="msc-sun-pulse" cx="100" cy="112" r="42" fill="url(#${glowId})"/>
              ${buildSunRaysSvg(100, 112, 26, 36, 12)}
              <circle cx="100" cy="112" r="22" fill="#fef08a" opacity="0.94"/>
            </g>`
      }
      <rect y="116" width="200" height="49" fill="#3b0764" opacity="0.45"/>
      <ellipse cx="100" cy="121" rx="34" ry="3.2" fill="#fde047" opacity="${hideCelestial ? 0 : isHazy ? 0.25 : 0.55}"/>
      <ellipse cx="100" cy="131" rx="22" ry="2.2" fill="#fb923c" opacity="${hideCelestial ? 0 : isHazy ? 0.18 : 0.42}"/>
    `;
  } else {
    celestialSvg = hideCelestial
      ? ''
      : `<g opacity="${celestialOpacity}" ${filterAttr}>
          <circle class="msc-sun-pulse" cx="152" cy="40" r="38" fill="url(#${glowId})"/>
          ${buildSunRaysSvg(152, 40, 21, 30, 12)}
          <circle cx="152" cy="40" r="17" fill="#fef08a"/>
        </g>`;
  }

  const cloudPrimary =
    phase === 'night' ? '#475569' : phase === 'sunset' ? '#fbcfe8' : phase === 'sunrise' ? '#ffedd5' : '#ffffff';
  const cloudSecondary =
    phase === 'night' ? '#334155' : phase === 'sunset' ? '#f9a8d4' : phase === 'sunrise' ? '#fed7aa' : '#f1f5f9';
  const stormCloud = phase === 'night' ? '#0f172a' : '#1e293b';

  let weatherSvg = '';
  if (weather === 'clear' && phase !== 'night') {
    weatherSvg = `
      <g class="msc-cloud-sway" fill="${cloudPrimary}" opacity="0.72" style="--d:18s;--del:-2s">
        <ellipse cx="52" cy="54" rx="22" ry="9"/><ellipse cx="66" cy="50" rx="16" ry="11"/><ellipse cx="38" cy="56" rx="14" ry="7"/>
      </g>
    `;
  } else if (weather === 'partlycloudy') {
    weatherSvg = `
      <g class="msc-cloud-drift" fill="${cloudPrimary}" opacity="0.88" style="--d:26s;--del:-6s">
        <ellipse cx="45" cy="58" rx="28" ry="12"/><ellipse cx="64" cy="52" rx="20" ry="14"/><ellipse cx="26" cy="60" rx="18" ry="9"/>
      </g>
      <g class="msc-cloud-drift" fill="${cloudSecondary}" opacity="0.8" style="--d:34s;--del:-19s">
        <ellipse cx="42" cy="100" rx="26" ry="11"/><ellipse cx="60" cy="95" rx="18" ry="12"/>
      </g>
    `;
  } else if (weather === 'cloudy') {
    weatherSvg = `
      <rect width="200" height="165" fill="${phase === 'night' ? '#0f172a' : '#64748b'}" opacity="0.22"/>
      <g class="msc-cloud-drift" fill="${cloudSecondary}" opacity="0.72" style="--d:30s;--del:-4s">
        <ellipse cx="44" cy="40" rx="32" ry="14"/><ellipse cx="68" cy="35" rx="24" ry="16"/><ellipse cx="22" cy="43" rx="20" ry="11"/>
      </g>
      <g class="msc-cloud-drift" fill="${cloudPrimary}" opacity="0.82" style="--d:22s;--del:-12s">
        <ellipse cx="48" cy="80" rx="34" ry="15"/><ellipse cx="72" cy="74" rx="24" ry="17"/><ellipse cx="24" cy="83" rx="22" ry="11"/>
      </g>
      <g class="msc-cloud-drift" fill="${cloudSecondary}" opacity="0.74" style="--d:38s;--del:-26s">
        <ellipse cx="42" cy="120" rx="30" ry="13"/><ellipse cx="64" cy="115" rx="22" ry="14"/>
      </g>
    `;
  } else if (weather === 'rainy') {
    weatherSvg = `
      <rect width="200" height="165" fill="#1e293b" opacity="${phase === 'night' ? 0.25 : 0.34}"/>
      ${RAIN_DROPS_SVG}
      <g class="msc-cloud-sway" fill="${stormCloud}" opacity="0.82" style="--d:16s;--del:-3s">
        <ellipse cx="44" cy="20" rx="36" ry="14"/><ellipse cx="96" cy="16" rx="42" ry="16"/><ellipse cx="156" cy="20" rx="38" ry="14"/>
      </g>
    `;
  } else if (weather === 'pouring') {
    weatherSvg = `
      <rect width="200" height="165" fill="#0f172a" opacity="${phase === 'night' ? 0.45 : 0.62}"/>
      ${RAIN_DROPS_SVG}
      <g transform="translate(10, -8)">${RAIN_DROPS_SVG}</g>
      <g class="msc-cloud-sway" fill="#0f172a" opacity="0.94" style="--d:14s;--del:-2s">
        <ellipse cx="44" cy="22" rx="42" ry="17"/><ellipse cx="100" cy="18" rx="48" ry="19"/><ellipse cx="158" cy="22" rx="44" ry="17"/>
      </g>
    `;
  } else if (weather === 'lightning') {
    weatherSvg = `
      <rect width="200" height="165" fill="#0f172a" opacity="${phase === 'night' ? 0.45 : 0.65}"/>
      <rect class="msc-lightning-flash" width="200" height="165" fill="#e0f2fe"/>
      <path class="msc-lightning-bolt" d="M112 28 L94 74 L108 74 L92 126 L124 68 L108 68 L122 28 Z" fill="#fef08a"/>
      ${RAIN_DROPS_SVG}
      <g class="msc-cloud-sway" fill="#0f172a" opacity="0.94" style="--d:14s;--del:-2s">
        <ellipse cx="44" cy="20" rx="40" ry="16"/><ellipse cx="100" cy="16" rx="46" ry="18"/><ellipse cx="158" cy="20" rx="42" ry="16"/>
      </g>
    `;
  } else if (weather === 'snowy') {
    weatherSvg = `
      <rect width="200" height="165" fill="${phase === 'night' ? '#0f172a' : '#64748b'}" opacity="0.22"/>
      ${SNOW_FLAKES_SVG}
      <g class="msc-cloud-sway" fill="${phase === 'night' ? '#475569' : '#cbd5e1'}" opacity="0.78" style="--d:20s;--del:-5s">
        <ellipse cx="52" cy="16" rx="38" ry="13"/><ellipse cx="122" cy="15" rx="46" ry="15"/><ellipse cx="176" cy="18" rx="32" ry="13"/>
      </g>
      <path d="M0 148 Q55 138 110 148 T200 144 L200 165 L0 165 Z" fill="#f8fafc" opacity="${phase === 'night' ? 0.72 : 0.92}"/>
    `;
  } else if (weather === 'heavy_snow') {
    weatherSvg = `
      <rect width="200" height="165" fill="${phase === 'night' ? '#0f172a' : '#475569'}" opacity="0.52"/>
      ${SNOW_FLAKES_SVG}
      <g transform="translate(12, -10)">${SNOW_FLAKES_SVG}</g>
      <g class="msc-cloud-sway" fill="${phase === 'night' ? '#334155' : '#94a3b8'}" opacity="0.92" style="--d:18s;--del:-4s">
        <ellipse cx="52" cy="20" rx="42" ry="16"/><ellipse cx="122" cy="18" rx="50" ry="18"/><ellipse cx="176" cy="22" rx="36" ry="16"/>
      </g>
      <path d="M0 146 Q55 135 110 146 T200 142 L200 165 L0 165 Z" fill="#f8fafc" opacity="${phase === 'night' ? 0.75 : 0.95}"/>
    `;
  } else if (weather === 'fog') {
    const fogTint = phase === 'night' ? '#cbd5e1' : '#ffffff';
    weatherSvg = `
      <rect width="200" height="165" fill="#94a3b8" opacity="0.3"/>
      <rect class="msc-fog-band" x="-20" y="34" width="240" height="18" rx="9" fill="${fogTint}" opacity="0.46" style="--d:12s;--del:0s"/>
      <rect class="msc-fog-band" x="-20" y="68" width="240" height="22" rx="11" fill="${fogTint}" opacity="0.56" style="--d:15s;--del:-5s"/>
      <rect class="msc-fog-band" x="-20" y="106" width="240" height="20" rx="10" fill="${fogTint}" opacity="0.52" style="--d:13s;--del:-8s"/>
      <rect class="msc-fog-band" x="-20" y="138" width="240" height="18" rx="9" fill="${fogTint}" opacity="0.42" style="--d:17s;--del:-3s"/>
    `;
  } else if (weather === 'windy') {
    weatherSvg = `
      <g class="msc-cloud-drift" fill="${cloudPrimary}" opacity="0.85" style="--d:11s;--del:-3s">
        <ellipse cx="44" cy="44" rx="26" ry="10"/><ellipse cx="62" cy="40" rx="18" ry="12"/>
      </g>
      <g class="msc-cloud-drift" fill="${cloudSecondary}" opacity="0.74" style="--d:8.5s;--del:-5s">
        <ellipse cx="40" cy="84" rx="22" ry="8"/><ellipse cx="56" cy="81" rx="15" ry="9"/>
      </g>
      <g fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.65">
        <path class="msc-wind-streak" d="M0 64 L52 64 Q62 64 62 56 Q62 50 55 50" style="--d:3.2s;--del:-0.6s"/>
        <path class="msc-wind-streak" d="M0 112 L68 112 Q78 112 78 120 Q78 126 70 126" style="--d:3.8s;--del:-2.1s"/>
        <path class="msc-wind-streak" d="M0 138 L44 138" style="--d:2.8s;--del:-1.3s"/>
      </g>
    `;
  }

  const svg = `<svg viewBox="0 0 200 165" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">${skyStops[phase] || skyStops.day}</linearGradient>
      <radialGradient id="${glowId}" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#fef08a" stop-opacity="0.95"/>
        <stop offset="45%" stop-color="#fde047" stop-opacity="0.48"/>
        <stop offset="100%" stop-color="#fde047" stop-opacity="0"/>
      </radialGradient>
      ${
        blurStd > 0
          ? `<filter id="${blurId}" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="${blurStd}" />
            </filter>`
          : ''
      }
    </defs>
    <rect width="200" height="165" fill="url(#${gradId})"/>
    ${celestialSvg}
    ${weatherSvg}
    ${showBirds ? BIRDS_FLOCK_SVG : ''}
  </svg>`;

  DYNAMIC_SCENE_CACHE.set(cacheKey, svg);
  return svg;
}

function clamp(val, min, max) {
  return Math.min(max, Math.max(min, val));
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function resolveLang(configLang, hass) {
  if (configLang && configLang !== 'auto') {
    const base = String(configLang).toLowerCase().split(/[-_]/)[0];
    if (TRANSLATIONS[base]) return base;
  }
  const haLang = (hass?.language || hass?.locale?.language || document.documentElement.lang || 'en')
    .toLowerCase()
    .split(/[-_]/)[0];
  return TRANSLATIONS[haLang] ? haLang : 'en';
}

function t(lang, key) {
  return (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || TRANSLATIONS.en[key] || key;
}

function fireEvent(node, type, detail = {}, options = {}) {
  const event = new CustomEvent(type, {
    bubbles: options.bubbles !== undefined ? options.bubbles : true,
    cancelable: Boolean(options.cancelable),
    composed: options.composed !== undefined ? options.composed : true,
    detail,
  });
  node.dispatchEvent(event);
  return event;
}

function triggerHaptic(node, enabled, type = 'selection') {
  if (!enabled) return;
  try {
    fireEvent(node, 'haptic', type);
    if (navigator && typeof navigator.vibrate === 'function') {
      navigator.vibrate(type === 'failure' ? [25, 30, 25] : 10);
    }
  } catch (_) {
    // Ignore haptic errors on unsupported browsers
  }
}

function getSlatColors(colorKey) {
  if (!colorKey) return SLAT_THEMES.gray;
  const raw = String(colorKey).trim();
  const key = raw.toLowerCase();
  if (SLAT_THEMES[key]) return SLAT_THEMES[key];
  const isValidCssColor =
    typeof CSS !== 'undefined' &&
    typeof CSS.supports === 'function' &&
    CSS.supports('color', raw);
  if (!isValidCssColor) return SLAT_THEMES.gray;
  return {
    base: raw,
    light: `color-mix(in srgb, ${raw} 78%, white)`,
    dark: `color-mix(in srgb, ${raw} 72%, black)`,
    bar: `color-mix(in srgb, ${raw} 60%, black)`,
  };
}

function resolveCoverType(explicitType, cardType, stateObj) {
  const raw = explicitType || cardType || 'auto';
  if (raw !== 'auto' && COVER_TYPES.includes(raw)) {
    return raw;
  }
  const dc = String(stateObj?.attributes?.device_class || '').toLowerCase();
  if (dc === 'curtain') return 'curtain';
  if (dc === 'shade') return 'roller';
  if (dc === 'blind') return 'venetian';
  return 'shutter';
}

function resolveSunPhase(hass) {
  const sun = hass?.states?.['sun.sun'];
  if (!sun) return 'day';
  const elev = Number(sun.attributes?.elevation);
  const rising = Boolean(sun.attributes?.rising);
  if (!Number.isNaN(elev) && elev >= -6 && elev <= 10) {
    return rising ? 'sunrise' : 'sunset';
  }
  return sun.state === 'below_horizon' ? 'night' : 'day';
}

/* =========================================================================
 * Modular Weather Provider Architecture (v2.0.1)
 * ========================================================================= */

/**
 * Normalizes any standard Home Assistant or third-party weather state string
 * into one of the card's 10 visual scene conditions.
 */
function normalizeWeatherState(rawState) {
  const state = String(rawState || '').trim().toLowerCase();
  if (!state || state === 'unknown' || state === 'unavailable' || state === 'none') {
    return null;
  }
  switch (state) {
    case 'partlycloudy':
    case 'partly-cloudy':
    case 'partly_cloudy':
    case 'mostly-cloudy':
    case 'mostly_cloudy':
    case 'broken-clouds':
    case 'scattered-clouds':
    case 'few-clouds':
      return 'partlycloudy';
    case 'cloudy':
    case 'overcast':
      return 'cloudy';
    case 'rainy':
    case 'rain':
    case 'drizzle':
    case 'light-rain':
    case 'light_rain':
    case 'showers':
    case 'scattered-showers':
      return 'rainy';
    case 'pouring':
    case 'heavy-rain':
    case 'heavy_rain':
    case 'downpour':
      return 'pouring';
    case 'lightning':
    case 'lightning-rainy':
    case 'lightning_rainy':
    case 'thunderstorm':
    case 'thundershowers':
      return 'lightning';
    case 'snowy':
    case 'snow':
    case 'light-snow':
    case 'flurries':
    case 'sleet':
      return 'snowy';
    case 'snowy-rainy':
    case 'snowy_rainy':
    case 'heavy-snow':
    case 'heavy_snow':
    case 'blizzard':
    case 'hail':
      return 'heavy_snow';
    case 'fog':
    case 'foggy':
    case 'mist':
    case 'haze':
    case 'smoke':
    case 'dust':
      return 'fog';
    case 'windy':
    case 'windy-variant':
    case 'windy_variant':
    case 'breezy':
    case 'gale':
      return 'windy';
    case 'sunny':
    case 'clear':
    case 'clear-night':
    case 'clear_night':
    case 'clear-day':
    case 'fair':
      return 'clear';
    default:
      if (state.includes('lightning') || state.includes('thunder')) return 'lightning';
      if (state.includes('pouring') || (state.includes('heavy') && state.includes('rain'))) return 'pouring';
      if (state.includes('rain') || state.includes('drizzle') || state.includes('shower')) return 'rainy';
      if (state.includes('snow') || state.includes('hail') || state.includes('sleet')) return 'snowy';
      if (state.includes('fog') || state.includes('mist') || state.includes('haze')) return 'fog';
      if (state.includes('wind')) return 'windy';
      if (state.includes('partly') && state.includes('cloud')) return 'partlycloudy';
      if (state.includes('cloud') || state.includes('overcast')) return 'cloudy';
      if (state.includes('clear') || state.includes('sunny')) return 'clear';
      return null;
  }
}

/**
 * Enriches standard HA weather entities with official state attributes
 * (cloud_coverage, wind_speed, precipitation) when state is generic or ambiguous.
 */
function enrichFromStandardAttributes(baseCondition, stateObj) {
  if (!stateObj?.attributes) return baseCondition;
  const attrs = stateObj.attributes;
  const precip = Number(attrs.precipitation);
  const cloudCoverage = Number(attrs.cloud_coverage);
  const windSpeed = Number(attrs.wind_speed);

  if (!Number.isNaN(precip) && precip > 0 && (baseCondition === 'clear' || baseCondition === 'partlycloudy' || baseCondition === 'cloudy')) {
    return precip >= 5 ? 'pouring' : 'rainy';
  }

  if (baseCondition === 'clear' && !Number.isNaN(cloudCoverage)) {
    if (cloudCoverage >= 85) return 'cloudy';
    if (cloudCoverage >= 35) return 'partlycloudy';
  }

  if ((baseCondition === 'clear' || baseCondition === 'partlycloudy') && !Number.isNaN(windSpeed) && windSpeed >= 45) {
    return 'windy';
  }

  return baseCondition;
}

/**
 * Resolves live IMS (Israel Meteorological Service / IMS Envista / Yerushamayim)
 * weather conditions using companion sensors when the station entity reports sunny or unknown.
 */
function resolveImsCompanionWeather(stateObj, hass) {
  if (!hass?.states) return null;

  // 1. Live rain binary sensor (e.g. binary_sensor.ims_is_raining)
  const rainBinaryIds = Object.keys(hass.states).filter(
    (eid) =>
      eid.startsWith('binary_sensor.') &&
      (eid === 'binary_sensor.ims_is_raining' ||
        (eid.toLowerCase().includes('ims') && eid.toLowerCase().includes('rain')))
  );
  const isRainingOn = rainBinaryIds.some((eid) => hass.states[eid]?.state === 'on');

  // 2. Live precipitation sensors (e.g. sensor.ims_precipitation, sensor.*_rain)
  let maxPrecipMm = 0;
  const precipCandidateIds = [
    'sensor.ims_precipitation',
    ...Object.keys(hass.states).filter((eid) => {
      const low = eid.toLowerCase();
      return (
        low.startsWith('sensor.') &&
        (low.includes('ims') || low.includes('givat_ram')) &&
        (low.includes('precipitation') || low.endsWith('_rain')) &&
        !low.includes('probability')
      );
    }),
  ];

  for (const eid of precipCandidateIds) {
    const val = Number(hass.states[eid]?.state);
    if (!Number.isNaN(val) && val > maxPrecipMm) {
      maxPrecipMm = val;
    }
  }

  // 3. Daily/Hourly forecast sensor (sensor.ims_forecast_today)
  const forecastToday = hass.states['sensor.ims_forecast_today'];
  const forecastIcon = String(forecastToday?.attributes?.icon || '').toLowerCase();
  const forecastWeatherText = String(forecastToday?.attributes?.weather?.value || '');

  if (isRainingOn || maxPrecipMm > 0) {
    if (maxPrecipMm >= 5 || forecastIcon.includes('pouring')) return 'pouring';
    if (forecastIcon.includes('lightning')) return 'lightning';
    return 'rainy';
  }

  // 4. Fallback to hourly/daily forecast when station state is unknown/unavailable
  const primaryNormalized = normalizeWeatherState(stateObj?.state);
  if (!primaryNormalized && forecastToday?.attributes) {
    const nowHour = `${String(new Date().getHours()).padStart(2, '0')}:00`;
    const hourlyEntry = forecastToday.attributes[nowHour];
    const hourIcon = String(hourlyEntry?.weather?.icon || forecastIcon || '').toLowerCase();
    const hourText = String(hourlyEntry?.weather?.value || forecastWeatherText || '');

    if (hourIcon.includes('lightning') || hourText.includes('רעמים')) return 'lightning';
    if (hourIcon.includes('pouring') || hourText.includes('גשום')) return 'pouring';
    if (hourIcon.includes('rainy') || hourText.includes('גשם')) return 'rainy';
    if (hourIcon.includes('snowy') || hourText.includes('שלג')) return 'snowy';
    if (hourIcon.includes('partly-cloudy') || hourText.includes('מעונן חלקית')) return 'partlycloudy';
    if (hourIcon.includes('cloudy') || hourText.includes('מעונן')) return 'cloudy';
    if (hourIcon.includes('sunny') || hourText.includes('בהיר')) return 'clear';
  }

  return primaryNormalized;
}

/**
 * Modular registry of weather provider adapters.
 * Add new regional or specialized weather provider adapters here without touching card rendering.
 */
const WEATHER_ADAPTERS = [
  {
    id: 'ims',
    match(entityId, stateObj) {
      const id = String(entityId || '').toLowerCase();
      const friendly = String(stateObj?.attributes?.friendly_name || '').toLowerCase();
      const attr = String(stateObj?.attributes?.attribution || '').toLowerCase();
      return (
        id.includes('ims') ||
        id.includes('yerushamayim') ||
        id.includes('jerusalem_givat_ram') ||
        friendly.includes('ims') ||
        attr.includes('ims')
      );
    },
    resolve(_entityId, stateObj, hass) {
      const condition = resolveImsCompanionWeather(stateObj, hass);
      const isRaining = hass?.states?.['binary_sensor.ims_is_raining']?.state || '';
      const precip = hass?.states?.['sensor.ims_precipitation']?.state || '';
      const forecast = hass?.states?.['sensor.ims_forecast_today']?.attributes?.icon || '';
      return {
        condition,
        signature: `ims:${stateObj?.state || ''}:${isRaining}:${precip}:${forecast}`,
      };
    },
  },
  {
    id: 'standard_ha',
    match() {
      return true;
    },
    resolve(_entityId, stateObj) {
      const base = normalizeWeatherState(stateObj?.state);
      const condition = base ? enrichFromStandardAttributes(base, stateObj) : null;
      const cc = stateObj?.attributes?.cloud_coverage ?? '';
      const pr = stateObj?.attributes?.precipitation ?? '';
      return {
        condition,
        signature: `std:${stateObj?.state || ''}:${cc}:${pr}`,
      };
    },
  },
];

function findWeatherAdapter(entityId, stateObj) {
  return (
    WEATHER_ADAPTERS.find((adapter) => adapter.match(entityId, stateObj)) ||
    WEATHER_ADAPTERS[WEATHER_ADAPTERS.length - 1]
  );
}

/**
 * Resolves the target weather entity ID:
 * - Uses explicitly configured entity if provided
 * - Defaults to `weather.home` (Home Assistant standard default)
 * - Falls back to the first available `weather.*` entity if `weather.home` is absent
 */
function resolveDefaultWeatherEntityId(weatherEntityId, hass) {
  if (weatherEntityId && String(weatherEntityId).trim()) {
    return String(weatherEntityId).trim();
  }
  if (!hass?.states) return 'weather.home';
  if (hass.states['weather.home']) {
    return 'weather.home';
  }
  return Object.keys(hass.states).find((id) => id.startsWith('weather.')) || 'weather.home';
}

function resolveWeatherSnapshot(weatherEntityId, hass) {
  const entityId = resolveDefaultWeatherEntityId(weatherEntityId, hass);
  const stateObj = entityId ? hass?.states?.[entityId] : null;
  const adapter = findWeatherAdapter(entityId, stateObj);
  const primaryResult = adapter.resolve(entityId, stateObj, hass);

  if (primaryResult?.condition) {
    return {
      condition: primaryResult.condition,
      signature: `${adapter.id}|${primaryResult.signature}`,
    };
  }

  // Fallback chain: try weather.home if a custom entity was unavailable/unknown
  if (entityId !== 'weather.home' && hass?.states?.['weather.home']) {
    const homeObj = hass.states['weather.home'];
    const homeAdapter = findWeatherAdapter('weather.home', homeObj);
    const homeResult = homeAdapter.resolve('weather.home', homeObj, hass);
    if (homeResult?.condition) {
      return {
        condition: homeResult.condition,
        signature: `fallback:${homeAdapter.id}|${homeResult.signature}`,
      };
    }
  }

  // Secondary fallback: first healthy weather.* entity in Home Assistant
  if (hass?.states) {
    for (const id of Object.keys(hass.states)) {
      if (id.startsWith('weather.') && id !== entityId && id !== 'weather.home') {
        const candidateObj = hass.states[id];
        const candidateAdapter = findWeatherAdapter(id, candidateObj);
        const candidateResult = candidateAdapter.resolve(id, candidateObj, hass);
        if (candidateResult?.condition) {
          return {
            condition: candidateResult.condition,
            signature: `fallback:${id}|${candidateResult.signature}`,
          };
        }
      }
    }
  }

  return {
    condition: 'clear',
    signature: 'default:clear',
  };
}

function resolveWindowBackground(entityBg, cardBg, weatherEntity, hass) {
  const raw = String(entityBg || cardBg || 'weather').trim();
  const lower = raw.toLowerCase();
  if (lower === 'weather') {
    const phase = resolveSunPhase(hass);
    const snapshot = resolveWeatherSnapshot(weatherEntity, hass);
    return {
      sig: `dyn:${phase}:${snapshot.condition}|${snapshot.signature}`,
      svg: buildDynamicSceneSvg(phase, snapshot.condition),
      customUrl: null,
    };
  }
  if (lower === 'auto') {
    const phase = resolveSunPhase(hass);
    return { sig: `dyn:${phase}:clear`, svg: buildDynamicSceneSvg(phase, 'clear'), customUrl: null };
  }
  if (lower === 'sunny') {
    return { sig: 'dyn:day:clear', svg: buildDynamicSceneSvg('day', 'clear'), customUrl: null };
  }
  if (lower === 'sunset') {
    return { sig: 'dyn:sunset:clear', svg: buildDynamicSceneSvg('sunset', 'clear'), customUrl: null };
  }
  if (lower === 'night') {
    return { sig: 'dyn:night:clear', svg: buildDynamicSceneSvg('night', 'clear'), customUrl: null };
  }
  if (lower === 'sky') {
    return { sig: 'sky', svg: '', customUrl: null };
  }
  if (STATIC_SCENES[lower]) {
    return { sig: lower, svg: STATIC_SCENES[lower], customUrl: null };
  }
  return { sig: `custom:${raw}`, svg: '', customUrl: raw };
}

class ModernShutterCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._config = null;
    this._hass = null;
    this._dragging = null;
    this._toastTimers = new Map();
    this._rendered = false;
    this._lastLang = null;
    this._lastRtl = null;
  }

  static getConfigElement() {
    return document.createElement('modern-shutter-card-editor');
  }

  static getStubConfig(hass) {
    let defaultEntity = 'cover.living_room_shutter';
    if (hass && hass.states) {
      const firstCover = Object.keys(hass.states).find((id) => id.startsWith('cover.'));
      if (firstCover) defaultEntity = firstCover;
    }
    const defaultWeather =
      hass?.states?.['weather.home']
        ? 'weather.home'
        : Object.keys(hass?.states || {}).find((id) => id.startsWith('weather.')) || 'weather.home';

    return {
      title: '',
      language: 'auto',
      cover_type: 'auto',
      compact: false,
      slats_color: 'gray',
      window_background: 'weather',
      weather_entity: defaultWeather,
      animate_background: true,
      buttons_position: 'left',
      show_group_controls: true,
      show_window_grid: true,
      show_presets: true,
      show_buttons: true,
      show_percentage: true,
      show_tilt: 'auto',
      invert_position: false,
      invert_percentage: false,
      disable_touch_drag: false,
      haptic: true,
      rtl: 'auto',
      presets: DEFAULT_PRESETS.map((p) => ({ ...p })),
      entities: [{ entity: defaultEntity }],
    };
  }

  setConfig(config) {
    if (!config) {
      throw new Error('Invalid configuration for Modern Shutter Card.');
    }

    let rawEntities = [];
    if (Array.isArray(config.entities) && config.entities.length > 0) {
      rawEntities = config.entities;
    } else if (typeof config.entity === 'string' && config.entity.trim()) {
      rawEntities = [{ entity: config.entity.trim() }];
    } else {
      throw new Error('Please define at least one cover entity in "entities" or "entity".');
    }

    const entities = rawEntities.map((item) => {
      if (typeof item === 'string') return { entity: item };
      if (!item || typeof item.entity !== 'string' || !item.entity.trim()) {
        throw new Error('Each item in "entities" must specify a valid "entity" ID.');
      }
      return { ...item };
    });

    this._config = {
      title: config.title || '',
      language: config.language || 'auto',
      cover_type: config.cover_type || 'auto',
      compact: Boolean(config.compact),
      slats_color: config.slats_color || config.color || 'gray',
      window_background: config.window_background || 'weather',
      weather_entity:
        config.weather_entity && String(config.weather_entity).trim()
          ? String(config.weather_entity).trim()
          : 'weather.home',
      animate_background: config.animate_background !== false,
      buttons_position: config.buttons_position === 'right' ? 'right' : 'left',
      show_group_controls: config.show_group_controls !== false,
      show_window_grid: config.show_window_grid !== false,
      show_presets: config.show_presets !== false,
      presets:
        Array.isArray(config.presets) && config.presets.length > 0
          ? config.presets
          : DEFAULT_PRESETS,
      show_buttons: config.show_buttons !== false,
      show_percentage: config.show_percentage !== false,
      show_tilt: config.show_tilt !== undefined ? config.show_tilt : 'auto',
      invert_position: Boolean(config.invert_position),
      invert_percentage: Boolean(config.invert_percentage),
      disable_touch_drag: Boolean(config.disable_touch_drag),
      haptic: config.haptic !== false,
      rtl: config.rtl !== undefined ? config.rtl : 'auto',
      entities,
    };

    this._rendered = false;
    this._renderStructure();
    if (this._hass) {
      this._updateAllStates();
    }
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._config) return;
    const currentLang = this._getLang();
    const currentRtl = this._isRtl();
    if (!this._rendered || currentLang !== this._lastLang || currentRtl !== this._lastRtl) {
      this._renderStructure();
    }
    this._updateAllStates();
  }

  getCardSize() {
    const count = this._config?.entities?.length || 1;
    if (this._config?.compact) return 5;
    return Math.max(4, count * 4 + (this._config?.title ? 1 : 0));
  }

  getGridOptions() {
    const count = this._config?.entities?.length || 1;
    if (this._config?.compact) {
      return { columns: 12, min_columns: 6, rows: 5, min_rows: 4 };
    }
    return { columns: 6, min_columns: 4, rows: Math.max(5, count * 5), min_rows: 4 };
  }

  _getLang() {
    return resolveLang(this._config?.language, this._hass);
  }

  _isRtl() {
    if (this._config?.rtl === true) return true;
    if (this._config?.rtl === false) return false;
    const lang = this._getLang();
    if (RTL_LANGS.has(lang)) return true;
    if (this._config?.language && this._config?.language !== 'auto') return false;
    const docDir = document.documentElement.dir || document.body.dir || '';
    return docDir === 'rtl';
  }

  _text(key) {
    return t(this._getLang(), key);
  }

  _getEntityConfig(index) {
    return this._config.entities[index];
  }

  _getResolvedCoverType(index) {
    const item = this._getEntityConfig(index);
    const stateObj = this._hass?.states?.[item.entity];
    return resolveCoverType(item.cover_type, this._config.cover_type, stateObj);
  }

  _isPercentageInverted(index) {
    const item = this._getEntityConfig(index);
    return item.invert_percentage !== undefined
      ? Boolean(item.invert_percentage)
      : Boolean(this._config.invert_percentage);
  }

  _getDisplayPercentage(index, openness) {
    const clamped = clamp(Math.round(openness), 0, 100);
    return this._isPercentageInverted(index) ? 100 - clamped : clamped;
  }

  _getOpenness(index) {
    const item = this._getEntityConfig(index);
    const stateObj = this._hass?.states?.[item.entity];
    const invert =
      item.invert_position !== undefined
        ? Boolean(item.invert_position)
        : this._config.invert_position;

    if (!stateObj) {
      return { openness: 100, available: false, state: 'unavailable', rawPos: null, invert };
    }

    const available = stateObj.state !== 'unavailable' && stateObj.state !== 'unknown';
    let rawPos = stateObj.attributes?.current_position;

    if (rawPos === undefined || rawPos === null || Number.isNaN(Number(rawPos))) {
      rawPos = stateObj.state === 'closed' ? 0 : 100;
    } else {
      rawPos = clamp(Math.round(Number(rawPos)), 0, 100);
    }

    const openness = invert ? 100 - rawPos : rawPos;
    return { openness, available, state: stateObj.state, rawPos, invert, stateObj };
  }

  _isWindowOpen(item) {
    if (!item.window_sensor || !this._hass?.states) return false;
    const sensor = this._hass.states[item.window_sensor];
    if (!sensor) return false;
    return sensor.state === 'on' || sensor.state === 'open';
  }

  _shouldBlockClose(item, targetOpenness, currentOpenness) {
    if (!item.block_close_if_open) return false;
    if (!this._isWindowOpen(item)) return false;
    return targetOpenness < currentOpenness;
  }

  _showBlockedWarning(index) {
    triggerHaptic(this, this._config.haptic, 'failure');
    const tile = this.shadowRoot.querySelector(`.shutter-tile[data-index="${index}"]`);
    if (!tile) return;
    const toast = tile.querySelector('.blocked-toast');
    const win = tile.querySelector('.window-frame');
    if (win) {
      win.classList.remove('shake');
      void win.offsetWidth;
      win.classList.add('shake');
    }
    if (toast) {
      toast.textContent = this._text('closeBlocked');
      toast.classList.add('visible');
      if (this._toastTimers.has(index)) clearTimeout(this._toastTimers.get(index));
      this._toastTimers.set(index, setTimeout(() => toast.classList.remove('visible'), 2600));
    }
  }

  _setPosition(index, targetOpenness) {
    const item = this._getEntityConfig(index);
    const info = this._getOpenness(index);
    if (!info.available) return;

    const clampedOpenness = clamp(Math.round(targetOpenness), 0, 100);
    if (this._shouldBlockClose(item, clampedOpenness, info.openness)) {
      this._showBlockedWarning(index);
      return;
    }

    const rawTarget = info.invert ? 100 - clampedOpenness : clampedOpenness;
    triggerHaptic(this, this._config.haptic, 'selection');
    this._hass.callService('cover', 'set_cover_position', {
      entity_id: item.entity,
      position: rawTarget,
    });
  }

  _callCoverAction(index, action, silentHaptic = false) {
    const item = this._getEntityConfig(index);
    const info = this._getOpenness(index);
    if (!info.available) return;

    if (action === 'down' && this._shouldBlockClose(item, 0, info.openness)) {
      this._showBlockedWarning(index);
      return;
    }

    let service = 'stop_cover';
    if (action === 'up') service = info.invert ? 'close_cover' : 'open_cover';
    else if (action === 'down') service = info.invert ? 'open_cover' : 'close_cover';

    if (!silentHaptic) triggerHaptic(this, this._config.haptic, 'light');
    this._hass.callService('cover', service, { entity_id: item.entity });
  }

  _callGroupAction(action) {
    if (!this._config?.entities?.length) return;
    triggerHaptic(this, this._config.haptic, 'light');
    this._config.entities.forEach((_, idx) => this._callCoverAction(idx, action, true));
  }

  _setTilt(index, tiltValue) {
    const item = this._getEntityConfig(index);
    triggerHaptic(this, this._config.haptic, 'selection');
    this._hass.callService('cover', 'set_cover_tilt_position', {
      entity_id: item.entity,
      tilt_position: clamp(Math.round(tiltValue), 0, 100),
    });
  }

  _openMoreInfo(entityId) {
    fireEvent(this, 'hass-more-info', { entityId });
  }

  _updateControlIcons(tile, coverType) {
    const lang = this._getLang();
    const isHoriz = HORIZONTAL_TYPES.has(coverType);
    const upBtn = tile.querySelector('.ctrl-btn[data-action="up"]');
    const downBtn = tile.querySelector('.ctrl-btn[data-action="down"]');

    if (upBtn) {
      upBtn.innerHTML = isHoriz ? ICONS.openHoriz : ICONS.up;
      const lbl = t(lang, isHoriz ? 'openAction' : 'up');
      upBtn.setAttribute('aria-label', lbl);
      upBtn.setAttribute('title', lbl);
    }
    if (downBtn) {
      downBtn.innerHTML = isHoriz ? ICONS.closeHoriz : ICONS.down;
      const lbl = t(lang, isHoriz ? 'closeAction' : 'down');
      downBtn.setAttribute('aria-label', lbl);
      downBtn.setAttribute('title', lbl);
    }
  }

  _updateGroupIcons() {
    const groupBar = this.shadowRoot.querySelector('.group-controls');
    if (!groupBar) return;
    const allHoriz =
      this._config.entities.length > 0 &&
      this._config.entities.every((_, idx) => HORIZONTAL_TYPES.has(this._getResolvedCoverType(idx)));
    const upBtn = groupBar.querySelector('.group-btn[data-group-action="up"]');
    const downBtn = groupBar.querySelector('.group-btn[data-group-action="down"]');
    if (upBtn) upBtn.innerHTML = allHoriz ? ICONS.openHoriz : ICONS.up;
    if (downBtn) downBtn.innerHTML = allHoriz ? ICONS.closeHoriz : ICONS.down;
  }

  _applyWindowBackground(tile, item) {
    const sceneEl = tile.querySelector('.window-scene');
    if (!sceneEl) return;
    const resolved = resolveWindowBackground(
      item.window_background,
      this._config.window_background,
      item.weather_entity || this._config.weather_entity,
      this._hass
    );
    if (sceneEl.dataset.bgSig === resolved.sig) return;
    sceneEl.dataset.bgSig = resolved.sig;

    if (resolved.customUrl) {
      const safeUrl = resolved.customUrl.replace(/"/g, '%22').replace(/'/g, '%27');
      sceneEl.innerHTML = '';
      sceneEl.style.backgroundImage = `url("${safeUrl}")`;
      sceneEl.style.backgroundSize = 'cover';
      sceneEl.style.backgroundPosition = 'center';
    } else {
      sceneEl.style.backgroundImage = '';
      sceneEl.innerHTML = resolved.svg || '';
    }
  }

  _renderStructure() {
    if (!this._config) return;
    const lang = this._getLang();
    const isRtl = this._isRtl();
    this._lastLang = lang;
    this._lastRtl = isRtl;
    const compact = this._config.compact;
    const buttonsRight = this._config.buttons_position === 'right';
    const animateBg = this._config.animate_background !== false;
    const showGroupControls =
      this._config.show_group_controls !== false && this._config.entities.length > 1;
    const allHoriz =
      this._config.entities.length > 0 &&
      this._config.entities.every((_, idx) => HORIZONTAL_TYPES.has(this._getResolvedCoverType(idx)));

    const headerHtml =
      this._config.title || showGroupControls
        ? `<div class="card-header-bar">
            ${this._config.title ? `<div class="card-header-title">${escapeHtml(this._config.title)}</div>` : '<div></div>'}
            ${
              showGroupControls
                ? `<div class="group-controls">
                    <button type="button" class="group-btn" data-group-action="up" aria-label="${escapeHtml(t(lang, 'openAll'))}" title="${escapeHtml(t(lang, 'openAll'))}">
                      ${allHoriz ? ICONS.openHoriz : ICONS.up}
                    </button>
                    <button type="button" class="group-btn stop-btn" data-group-action="stop" aria-label="${escapeHtml(t(lang, 'stopAll'))}" title="${escapeHtml(t(lang, 'stopAll'))}">
                      ${ICONS.stop}
                    </button>
                    <button type="button" class="group-btn" data-group-action="down" aria-label="${escapeHtml(t(lang, 'closeAll'))}" title="${escapeHtml(t(lang, 'closeAll'))}">
                      ${allHoriz ? ICONS.closeHoriz : ICONS.down}
                    </button>
                  </div>`
                : ''
            }
          </div>`
        : '';

    const tilesHtml = this._config.entities
      .map((item, idx) => {
        const initialType = this._getResolvedCoverType(idx);
        const isHoriz = HORIZONTAL_TYPES.has(initialType);

        const presetsHtml = this._config.show_presets
          ? `<div class="presets-row">
              ${this._config.presets
                .map(
                  (p) => `
                <button
                  type="button"
                  class="preset-btn"
                  data-index="${idx}"
                  data-pos="${clamp(Number(p.position) || 0, 0, 100)}"
                  title="${escapeHtml(p.label)} (${clamp(Number(p.position) || 0, 0, 100)}%)"
                >${escapeHtml(p.label)}</button>`
                )
                .join('')}
            </div>`
          : '';

        const upLabel = t(lang, isHoriz ? 'openAction' : 'up');
        const downLabel = t(lang, isHoriz ? 'closeAction' : 'down');
        const buttonsHtml = this._config.show_buttons
          ? `<div class="controls-col">
              <button type="button" class="ctrl-btn" data-action="up" data-index="${idx}" aria-label="${escapeHtml(upLabel)}" title="${escapeHtml(upLabel)}">
                ${isHoriz ? ICONS.openHoriz : ICONS.up}
              </button>
              <button type="button" class="ctrl-btn stop-btn" data-action="stop" data-index="${idx}" aria-label="${escapeHtml(t(lang, 'stop'))}" title="${escapeHtml(t(lang, 'stop'))}">
                ${ICONS.stop}
              </button>
              <button type="button" class="ctrl-btn" data-action="down" data-index="${idx}" aria-label="${escapeHtml(downLabel)}" title="${escapeHtml(downLabel)}">
                ${isHoriz ? ICONS.closeHoriz : ICONS.down}
              </button>
            </div>`
          : '';

        const windowGridHtml = this._config.show_window_grid
          ? '<div class="window-cross-v"></div><div class="window-cross-h"></div>'
          : '';

        return `
          <div
            class="shutter-tile"
            data-index="${idx}"
            data-cover-type="${escapeHtml(initialType)}"
          >
            <div class="tile-header">
              <button type="button" class="entity-title" data-more-info="${escapeHtml(item.entity)}">
                <span class="name-text">${escapeHtml(item.name || item.entity)}</span>
              </button>
              <span class="state-pill"></span>
            </div>

            <div class="shutter-stage ${buttonsRight ? 'buttons-right' : ''}">
              ${buttonsHtml}
              <div class="window-wrapper">
                <div class="window-frame" data-index="${idx}" role="slider" aria-valuemin="0" aria-valuemax="100" tabindex="0">
                  <div class="window-sky">
                    <div class="window-scene"></div>
                    ${windowGridHtml}
                    <div class="window-glare"></div>
                  </div>

                  <div class="shutter-curtain">
                    <div class="shutter-slats">
                      <div class="venetian-cord cord-left"></div>
                      <div class="venetian-cord cord-right"></div>
                    </div>
                    <div class="shutter-bottom-bar">
                      <span class="drag-pill"></span>
                    </div>
                  </div>

                  <div class="curtain-rod">
                    <span class="rod-cap rod-cap-l"></span>
                    <span class="rod-cap rod-cap-r"></span>
                  </div>
                  <div class="curtain-panel curtain-panel-left">
                    <div class="curtain-fabric"></div>
                    <div class="curtain-hem-edge"><span class="drag-pill-v"></span></div>
                  </div>
                  <div class="curtain-panel curtain-panel-right">
                    <div class="curtain-hem-edge"><span class="drag-pill-v"></span></div>
                    <div class="curtain-fabric"></div>
                  </div>

                  <div class="window-pelmet"></div>
                  ${this._config.show_percentage ? '<div class="pct-badge">100%</div>' : ''}
                  <div class="motion-badge" aria-hidden="true"></div>
                  <div class="window-sensor-badge" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg>
                    <span class="sensor-label"></span>
                  </div>
                  <div class="blocked-toast" role="alert"></div>
                </div>
              </div>
            </div>

            <div class="tilt-row" data-index="${idx}" style="display:none;">
              <span class="tilt-label">
                <svg viewBox="0 0 24 24"><path d="M3 5h18v2H3V5zm0 6h18v2H3v-2zm0 6h18v2H3v-2z"/></svg>
                <span class="tilt-text">${escapeHtml(t(lang, 'tilt'))}</span>
              </span>
              <input type="range" class="tilt-slider" min="0" max="100" value="50" data-index="${idx}" />
              <span class="tilt-val">50%</span>
            </div>

            ${presetsHtml}
          </div>
        `;
      })
      .join('');

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          --msc-radius: var(--ha-card-border-radius, 14px);
          --msc-bg: var(--ha-card-background, var(--card-background-color, #ffffff));
          --msc-text: var(--primary-text-color, #1f2937);
          --msc-subtext: var(--secondary-text-color, #6b7280);
          --msc-primary: var(--primary-color, #03a9f4);
          --msc-divider: var(--divider-color, rgba(128, 128, 128, 0.2));
        }

        ha-card {
          background: var(--msc-bg);
          border-radius: var(--msc-radius);
          padding: 14px;
          color: var(--msc-text);
          box-sizing: border-box;
          overflow: hidden;
        }

        .card-header-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin: 0 0 12px 0;
        }

        .card-header-title {
          font-size: 1.05rem;
          font-weight: 600;
          margin: 0;
          color: var(--msc-text);
          letter-spacing: -0.01em;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .group-controls {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-shrink: 0;
        }

        .group-btn {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          border: 1px solid var(--msc-divider);
          background: var(--msc-bg);
          color: var(--msc-text);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          padding: 0;
          transition: background 0.15s ease, transform 0.1s ease, border-color 0.15s ease, color 0.15s ease;
        }

        .group-btn:hover { border-color: var(--msc-primary); color: var(--msc-primary); }
        .group-btn:active { transform: scale(0.92); }
        .group-btn svg { width: 20px; height: 20px; fill: currentColor; }
        .group-btn.stop-btn svg { width: 13px; height: 13px; }

        .shutters-container { display: flex; flex-direction: column; gap: 16px; }
        .shutters-container.compact {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 12px;
        }

        .shutter-tile {
          display: flex;
          flex-direction: column;
          gap: 10px;
          padding: 10px;
          border-radius: 12px;
          background: rgba(127, 127, 127, 0.05);
          border: 1px solid var(--msc-divider);
          transition: opacity 0.2s ease;
        }

        .shutter-tile.unavailable { opacity: 0.55; }

        .tile-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }

        .entity-title {
          background: none;
          border: none;
          padding: 0;
          margin: 0;
          font: inherit;
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--msc-text);
          cursor: pointer;
          text-align: start;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .entity-title:hover { color: var(--msc-primary); }

        .state-pill {
          font-size: 0.75rem;
          font-weight: 500;
          color: var(--msc-subtext);
          background: rgba(127, 127, 127, 0.12);
          padding: 2px 8px;
          border-radius: 999px;
          white-space: nowrap;
        }

        .state-pill.moving {
          color: var(--msc-primary);
          background: color-mix(in srgb, var(--msc-primary) 15%, transparent);
        }

        .shutter-stage {
          display: flex;
          flex-direction: row;
          direction: ltr;
          align-items: center;
          justify-content: center;
          gap: 12px;
        }

        .shutter-stage.buttons-right { flex-direction: row-reverse; }
        .shutters-container.compact .shutter-stage { gap: 6px; }

        .controls-col { display: flex; flex-direction: column; justify-content: center; gap: 8px; }

        .ctrl-btn {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          border: 1px solid var(--msc-divider);
          background: var(--msc-bg);
          color: var(--msc-text);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          padding: 0;
          transition: background 0.15s ease, transform 0.1s ease, border-color 0.15s ease;
        }

        .shutters-container.compact .ctrl-btn { width: 32px; height: 32px; border-radius: 8px; }
        .ctrl-btn:hover { border-color: var(--msc-primary); color: var(--msc-primary); }
        .ctrl-btn:active { transform: scale(0.93); }
        .ctrl-btn svg { width: 22px; height: 22px; fill: currentColor; }
        .ctrl-btn.stop-btn svg { width: 15px; height: 15px; }

        .window-wrapper { flex: 1; max-width: 190px; min-width: 0; }
        .shutter-tile[data-cover-type="curtain"] .window-wrapper,
        .shutter-tile[data-cover-type="curtain_left"] .window-wrapper,
        .shutter-tile[data-cover-type="curtain_right"] .window-wrapper { max-width: 230px; }

        .window-frame {
          position: relative;
          width: 100%;
          height: 165px;
          border-radius: 10px;
          overflow: hidden;
          border: 3px solid color-mix(in srgb, var(--msc-text) 18%, transparent);
          box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.16);
          cursor: ns-resize;
          touch-action: none;
          user-select: none;
          -webkit-user-select: none;
          box-sizing: border-box;
        }

        ha-card.no-touch-drag .window-frame {
          cursor: default;
          touch-action: pan-y;
        }

        .shutter-tile[data-cover-type="curtain"] .window-frame,
        .shutter-tile[data-cover-type="curtain_left"] .window-frame,
        .shutter-tile[data-cover-type="curtain_right"] .window-frame { cursor: ew-resize; }
        .shutters-container.compact .window-frame { height: 130px; }

        .window-sky {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, #7cc4fa 0%, #c6e6fd 58%, #eef7ff 100%);
        }

        @media (prefers-color-scheme: dark) {
          .window-sky {
            background: linear-gradient(180deg, #1d3557 0%, #3a5a82 60%, #5c7fa3 100%);
          }
        }

        .window-scene { position: absolute; inset: 0; pointer-events: none; }
        .window-scene svg { display: block; width: 100%; height: 100%; }

        /* ================= Seamless Time-of-Day & Weather Animations ================= */
        .msc-sun-pulse {
          transform-box: fill-box;
          transform-origin: center;
          animation: msc-sun-glow 5s ease-in-out infinite;
        }
        .msc-sun-rays { animation: msc-sun-spin 28s linear infinite; }
        .msc-sun-rise { animation: msc-sun-bob-up 8s ease-in-out infinite; }
        .msc-sun-set { animation: msc-sun-bob-down 8s ease-in-out infinite; }
        .msc-bird-flight { animation: msc-bird-fly var(--d, 17s) linear var(--del, 0s) infinite; }
        .msc-bird-wing { animation: msc-wing-flap var(--d, 0.8s) ease-in-out var(--del, 0s) infinite; }
        .msc-star-twinkle { animation: msc-twinkle var(--d, 3.5s) ease-in-out var(--del, 0s) infinite; }
        .msc-cloud-sway { animation: msc-sway var(--d, 18s) ease-in-out var(--del, 0s) infinite; }
        .msc-cloud-drift { animation: msc-drift var(--d, 28s) linear var(--del, 0s) infinite; }
        .msc-wave-sway { animation: msc-wave var(--d, 7s) ease-in-out var(--del, 0s) infinite; }
        .msc-rain-drop { animation: msc-rain var(--d, 0.9s) linear var(--del, 0s) infinite; }
        .msc-snow-flake { animation: msc-snow var(--d, 4.5s) linear var(--del, 0s) infinite; }
        .msc-fog-band { animation: msc-fog var(--d, 14s) ease-in-out var(--del, 0s) infinite; }
        .msc-wind-streak { animation: msc-wind var(--d, 3.2s) linear var(--del, 0s) infinite; }
        .msc-lightning-flash { opacity: 0; animation: msc-flash 6.5s linear infinite; }
        .msc-lightning-bolt { opacity: 0; animation: msc-bolt 6.5s linear infinite; }

        ha-card.no-anim .window-scene * { animation: none !important; }
        ha-card.no-anim .msc-rain-drop { transform: translateY(72px); }
        ha-card.no-anim .msc-snow-flake { transform: translateY(78px); }
        ha-card.no-anim .msc-wind-streak { transform: translateX(65px); }
        ha-card.no-anim .msc-bird-flight { transform: translate(62px, -4px); }
        ha-card.no-anim .msc-lightning-bolt { opacity: 0.9; }

        @media (prefers-reduced-motion: reduce) {
          .window-scene * { animation: none !important; }
          .msc-rain-drop { transform: translateY(72px); }
          .msc-snow-flake { transform: translateY(78px); }
          .msc-bird-flight { transform: translate(62px, -4px); }
        }

        @keyframes msc-sun-glow {
          0%, 100% { transform: scale(1); opacity: 0.9; }
          50% { transform: scale(1.08); opacity: 0.65; }
        }
        @keyframes msc-sun-spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes msc-sun-bob-up {
          0%, 100% { transform: translateY(4px); }
          50% { transform: translateY(-4px); }
        }
        @keyframes msc-sun-bob-down {
          0%, 100% { transform: translateY(-4px); }
          50% { transform: translateY(4px); }
        }
        @keyframes msc-bird-fly {
          0% { transform: translate(-45px, 6px); opacity: 0; }
          10% { opacity: 1; }
          50% { transform: translate(95px, -8px); opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translate(235px, 4px); opacity: 0; }
        }
        @keyframes msc-wing-flap {
          0%, 100% { transform: scaleY(1); }
          50% { transform: scaleY(-0.55); }
        }
        @keyframes msc-twinkle { 0%, 100% { opacity: 0.92; } 50% { opacity: 0.25; } }
        @keyframes msc-sway { 0%, 100% { transform: translateX(-8px); } 50% { transform: translateX(8px); } }
        @keyframes msc-drift { 0% { transform: translateX(-115px); } 100% { transform: translateX(235px); } }
        @keyframes msc-wave { 0%, 100% { transform: translateX(-6px); } 50% { transform: translateX(6px); } }
        @keyframes msc-rain {
          0% { transform: translate(6px, -22px); }
          100% { transform: translate(-22px, 185px); }
        }
        @keyframes msc-snow {
          0% { transform: translate(0px, -12px); }
          25% { transform: translate(7px, 38px); }
          50% { transform: translate(-5px, 88px); }
          75% { transform: translate(6px, 136px); }
          100% { transform: translate(0px, 182px); }
        }
        @keyframes msc-fog {
          0%, 100% { transform: translateX(-14px); opacity: 0.48; }
          50% { transform: translateX(14px); opacity: 0.72; }
        }
        @keyframes msc-wind {
          0% { transform: translateX(-95px); opacity: 0; }
          15% { opacity: 0.72; }
          85% { opacity: 0.72; }
          100% { transform: translateX(225px); opacity: 0; }
        }
        @keyframes msc-flash {
          0%, 84%, 88%, 92%, 100% { opacity: 0; }
          86% { opacity: 0.45; }
          90% { opacity: 0.25; }
        }
        @keyframes msc-bolt {
          0%, 84%, 89%, 93%, 100% { opacity: 0; }
          86% { opacity: 0.95; }
          90% { opacity: 0.65; }
        }

        .window-cross-v {
          position: absolute;
          top: 0; bottom: 0; left: 50%; width: 3px;
          transform: translateX(-50%);
          background: rgba(255, 255, 255, 0.42);
        }
        .window-cross-h {
          position: absolute;
          left: 0; right: 0; top: 52%; height: 3px;
          background: rgba(255, 255, 255, 0.42);
        }
        .window-glare {
          position: absolute;
          inset: 0;
          background: linear-gradient(125deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0) 45%);
          pointer-events: none;
        }
        .window-pelmet {
          position: absolute;
          top: 0; left: 0; right: 0; height: 8px;
          background: var(--slat-bar);
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.25);
          z-index: 4;
          pointer-events: none;
        }

        /* ================= Vertical Cover (Shutter Default) ================= */
        .shutter-curtain {
          position: absolute;
          top: 0; left: 0; right: 0; height: 10%; min-height: 16px;
          z-index: 3;
          display: flex;
          flex-direction: column;
          transition: height 0.35s cubic-bezier(0.22, 1, 0.36, 1);
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.28);
          will-change: height;
        }
        .shutter-curtain.dragging { transition: none; }
        .shutter-slats {
          position: relative; flex: 1; width: 100%;
          background: repeating-linear-gradient(
            180deg, var(--slat-light) 0px, var(--slat-base) 2px,
            var(--slat-base) 9px, var(--slat-dark) 11px, rgba(0, 0, 0, 0.35) 12px
          );
        }
        .shutter-bottom-bar {
          height: 11px;
          background: linear-gradient(180deg, var(--slat-base) 0%, var(--slat-bar) 100%);
          display: flex; align-items: center; justify-content: center;
          border-top: 1px solid rgba(255, 255, 255, 0.2);
        }
        .drag-pill { width: 28px; height: 3px; border-radius: 99px; background: rgba(255, 255, 255, 0.7); }
        .venetian-cord {
          display: none; position: absolute; top: 0; bottom: 0; width: 2px;
          background: rgba(255, 255, 255, 0.55); box-shadow: 0 0 2px rgba(0, 0, 0, 0.35);
          pointer-events: none;
        }
        .venetian-cord.cord-left { left: 22%; }
        .venetian-cord.cord-right { right: 22%; }

        /* ================= Roller Shade Variant ================= */
        .shutter-tile[data-cover-type="roller"] .window-pelmet {
          height: 11px; border-radius: 0 0 6px 6px;
          background: linear-gradient(180deg, var(--slat-light) 0%, var(--slat-base) 55%, var(--slat-dark) 100%);
        }
        .shutter-tile[data-cover-type="roller"] .shutter-slats {
          background:
            repeating-linear-gradient(0deg, rgba(255, 255, 255, 0.04) 0px, rgba(255, 255, 255, 0.04) 1px, transparent 1px, transparent 3px),
            repeating-linear-gradient(90deg, rgba(0, 0, 0, 0.03) 0px, rgba(0, 0, 0, 0.03) 1px, transparent 1px, transparent 4px),
            linear-gradient(180deg, var(--slat-light) 0%, var(--slat-base) 100%);
        }
        .shutter-tile[data-cover-type="roller"] .shutter-bottom-bar { height: 9px; border-radius: 0 0 4px 4px; }

        /* ================= Venetian Blinds Variant ================= */
        .shutter-tile[data-cover-type="venetian"] .shutter-curtain { box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2); }
        .shutter-tile[data-cover-type="venetian"] .shutter-slats {
          opacity: var(--tilt-opacity, 0.92);
          background: repeating-linear-gradient(
            180deg, var(--slat-light) 0px, var(--slat-base) 2px,
            var(--slat-dark) 4.5px, transparent 5px, transparent 7.5px
          );
        }
        .shutter-tile[data-cover-type="venetian"] .venetian-cord { display: block; }
        .shutter-tile[data-cover-type="venetian"] .shutter-bottom-bar { height: 8px; }

        /* ================= Sliding Curtains ================= */
        .curtain-rod, .curtain-panel { display: none; }
        .shutter-tile[data-cover-type="curtain"] .shutter-curtain,
        .shutter-tile[data-cover-type="curtain"] .window-pelmet,
        .shutter-tile[data-cover-type="curtain_left"] .shutter-curtain,
        .shutter-tile[data-cover-type="curtain_left"] .window-pelmet,
        .shutter-tile[data-cover-type="curtain_right"] .shutter-curtain,
        .shutter-tile[data-cover-type="curtain_right"] .window-pelmet { display: none; }

        .shutter-tile[data-cover-type="curtain"] .curtain-rod,
        .shutter-tile[data-cover-type="curtain_left"] .curtain-rod,
        .shutter-tile[data-cover-type="curtain_right"] .curtain-rod {
          display: block; position: absolute; top: 5px; left: 4px; right: 4px; height: 5px;
          border-radius: 99px;
          background: linear-gradient(180deg, #e2e8f0 0%, #64748b 65%, #334155 100%);
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.35);
          z-index: 4; pointer-events: none;
        }
        .rod-cap {
          position: absolute; top: -2px; width: 9px; height: 9px; border-radius: 50%;
          background: radial-gradient(circle at 35% 35%, #f1f5f9, #475569);
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
        }
        .rod-cap-l { left: -2px; }
        .rod-cap-r { right: -2px; }

        .shutter-tile[data-cover-type="curtain"] .curtain-panel-left,
        .shutter-tile[data-cover-type="curtain"] .curtain-panel-right,
        .shutter-tile[data-cover-type="curtain_left"] .curtain-panel-left,
        .shutter-tile[data-cover-type="curtain_right"] .curtain-panel-right {
          display: flex; position: absolute; top: 8px; bottom: 0; z-index: 3;
          transition: width 0.35s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: width;
        }
        .curtain-panel.dragging { transition: none !important; }
        .curtain-panel-left { left: 0; width: 12%; box-shadow: 4px 0 10px rgba(0, 0, 0, 0.28); }
        .curtain-panel-right { right: 0; width: 12%; box-shadow: -4px 0 10px rgba(0, 0, 0, 0.28); }
        .curtain-fabric {
          flex: 1; height: 100%;
          background:
            linear-gradient(180deg, rgba(0, 0, 0, 0.22) 0%, transparent 12%, transparent 90%, rgba(0, 0, 0, 0.18) 100%),
            repeating-linear-gradient(90deg, var(--slat-dark) 0px, var(--slat-base) 5px, var(--slat-light) 10px, var(--slat-base) 15px, var(--slat-dark) 20px);
        }
        .curtain-hem-edge {
          width: 9px; height: 100%;
          background: linear-gradient(90deg, var(--slat-base), var(--slat-bar));
          display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .drag-pill-v { width: 3px; height: 26px; border-radius: 99px; background: rgba(255, 255, 255, 0.72); }

        /* ================= Badges & Overlays ================= */
        .pct-badge {
          position: absolute; bottom: 7px; inset-inline-end: 7px; z-index: 5;
          font-size: 0.76rem; font-weight: 700; color: #ffffff;
          background: rgba(15, 23, 42, 0.68); backdrop-filter: blur(4px);
          padding: 2px 7px; border-radius: 999px; pointer-events: none;
          font-variant-numeric: tabular-nums;
        }
        .motion-badge {
          position: absolute; top: 12px; inset-inline-end: 7px; z-index: 5;
          width: 24px; height: 24px; border-radius: 50%;
          background: var(--msc-primary); color: #ffffff;
          display: none; align-items: center; justify-content: center;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25); pointer-events: none;
        }
        .motion-badge.visible { display: flex; animation: msc-pulse 1.1s infinite ease-in-out; }
        .motion-badge svg { width: 16px; height: 16px; fill: currentColor; }

        .window-sensor-badge {
          position: absolute; bottom: 7px; inset-inline-start: 7px; z-index: 5;
          display: none; align-items: center; gap: 4px;
          font-size: 0.72rem; font-weight: 600; color: #ffffff;
          background: rgba(217, 119, 6, 0.92); padding: 2px 8px; border-radius: 999px;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25); pointer-events: none;
        }
        .window-sensor-badge.visible { display: inline-flex; }
        .window-sensor-badge svg { width: 13px; height: 13px; fill: currentColor; }

        .blocked-toast {
          position: absolute; inset-inline: 8px; top: 50%;
          transform: translateY(-50%) scale(0.95); z-index: 6;
          background: rgba(220, 38, 38, 0.94); color: #ffffff;
          font-size: 0.78rem; font-weight: 600; text-align: center;
          padding: 6px 10px; border-radius: 8px; opacity: 0; pointer-events: none;
          transition: opacity 0.2s ease, transform 0.2s ease;
        }
        .blocked-toast.visible { opacity: 1; transform: translateY(-50%) scale(1); }

        .tilt-row { display: flex; align-items: center; gap: 8px; padding-top: 2px; }
        .tilt-label {
          display: inline-flex; align-items: center; gap: 4px;
          font-size: 0.76rem; color: var(--msc-subtext); white-space: nowrap;
        }
        .tilt-label svg { width: 15px; height: 15px; fill: currentColor; }
        .tilt-slider { flex: 1; accent-color: var(--msc-primary); cursor: pointer; margin: 0; }
        .tilt-val { font-size: 0.74rem; color: var(--msc-subtext); min-width: 30px; text-align: end; font-variant-numeric: tabular-nums; }

        .presets-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(46px, 1fr)); gap: 6px; }
        .preset-btn {
          border: 1px solid var(--msc-divider); background: var(--msc-bg); color: var(--msc-text);
          border-radius: 8px; padding: 5px 4px; font: inherit; font-size: 0.76rem; font-weight: 500;
          cursor: pointer; transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        }
        .preset-btn:hover { border-color: var(--msc-primary); }
        .preset-btn.active { background: var(--msc-primary); border-color: var(--msc-primary); color: #ffffff; font-weight: 600; }

        .window-frame.shake { animation: msc-shake 0.35s ease; }
        @keyframes msc-pulse { 0%, 100% { transform: translateY(0); opacity: 0.95; } 50% { transform: translateY(-2px); opacity: 0.65; } }
        @keyframes msc-shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-5px); } 50% { transform: translateX(5px); } 75% { transform: translateX(-4px); } }
      </style>

      <ha-card dir="${isRtl ? 'rtl' : 'ltr'}" class="${[animateBg ? '' : 'no-anim', this._config.disable_touch_drag ? 'no-touch-drag' : ''].filter(Boolean).join(' ')}">
        ${headerHtml}
        <div class="shutters-container ${compact ? 'compact' : ''}">
          ${tilesHtml}
        </div>
      </ha-card>
    `;

    this._config.entities.forEach((item, idx) => {
      const tile = this.shadowRoot.querySelector(`.shutter-tile[data-index="${idx}"]`);
      if (tile) {
        const colors = getSlatColors(item.slats_color || item.color || this._config.slats_color);
        tile.style.setProperty('--slat-base', colors.base);
        tile.style.setProperty('--slat-light', colors.light);
        tile.style.setProperty('--slat-dark', colors.dark);
        tile.style.setProperty('--slat-bar', colors.bar);
        tile.style.setProperty('--tilt-opacity', '0.92');
        this._applyWindowBackground(tile, item);
      }
    });

    this._bindEvents();
    this._rendered = true;
  }

  _bindEvents() {
    this.shadowRoot.querySelectorAll('.group-btn').forEach((btn) => {
      btn.addEventListener('click', () => this._callGroupAction(btn.dataset.groupAction));
    });

    this.shadowRoot.querySelectorAll('.entity-title').forEach((btn) => {
      btn.addEventListener('click', () => this._openMoreInfo(btn.dataset.moreInfo));
    });

    this.shadowRoot.querySelectorAll('.ctrl-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this._callCoverAction(Number(btn.dataset.index), btn.dataset.action);
      });
    });

    this.shadowRoot.querySelectorAll('.preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this._setPosition(Number(btn.dataset.index), Number(btn.dataset.pos));
      });
    });

    this.shadowRoot.querySelectorAll('.tilt-slider').forEach((slider) => {
      slider.addEventListener('input', (e) => {
        const row = e.target.closest('.tilt-row');
        const valEl = row?.querySelector('.tilt-val');
        if (valEl) valEl.textContent = `${e.target.value}%`;
        this._applyVisualTilt(e.target.closest('.shutter-tile'), Number(e.target.value));
      });
      slider.addEventListener('change', (e) => {
        this._setTilt(Number(e.target.dataset.index), Number(e.target.value));
      });
    });

    this.shadowRoot.querySelectorAll('.window-frame').forEach((frame) => {
      const index = Number(frame.dataset.index);

      const calcOpennessFromPointer = (clientX, clientY, rect, coverType) => {
        if (coverType === 'curtain') {
          const relX = clamp((clientX - rect.left) / rect.width, 0, 1);
          return Math.round(Math.abs(relX - 0.5) * 2 * 100);
        }
        if (coverType === 'curtain_left') {
          const relX = clamp((clientX - rect.left) / rect.width, 0, 1);
          return Math.round((1 - relX) * 100);
        }
        if (coverType === 'curtain_right') {
          const relX = clamp((clientX - rect.left) / rect.width, 0, 1);
          return Math.round(relX * 100);
        }
        const relY = clamp((clientY - rect.top) / rect.height, 0, 1);
        return Math.round((1 - relY) * 100);
      };

      const setDraggingClass = (active) => {
        frame.querySelector('.shutter-curtain')?.classList.toggle('dragging', active);
        frame.querySelectorAll('.curtain-panel').forEach((p) => p.classList.toggle('dragging', active));
      };

      frame.addEventListener('pointerdown', (e) => {
        if (this._config?.disable_touch_drag) return;
        const info = this._getOpenness(index);
        if (!info.available) return;
        e.preventDefault();
        frame.setPointerCapture(e.pointerId);
        const rect = frame.getBoundingClientRect();
        const coverType = this._getResolvedCoverType(index);
        const openness = calcOpennessFromPointer(e.clientX, e.clientY, rect, coverType);

        this._dragging = { index, rect, openness, coverType };
        setDraggingClass(true);
        this._applyVisualOpenness(index, openness, coverType);
      });

      frame.addEventListener('pointermove', (e) => {
        if (!this._dragging || this._dragging.index !== index) return;
        e.preventDefault();
        const openness = calcOpennessFromPointer(
          e.clientX,
          e.clientY,
          this._dragging.rect,
          this._dragging.coverType
        );
        if (openness !== this._dragging.openness) {
          this._dragging.openness = openness;
          this._applyVisualOpenness(index, openness, this._dragging.coverType);
        }
      });

      const finishDrag = (e) => {
        if (!this._dragging || this._dragging.index !== index) return;
        const targetOpenness = this._dragging.openness;
        this._dragging = null;
        setDraggingClass(false);
        try {
          if (frame.hasPointerCapture(e.pointerId)) frame.releasePointerCapture(e.pointerId);
        } catch (_) {}
        this._setPosition(index, targetOpenness);
        this._updateSingleState(index);
      };

      frame.addEventListener('pointerup', finishDrag);
      frame.addEventListener('pointercancel', finishDrag);

      frame.addEventListener('keydown', (e) => {
        const info = this._getOpenness(index);
        if (!info.available) return;
        if (e.key === 'ArrowUp' || e.key === 'ArrowRight') {
          e.preventDefault();
          this._setPosition(index, info.openness + 10);
        } else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
          e.preventDefault();
          this._setPosition(index, info.openness - 10);
        }
      });
    });
  }

  _applyVisualTilt(tile, tiltPos) {
    if (!tile) return;
    const opennessFactor = 1 - Math.abs(clamp(tiltPos, 0, 100) - 50) / 50;
    tile.style.setProperty('--tilt-opacity', (1 - opennessFactor * 0.42).toFixed(2));
  }

  _applyVisualOpenness(index, openness, coverTypeOverride) {
    const tile = this.shadowRoot.querySelector(`.shutter-tile[data-index="${index}"]`);
    if (!tile) return;
    const coverType = coverTypeOverride || tile.dataset.coverType || 'shutter';
    const coveredPct = clamp(100 - openness, 0, 100);

    if (coverType === 'curtain') {
      const panelWidth = 10 + (coveredPct / 100) * 40;
      const leftPanel = tile.querySelector('.curtain-panel-left');
      const rightPanel = tile.querySelector('.curtain-panel-right');
      if (leftPanel) leftPanel.style.width = `${panelWidth}%`;
      if (rightPanel) rightPanel.style.width = `${panelWidth}%`;
    } else if (coverType === 'curtain_left') {
      const panelWidth = 12 + (coveredPct / 100) * 88;
      const leftPanel = tile.querySelector('.curtain-panel-left');
      if (leftPanel) leftPanel.style.width = `${panelWidth}%`;
    } else if (coverType === 'curtain_right') {
      const panelWidth = 12 + (coveredPct / 100) * 88;
      const rightPanel = tile.querySelector('.curtain-panel-right');
      if (rightPanel) rightPanel.style.width = `${panelWidth}%`;
    } else {
      const curtain = tile.querySelector('.shutter-curtain');
      if (curtain) curtain.style.height = `${coveredPct}%`;
    }

    const displayPct = this._getDisplayPercentage(index, openness);
    const pctBadge = tile.querySelector('.pct-badge');
    if (pctBadge) pctBadge.textContent = `${displayPct}%`;
    const frame = tile.querySelector('.window-frame');
    if (frame) frame.setAttribute('aria-valuenow', String(displayPct));
  }

  _updateAllStates() {
    if (!this._config || !this._hass) return;
    this._config.entities.forEach((_, idx) => this._updateSingleState(idx));
    this._updateGroupIcons();
  }

  _updateSingleState(index) {
    const tile = this.shadowRoot.querySelector(`.shutter-tile[data-index="${index}"]`);
    if (!tile) return;

    const item = this._getEntityConfig(index);
    const info = this._getOpenness(index);
    const stateObj = info.stateObj;

    const resolvedType = this._getResolvedCoverType(index);
    if (tile.dataset.coverType !== resolvedType) {
      tile.dataset.coverType = resolvedType;
      this._updateControlIcons(tile, resolvedType);
    }

    this._applyWindowBackground(tile, item);
    tile.classList.toggle('unavailable', !info.available);

    const nameEl = tile.querySelector('.name-text');
    if (nameEl) {
      nameEl.textContent = item.name || stateObj?.attributes?.friendly_name || item.entity;
    }

    if (!this._dragging || this._dragging.index !== index) {
      this._applyVisualOpenness(index, info.openness, resolvedType);
    }

    const statePill = tile.querySelector('.state-pill');
    const motionBadge = tile.querySelector('.motion-badge');
    const isOpening = info.state === 'opening';
    const isClosing = info.state === 'closing';
    const isHoriz = HORIZONTAL_TYPES.has(resolvedType);
    const displayPct = this._getDisplayPercentage(index, info.openness);

    if (statePill) {
      statePill.classList.toggle('moving', isOpening || isClosing);
      if (!info.available) statePill.textContent = this._text('unavailable');
      else if (isOpening) statePill.textContent = this._text('opening');
      else if (isClosing) statePill.textContent = this._text('closing');
      else if (info.openness === 0) statePill.textContent = this._text('closed');
      else if (info.openness === 100) statePill.textContent = this._text('open');
      else statePill.textContent = `${displayPct}%`;
    }

    if (motionBadge) {
      if (isOpening || isClosing) {
        motionBadge.classList.add('visible');
        const movingToOpen = info.invert ? isClosing : isOpening;
        motionBadge.innerHTML = isHoriz
          ? movingToOpen ? ICONS.openHoriz : ICONS.closeHoriz
          : movingToOpen ? ICONS.up : ICONS.down;
      } else {
        motionBadge.classList.remove('visible');
      }
    }

    tile.querySelectorAll('.preset-btn').forEach((btn) => {
      const pos = Number(btn.dataset.pos);
      btn.classList.toggle('active', info.available && Math.abs(info.openness - pos) <= 2);
    });

    const sensorBadge = tile.querySelector('.window-sensor-badge');
    if (sensorBadge) {
      sensorBadge.classList.toggle('visible', this._isWindowOpen(item));
      const label = sensorBadge.querySelector('.sensor-label');
      if (label) label.textContent = this._text('windowOpen');
    }

    const tiltRow = tile.querySelector('.tilt-row');
    if (tiltRow && stateObj) {
      const features = Number(stateObj.attributes?.supported_features || 0);
      const hasTiltAttr = stateObj.attributes?.current_tilt_position !== undefined;
      const supportsTilt = (features & SUPPORT_SET_TILT_POSITION) !== 0 || hasTiltAttr;
      const shouldShowTilt =
        this._config.show_tilt === true || (this._config.show_tilt === 'auto' && supportsTilt);

      tiltRow.style.display = shouldShowTilt ? 'flex' : 'none';
      if (shouldShowTilt) {
        const tiltPos = clamp(Math.round(Number(stateObj.attributes?.current_tilt_position ?? 50)), 0, 100);
        const slider = tiltRow.querySelector('.tilt-slider');
        const valEl = tiltRow.querySelector('.tilt-val');
        if (slider && document.activeElement !== slider) slider.value = String(tiltPos);
        if (valEl) valEl.textContent = `${tiltPos}%`;
        this._applyVisualTilt(tile, tiltPos);
      }
    }
  }
}

/* =========================================================================
 * Built-in Multi-Language Visual Editor for Home Assistant UI
 * ========================================================================= */
class ModernShutterCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._config = {};
    this._hass = null;
    this._rendered = false;
    this._dragPresetIdx = null;
  }

  setConfig(config) {
    this._config = {
      title: '',
      language: 'auto',
      cover_type: 'auto',
      compact: false,
      slats_color: 'gray',
      window_background: 'weather',
      weather_entity: 'weather.home',
      animate_background: true,
      buttons_position: 'left',
      show_group_controls: true,
      show_window_grid: true,
      show_presets: true,
      show_buttons: true,
      show_percentage: true,
      show_tilt: 'auto',
      invert_position: false,
      invert_percentage: false,
      disable_touch_drag: false,
      haptic: true,
      rtl: 'auto',
      ...config,
    };

    if (!this._config.weather_entity || !String(this._config.weather_entity).trim()) {
      this._config.weather_entity = 'weather.home';
    }

    if (!Array.isArray(this._config.presets) || this._config.presets.length === 0) {
      this._config.presets = DEFAULT_PRESETS.map((p) => ({ ...p }));
    } else {
      this._config.presets = this._config.presets.map((p) => ({
        label: p.label ?? `${clamp(Number(p.position) || 0, 0, 100)}%`,
        position: clamp(Number(p.position) || 0, 0, 100),
      }));
    }

    if (!Array.isArray(this._config.entities)) {
      this._config.entities = this._config.entity ? [{ entity: this._config.entity }] : [];
    } else {
      this._config.entities = this._config.entities.map((e) =>
        typeof e === 'string' ? { entity: e } : { ...e }
      );
    }

    const activeEl = this.shadowRoot?.activeElement;
    const isTyping =
      activeEl &&
      activeEl.tagName === 'INPUT' &&
      (activeEl.type === 'text' || activeEl.type === 'number');

    if (!this._rendered || !isTyping) {
      this._render();
    }
  }

  set hass(hass) {
    const firstHass = !this._hass;
    this._hass = hass;
    if (firstHass) this._render();
  }

  _emitConfig() {
    const clean = { ...this._config };
    delete clean.entity;
    if (!clean.weather_entity || !String(clean.weather_entity).trim()) {
      clean.weather_entity = 'weather.home';
    }
    fireEvent(this, 'config-changed', { config: clean });
  }

  _getEntitiesByDomain(domain) {
    if (!this._hass?.states) return [];
    return Object.keys(this._hass.states)
      .filter((id) => id.startsWith(`${domain}.`))
      .sort();
  }

  _render() {
    const lang = resolveLang(this._config.language, this._hass);
    const isRtl = RTL_LANGS.has(lang);
    const tr = (key) => t(lang, key);

    const covers = this._getEntitiesByDomain('cover');
    const binarySensors = this._getEntitiesByDomain('binary_sensor');
    const weatherEntities = this._getEntitiesByDomain('weather');
    const selectedWeather =
      (this._config.weather_entity && String(this._config.weather_entity).trim()) || 'weather.home';

    const langOptionsHtml = LANGUAGE_OPTIONS.map((opt) => {
      const label = opt.code === 'auto' ? tr('edAuto') : opt.label;
      return `<option value="${opt.code}" ${(this._config.language || 'auto') === opt.code ? 'selected' : ''}>${escapeHtml(label)}</option>`;
    }).join('');

    const renderTypeOptions = (selectedVal, includeCardDefault = false) => {
      const opts = [];
      if (includeCardDefault) {
        opts.push(`<option value="" ${!selectedVal ? 'selected' : ''}>${escapeHtml(tr('edCardDefault'))}</option>`);
      }
      TYPE_OPTIONS.forEach((opt) => {
        if (includeCardDefault && opt.key === 'auto') return;
        opts.push(
          `<option value="${opt.key}" ${selectedVal === opt.key ? 'selected' : ''}>${escapeHtml(tr(opt.labelKey))}</option>`
        );
      });
      return opts.join('');
    };

    const renderColorOptions = (selectedVal, includeCardDefault = false) => {
      const opts = [];
      if (includeCardDefault) {
        opts.push(`<option value="" ${!selectedVal ? 'selected' : ''}>${escapeHtml(tr('edCardDefault'))}</option>`);
      }
      COLOR_OPTIONS.forEach((opt) => {
        opts.push(
          `<option value="${opt.key}" ${selectedVal === opt.key ? 'selected' : ''}>${escapeHtml(tr(opt.labelKey))}</option>`
        );
      });
      return opts.join('');
    };

    const renderBgOptions = (selectedVal, includeCardDefault = false) => {
      const opts = [];
      if (includeCardDefault) {
        opts.push(`<option value="" ${!selectedVal ? 'selected' : ''}>${escapeHtml(tr('edCardDefault'))}</option>`);
      }
      BG_OPTIONS.forEach((opt) => {
        opts.push(
          `<option value="${opt.key}" ${selectedVal === opt.key ? 'selected' : ''}>${escapeHtml(tr(opt.labelKey))}</option>`
        );
      });
      if (selectedVal && !BG_PRESETS.has(String(selectedVal).toLowerCase())) {
        opts.push(`<option value="${escapeHtml(selectedVal)}" selected>${escapeHtml(selectedVal)}</option>`);
      }
      return opts.join('');
    };

    const usesWeather =
      (this._config.window_background || 'weather') === 'weather' ||
      (this._config.entities || []).some((e) => e.window_background === 'weather');

    const weatherList = weatherEntities.includes('weather.home')
      ? ['weather.home', ...weatherEntities.filter((id) => id !== 'weather.home')]
      : ['weather.home', ...weatherEntities];

    if (selectedWeather && !weatherList.includes(selectedWeather)) {
      weatherList.push(selectedWeather);
    }

    const weatherOptionsHtml = weatherList
      .map((id) => {
        const friendly = this._hass?.states?.[id]?.attributes?.friendly_name;
        const displayLabel =
          id === 'weather.home'
            ? `${friendly || 'Home'} (${id}) — ${tr('edAutoWeather')}`
            : `${friendly || id} (${id})`;
        return `<option value="${escapeHtml(id)}" ${selectedWeather === id ? 'selected' : ''}>${escapeHtml(displayLabel)}</option>`;
      })
      .join('');

    const presetsEditorHtml =
      this._config.show_presets !== false
        ? `
          <div class="section-title">${escapeHtml(tr('edPresets'))}</div>
          <div class="presets-editor">
            <div class="preset-edit-header">
              <span></span>
              <span>${escapeHtml(tr('edPresetLabel'))}</span>
              <span>${escapeHtml(tr('edPresetPos'))}</span>
              <span></span>
            </div>
            ${(this._config.presets || [])
              .map(
                (p, pIdx) => `
              <div class="preset-edit-row" data-pidx="${pIdx}" draggable="true">
                <span class="preset-drag-handle" title="${escapeHtml(tr('edDragReorder'))}">${ICONS.grip}</span>
                <input type="text" class="preset-label-input" data-pidx="${pIdx}" value="${escapeHtml(p.label)}" placeholder="${escapeHtml(tr('edPresetLabel'))}" />
                <input type="number" class="preset-pos-input" data-pidx="${pIdx}" min="0" max="100" value="${clamp(Number(p.position) || 0, 0, 100)}" />
                <button type="button" class="remove-preset-btn" data-remove-preset="${pIdx}" title="${escapeHtml(tr('edRemove'))}">✕</button>
              </div>`
              )
              .join('')}
            <button type="button" class="add-preset-btn" id="add-preset-btn">${escapeHtml(tr('edAddPreset'))}</button>
          </div>
        `
        : '';

    const hasMultiple = (this._config.entities || []).length > 1;

    const entitiesHtml = (this._config.entities || [])
      .map((item, idx) => {
        const coverOptions = covers
          .map(
            (id) =>
              `<option value="${escapeHtml(id)}" ${item.entity === id ? 'selected' : ''}>${escapeHtml(
                this._hass?.states?.[id]?.attributes?.friendly_name || id
              )} (${escapeHtml(id)})</option>`
          )
          .join('');

        const sensorOptions = [
          `<option value="">${escapeHtml(tr('edNone'))}</option>`,
          ...binarySensors.map(
            (id) =>
              `<option value="${escapeHtml(id)}" ${item.window_sensor === id ? 'selected' : ''}>${escapeHtml(
                this._hass?.states?.[id]?.attributes?.friendly_name || id
              )} (${escapeHtml(id)})</option>`
          ),
        ].join('');

        const showStyleOverrides =
          hasMultiple || Boolean(item.cover_type || item.slats_color || item.window_background);

        return `
          <div class="entity-box" data-idx="${idx}">
            <div class="entity-box-header">
              <strong>${escapeHtml(tr('edShutter'))} #${idx + 1}</strong>
              <button type="button" class="remove-btn" data-remove="${idx}">${escapeHtml(tr('edRemove'))}</button>
            </div>
            <label>
              ${escapeHtml(tr('edCoverEntity'))}
              <select class="ent-select" data-idx="${idx}" data-field="entity">
                ${coverOptions || `<option value="${escapeHtml(item.entity || '')}">${escapeHtml(item.entity || '')}</option>`}
              </select>
            </label>
            <label>
              ${escapeHtml(tr('edCustomName'))}
              <input type="text" class="ent-input" data-idx="${idx}" data-field="name" value="${escapeHtml(item.name || '')}" placeholder="${escapeHtml(tr('edFriendlyName'))}" />
            </label>
            ${
              showStyleOverrides
                ? `<div class="grid-2">
                    <label>
                      ${escapeHtml(tr('edCoverType'))}
                      <select class="ent-select" data-idx="${idx}" data-field="cover_type">
                        ${renderTypeOptions(item.cover_type || '', true)}
                      </select>
                    </label>
                    <label>
                      ${escapeHtml(tr('edSlatsColor'))}
                      <select class="ent-select" data-idx="${idx}" data-field="slats_color">
                        ${renderColorOptions(item.slats_color || '', true)}
                      </select>
                    </label>
                  </div>
                  <label>
                    ${escapeHtml(tr('edWindowBg'))}
                    <select class="ent-select" data-idx="${idx}" data-field="window_background">
                      ${renderBgOptions(item.window_background || '', true)}
                    </select>
                  </label>`
                : ''
            }
            <label>
              ${escapeHtml(tr('edWindowSensor'))}
              <select class="ent-select" data-idx="${idx}" data-field="window_sensor">
                ${sensorOptions}
              </select>
            </label>
            <div class="inline-checks">
              <label class="check-label">
                <input type="checkbox" class="ent-check" data-idx="${idx}" data-field="block_close_if_open" ${item.block_close_if_open ? 'checked' : ''} />
                ${escapeHtml(tr('edBlockClose'))}
              </label>
              <label class="check-label">
                <input type="checkbox" class="ent-check" data-idx="${idx}" data-field="invert_position" ${item.invert_position ? 'checked' : ''} />
                ${escapeHtml(tr('edInvertEntity'))}
              </label>
              <label class="check-label">
                <input type="checkbox" class="ent-check" data-idx="${idx}" data-field="invert_percentage" ${item.invert_percentage ? 'checked' : ''} />
                ${escapeHtml(tr('edInvertPctEntity'))}
              </label>
            </div>
          </div>
        `;
      })
      .join('');

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; font-family: var(--paper-font-body1_-_font-family, inherit); color: var(--primary-text-color); }
        .editor-wrap { display: flex; flex-direction: column; gap: 14px; }
        .section-title { font-size: 0.9rem; font-weight: 600; border-bottom: 1px solid var(--divider-color, rgba(128,128,128,0.2)); padding-bottom: 4px; margin-top: 4px; }
        .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        label { display: flex; flex-direction: column; gap: 4px; font-size: 0.82rem; color: var(--secondary-text-color); }
        input[type="text"], input[type="number"], select {
          padding: 7px 9px; border-radius: 6px; border: 1px solid var(--divider-color, rgba(128,128,128,0.35));
          background: var(--card-background-color, #fff); color: var(--primary-text-color);
          font: inherit; font-size: 0.88rem; box-sizing: border-box;
        }
        .checks-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
        .check-label { flex-direction: row; align-items: center; gap: 6px; color: var(--primary-text-color); cursor: pointer; }
        .presets-editor {
          display: flex; flex-direction: column; gap: 6px; padding: 10px; border-radius: 10px;
          border: 1px solid var(--divider-color, rgba(128,128,128,0.3)); background: rgba(127, 127, 127, 0.04);
        }
        .preset-edit-header, .preset-edit-row { display: grid; grid-template-columns: 24px 1fr 86px 30px; gap: 8px; align-items: center; }
        .preset-edit-header { font-size: 0.78rem; color: var(--secondary-text-color); padding-bottom: 2px; }
        .preset-edit-row { padding: 3px 2px; border-radius: 8px; border: 1px dashed transparent; transition: background 0.15s ease, border-color 0.15s ease, opacity 0.15s ease; }
        .preset-edit-row.dragging { opacity: 0.5; border-color: var(--primary-color, #03a9f4); background: rgba(3, 169, 244, 0.06); }
        .preset-edit-row.drag-over { border-color: var(--primary-color, #03a9f4); background: rgba(3, 169, 244, 0.12); }
        .preset-drag-handle { display: flex; align-items: center; justify-content: center; cursor: grab; color: var(--secondary-text-color); height: 30px; user-select: none; }
        .preset-drag-handle:active { cursor: grabbing; }
        .preset-drag-handle svg { width: 18px; height: 18px; fill: currentColor; }
        .preset-edit-row input { width: 100%; }
        .remove-preset-btn { border: none; border-radius: 6px; height: 32px; background: rgba(220, 38, 38, 0.14); color: #dc2626; cursor: pointer; font-weight: 700; padding: 0; }
        .add-preset-btn {
          border: 1px dashed var(--primary-color, #03a9f4); background: transparent; color: var(--primary-color, #03a9f4);
          border-radius: 6px; padding: 5px 10px; cursor: pointer; font: inherit; font-size: 0.8rem; font-weight: 600; align-self: flex-start; margin-top: 2px;
        }
        .entity-box {
          border: 1px solid var(--divider-color, rgba(128,128,128,0.3)); border-radius: 10px; padding: 10px;
          display: flex; flex-direction: column; gap: 8px; background: rgba(127, 127, 127, 0.04);
        }
        .entity-box-header { display: flex; justify-content: space-between; align-items: center; }
        .inline-checks { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 2px; }
        .add-btn, .remove-btn { border: none; border-radius: 6px; padding: 6px 12px; cursor: pointer; font: inherit; font-size: 0.82rem; font-weight: 600; }
        .add-btn { background: var(--primary-color, #03a9f4); color: #fff; align-self: flex-start; }
        .remove-btn { background: rgba(220, 38, 38, 0.14); color: #dc2626; padding: 4px 8px; }
      </style>

      <div class="editor-wrap" dir="${isRtl ? 'rtl' : 'ltr'}">
        <div class="section-title">${escapeHtml(tr('edGeneral'))}</div>
        <div class="grid-2">
          <label>
            ${escapeHtml(tr('edTitle'))}
            <input type="text" id="cfg-title" value="${escapeHtml(this._config.title || '')}" placeholder="${escapeHtml(tr('edOptionalTitle'))}" />
          </label>
          <label>
            ${escapeHtml(tr('edLanguage'))}
            <select id="cfg-lang">${langOptionsHtml}</select>
          </label>
        </div>

        <div class="grid-2">
          <label>
            ${escapeHtml(tr('edCoverType'))}
            <select id="cfg-type">${renderTypeOptions(this._config.cover_type || 'auto', false)}</select>
          </label>
          <label>
            ${escapeHtml(tr('edSlatsColor'))}
            <select id="cfg-color">${renderColorOptions(this._config.slats_color || 'gray', false)}</select>
          </label>
        </div>

        <div class="grid-2">
          <label>
            ${escapeHtml(tr('edWindowBg'))}
            <select id="cfg-bg">${renderBgOptions(this._config.window_background || 'weather', false)}</select>
          </label>
          <label>
            ${escapeHtml(tr('edButtonsPos'))}
            <select id="cfg-btn-pos">
              <option value="left" ${this._config.buttons_position !== 'right' ? 'selected' : ''}>${escapeHtml(tr('edPosLeft'))}</option>
              <option value="right" ${this._config.buttons_position === 'right' ? 'selected' : ''}>${escapeHtml(tr('edPosRight'))}</option>
            </select>
          </label>
        </div>

        ${
          usesWeather
            ? `<label>
                ${escapeHtml(tr('edWeatherEntity'))}
                <select id="cfg-weather">${weatherOptionsHtml}</select>
              </label>`
            : ''
        }

        <div class="checks-grid">
          <label class="check-label"><input type="checkbox" id="cfg-compact" ${this._config.compact ? 'checked' : ''} />${escapeHtml(tr('edCompact'))}</label>
          <label class="check-label"><input type="checkbox" id="cfg-group-controls" ${this._config.show_group_controls !== false ? 'checked' : ''} />${escapeHtml(tr('edShowGroupControls'))}</label>
          <label class="check-label"><input type="checkbox" id="cfg-presets" ${this._config.show_presets !== false ? 'checked' : ''} />${escapeHtml(tr('edShowPresets'))}</label>
          <label class="check-label"><input type="checkbox" id="cfg-buttons" ${this._config.show_buttons !== false ? 'checked' : ''} />${escapeHtml(tr('edShowButtons'))}</label>
          <label class="check-label"><input type="checkbox" id="cfg-pct" ${this._config.show_percentage !== false ? 'checked' : ''} />${escapeHtml(tr('edShowPct'))}</label>
          <label class="check-label"><input type="checkbox" id="cfg-window-grid" ${this._config.show_window_grid !== false ? 'checked' : ''} />${escapeHtml(tr('edShowWindowGrid'))}</label>
          <label class="check-label"><input type="checkbox" id="cfg-animate-bg" ${this._config.animate_background !== false ? 'checked' : ''} />${escapeHtml(tr('edAnimateBg'))}</label>
          <label class="check-label"><input type="checkbox" id="cfg-invert" ${this._config.invert_position ? 'checked' : ''} />${escapeHtml(tr('edInvertGlobal'))}</label>
          <label class="check-label"><input type="checkbox" id="cfg-invert-pct" ${this._config.invert_percentage ? 'checked' : ''} />${escapeHtml(tr('edInvertPctGlobal'))}</label>
          <label class="check-label"><input type="checkbox" id="cfg-disable-drag" ${this._config.disable_touch_drag ? 'checked' : ''} />${escapeHtml(tr('edDisableTouchDrag'))}</label>
          <label class="check-label"><input type="checkbox" id="cfg-haptic" ${this._config.haptic !== false ? 'checked' : ''} />${escapeHtml(tr('edHaptic'))}</label>
        </div>

        ${presetsEditorHtml}

        <div class="section-title">${escapeHtml(tr('edShutters'))}</div>
        ${entitiesHtml}
        <button type="button" class="add-btn" id="add-entity-btn">${escapeHtml(tr('edAddShutter'))}</button>
      </div>
    `;

    this._bindEditorEvents(covers);
    this._rendered = true;
  }

  _bindEditorEvents(covers) {
    const bindSimple = (id, key, isCheckbox = false, rerender = false) => {
      const el = this.shadowRoot.getElementById(id);
      if (!el) return;
      el.addEventListener(isCheckbox || el.tagName === 'SELECT' ? 'change' : 'input', (e) => {
        this._config = { ...this._config, [key]: isCheckbox ? e.target.checked : e.target.value };
        this._emitConfig();
        if (rerender) this._render();
      });
    };

    bindSimple('cfg-title', 'title');
    bindSimple('cfg-lang', 'language', false, true);
    bindSimple('cfg-type', 'cover_type');
    bindSimple('cfg-color', 'slats_color');
    bindSimple('cfg-bg', 'window_background', false, true);
    bindSimple('cfg-weather', 'weather_entity');
    bindSimple('cfg-btn-pos', 'buttons_position');
    bindSimple('cfg-compact', 'compact', true);
    bindSimple('cfg-group-controls', 'show_group_controls', true);
    bindSimple('cfg-presets', 'show_presets', true, true);
    bindSimple('cfg-buttons', 'show_buttons', true);
    bindSimple('cfg-pct', 'show_percentage', true);
    bindSimple('cfg-window-grid', 'show_window_grid', true);
    bindSimple('cfg-animate-bg', 'animate_background', true);
    bindSimple('cfg-invert', 'invert_position', true);
    bindSimple('cfg-invert-pct', 'invert_percentage', true);
    bindSimple('cfg-disable-drag', 'disable_touch_drag', true);
    bindSimple('cfg-haptic', 'haptic', true);

    this.shadowRoot.querySelectorAll('.preset-label-input').forEach((el) => {
      el.addEventListener('input', (e) => {
        const pIdx = Number(e.target.dataset.pidx);
        const updated = [...this._config.presets];
        updated[pIdx] = { ...updated[pIdx], label: e.target.value };
        this._config = { ...this._config, presets: updated };
        this._emitConfig();
      });
    });

    this.shadowRoot.querySelectorAll('.preset-pos-input').forEach((el) => {
      el.addEventListener('input', (e) => {
        const pIdx = Number(e.target.dataset.pidx);
        const raw = e.target.value;
        if (raw === '') return;
        const newPos = clamp(Math.round(Number(raw) || 0), 0, 100);
        const updated = [...this._config.presets];
        const prev = updated[pIdx];
        const autoLabel = !prev.label || prev.label.trim() === `${prev.position}%`;
        const nextLabel = autoLabel ? `${newPos}%` : prev.label;
        updated[pIdx] = { ...prev, position: newPos, label: nextLabel };
        if (autoLabel) {
          const labelInput = this.shadowRoot.querySelector(`.preset-label-input[data-pidx="${pIdx}"]`);
          if (labelInput) labelInput.value = nextLabel;
        }
        this._config = { ...this._config, presets: updated };
        this._emitConfig();
      });
    });

    this.shadowRoot.querySelectorAll('.preset-edit-row').forEach((row) => {
      row.addEventListener('dragstart', (e) => {
        this._dragPresetIdx = Number(row.dataset.pidx);
        row.classList.add('dragging');
        if (e.dataTransfer) {
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', String(this._dragPresetIdx));
        }
      });
      row.addEventListener('dragover', (e) => {
        e.preventDefault();
        if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
        const targetIdx = Number(row.dataset.pidx);
        if (this._dragPresetIdx !== null && targetIdx !== this._dragPresetIdx) row.classList.add('drag-over');
      });
      row.addEventListener('dragleave', () => row.classList.remove('drag-over'));
      row.addEventListener('drop', (e) => {
        e.preventDefault();
        row.classList.remove('drag-over');
        const targetIdx = Number(row.dataset.pidx);
        if (this._dragPresetIdx === null || this._dragPresetIdx === targetIdx) return;
        const updated = [...this._config.presets];
        const [moved] = updated.splice(this._dragPresetIdx, 1);
        updated.splice(targetIdx, 0, moved);
        this._dragPresetIdx = null;
        this._config = { ...this._config, presets: updated };
        this._emitConfig();
        this._render();
      });
      row.addEventListener('dragend', () => {
        this._dragPresetIdx = null;
        this.shadowRoot.querySelectorAll('.preset-edit-row').forEach((r) => r.classList.remove('dragging', 'drag-over'));
      });
    });

    this.shadowRoot.querySelectorAll('.remove-preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pIdx = Number(btn.dataset.removePreset);
        const updated = this._config.presets.filter((_, i) => i !== pIdx);
        this._config = {
          ...this._config,
          presets: updated.length > 0 ? updated : DEFAULT_PRESETS.map((p) => ({ ...p })),
        };
        this._emitConfig();
        this._render();
      });
    });

    const addPresetBtn = this.shadowRoot.getElementById('add-preset-btn');
    if (addPresetBtn) {
      addPresetBtn.addEventListener('click', () => {
        this._config = {
          ...this._config,
          presets: [...(this._config.presets || []), { label: '25%', position: 25 }],
        };
        this._emitConfig();
        this._render();
      });
    }

    this.shadowRoot.querySelectorAll('.ent-select, .ent-input, .ent-check').forEach((el) => {
      const eventName = el.type === 'text' ? 'input' : 'change';
      el.addEventListener(eventName, (e) => {
        const idx = Number(e.target.dataset.idx);
        const field = e.target.dataset.field;
        const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        const updated = [...this._config.entities];
        updated[idx] = { ...updated[idx], [field]: val };
        if (val === '' && field !== 'entity') delete updated[idx][field];
        this._config = { ...this._config, entities: updated };
        this._emitConfig();
        if (field === 'window_background') this._render();
      });
    });

    this.shadowRoot.querySelectorAll('.remove-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.remove);
        this._config = { ...this._config, entities: this._config.entities.filter((_, i) => i !== idx) };
        this._emitConfig();
        this._render();
      });
    });

    const addBtn = this.shadowRoot.getElementById('add-entity-btn');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        const nextCover = covers[0] || 'cover.new_shutter';
        this._config = {
          ...this._config,
          entities: [...(this._config.entities || []), { entity: nextCover }],
        };
        this._emitConfig();
        this._render();
      });
    }
  }
}

if (!customElements.get('modern-shutter-card')) {
  customElements.define('modern-shutter-card', ModernShutterCard);
}

if (!customElements.get('modern-shutter-card-editor')) {
  customElements.define('modern-shutter-card-editor', ModernShutterCardEditor);
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: 'modern-shutter-card',
  name: 'Modern Shutter Card',
  description:
    'A modern multi-language visual shutter, blinds & sliding curtain card with modular live animated weather + sunrise/sunset/day/night scenes, group controls, presets, touch-lock, tilt, window sensor protection, RTL, and Sections View support.',
  preview: true,
  documentationURL: 'https://github.com/sharonoren1/modern-shutter-card',
});

console.info(
  `%c MODERN-SHUTTER-CARD %c v${CARD_VERSION} `,
  'color: white; background: #03a9f4; font-weight: 700; border-radius: 4px 0 0 4px; padding: 2px 6px;',
  'color: #03a9f4; background: #e1f5fe; font-weight: 700; border-radius: 0 4px 4px 0; padding: 2px 6px;'
);
