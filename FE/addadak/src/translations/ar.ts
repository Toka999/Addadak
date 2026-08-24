import type { TranslationKeys } from './en';

export const ar: Record<TranslationKeys, string> = {
  // Navigation & Headers
  login: "تسجيل الدخول",
  signUp: "إنشاء حساب",
  logout: "تسجيل الخروج",
  welcome: "أهلاً بك",
  profile: "الملف الشخصي",
  dashboard: "لوحة التحكم",
  forecast: "التوقعات",
  myWallet: "محفظتي",
  refresh: "تحديث",

  // Utilities
  electricity: "الكهرباء",
  gas: "الغاز",
  water: "الماء",

  // Home Page
  homeTitle: "تحكم في تكاليف الطاقة الخاصة بك.",
  homeSubtitle: "راقب وحلل وحسّن استهلاكك للكهرباء والغاز برؤى ذكية.",
  getStartedRegister: "ابدأ الآن - إنشاء حساب",
  card1Title: "إنشاء حساب وتسجيل الدخول",
  card1Desc: "أنشئ حسابك واحصل على لوحة تحكم الطاقة الخاصة بك فوراً",
  card2Title: "تتبع الأجهزة",
  card2Desc: "راقب استهلاك الأجهزة الفردية وحدد الأجهزة الأكثر استهلاكاً في الوقت الفعلي",
  card3Title: "إدارة الرصيد",
  card3Desc: "اشحن وراقب رصيد الطاقة المدفوع مقدماً مع تقديرات مدة ذكية.",

  // Login Page
  loginHeader: "تسجيل الدخول إلى حسابك",
  emailLabel: "البريد الإلكتروني",
  passwordLabel: "كلمة المرور",
  emailRequired: "البريد الإلكتروني مطلوب",
  emailInvalid: "الرجاء إدخال بريد إلكتروني صحيح",
  passwordRequired: "كلمة المرور مطلوبة",
  passwordPattern: "يجب أن تحتوي كلمة المرور على حرف كبير، حرف صغير، رقم ورمز",
  passwordMinLength: "الحد الأدنى لطول كلمة المرور هو 8 أحرف",
  loading: "جاري التحميل....",
  clear: "مسح",

  // Register Page
  registerTitle1: "أنشئ حسابك الخاص،",
  registerTitle2: "وتابع عدادات",
  registerTitle3: "منزلك",
  firstNameLabel: "الاسم الأول",
  lastNameLabel: "اسم العائلة",
  ageLabel: "العمر",
  confirmPasswordLabel: "تأكيد كلمة المرور",
  phoneLabel: "رقم الهاتف",
  nationalIdLabel: "الرقم القومي",
  firstNameRequired: "الاسم الأول مطلوب",
  firstNameLettersOnly: "الاسم الأول يقبل أحرف فقط",
  lastNameRequired: "اسم العائلة مطلوب",
  lastNameLettersOnly: "اسم العائلة يقبل أحرف فقط",
  ageRequired: "العمر مطلوب",
  ageMin: "الحد الأدنى للعمر هو 21",
  ageMax: "الحد الأقصى للعمر هو 90",
  confirmPasswordRequired: "يرجى تأكيد كلمة المرور",
  passwordsNotMatching: "كلمات المرور غير متطابقة",
  phoneRequired: "رقم الهاتف مطلوب",
  phoneEgyptianOnly: "يُسمح فقط بأرقام الهواتف المصرية",
  phoneLength: "يجب أن يتكون رقم الهاتف من 11 رقمًا",
  nationalIdRequired: "الرقم القومي مطلوب",
  nationalIdEgyptianOnly: "يُسمح فقط بالأرقام القومية المصرية",
  submit: "إرسال",

  // User Profile
  edit: "تعديل",
  save: "حفظ",
  cancel: "إلغاء",
  deleteAccount: "حذف الحساب",
  deleteAccountConfirmTitle: "هل أنت تأكد؟",
  deleteAccountConfirmText: "لن تتمكن من التراجع عن حذف هذا الحساب!",
  yesDeleteIt: "نعم، احذفه!",

  // Dashboard & Meters
  ownedMeters: "العدادات المملوكة",
  noMetersFound: "لا توجد عدادات لهذا المستخدم",
  loadingData: "جاري تحميل البيانات...",
  noType: "بدون نوع",
  noNumber: "بدون رقم",
  noAddress: "بدون عنوان",
  monthlyConsumption: "الاستهلاك الشهري",
  month: "الشهر",
  kwh: "كيلوواط/ساعة",

  // Tiers
  consumptionTiers: "شرائح الاستهلاك",
  tier: "الشريحة",
  rate: "السعر",
  egpKwh: "ج.م/ك.و.س",

  // Placeholders
  forecastUnderConstruction: "صفحة التوقعات قيد الإنشاء ......",
  walletUnderConstruction: "المحفظة الإلكترونية قيد الإنشاء ......"
};
