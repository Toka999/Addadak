export const en = {
  // Navigation & Headers
  login: "Login",
  signUp: "Sign Up",
  logout: "Logout",
  welcome: "Welcome",
  profile: "Profile",
  dashboard: "Dashboard",
  forecast: "Forecast",
  myWallet: "My wallet",
  refresh: "Refresh",

  // Utilities
  electricity: "Electricity",
  gas: "Gas",
  water: "Water",

  // Home Page
  homeTitle: "Take Control of your Energy Costs.",
  homeSubtitle: "Monitor, analyze and optimize your electricity and gas consumption with intelligent insights.",
  getStartedRegister: "Get started - Register",
  card1Title: "Register & Login",
  card1Desc: "Create your account and access your personalized energy dashboard instantly",
  card2Title: "Track Appliances",
  card2Desc: "Monitor individual appliance consumption and identify energy hogs in real-time",
  card3Title: "Manage Credit",
  card3Desc: "Top up and track your prepaid energy credit with smart duration estimates.",

  // Login Page
  loginHeader: "Login to your account",
  emailLabel: "Email",
  passwordLabel: "Password",
  emailRequired: "Email is required",
  emailInvalid: "Please enter a valid email format",
  passwordRequired: "Password is required",
  passwordPattern: "password should have at least one capital letter, a small letter, a digit and a symbol",
  passwordMinLength: "min lenght of password should be 8 characters",
  loading: "Loading....",
  clear: "Clear",

  // Register Page
  registerTitle1: "Create your own account,",
  registerTitle2: "and track your",
  registerTitle3: "home meters",
  firstNameLabel: "First Name",
  lastNameLabel: "Last Name",
  ageLabel: "Age",
  confirmPasswordLabel: "Confirm Password",
  phoneLabel: "Phone Number",
  nationalIdLabel: "National ID",
  firstNameRequired: "First name is required",
  firstNameLettersOnly: "First Name accepts letters only",
  lastNameRequired: "Last name is required",
  lastNameLettersOnly: "Last Name accepts letters only",
  ageRequired: "Age is required",
  ageMin: "Minimum age is 21",
  ageMax: "Maximum age is 90",
  confirmPasswordRequired: "Please confirm your password",
  passwordsNotMatching: "passwords are not matching",
  phoneRequired: "Phone number is required",
  phoneEgyptianOnly: "only Egyptian numbers are allowed",
  phoneLength: "Phone number should be 11 digits",
  nationalIdRequired: "National Id is required",
  nationalIdEgyptianOnly: "Only Egytian national IDs are allowed",
  submit: "Submit",

  // User Profile
  edit: "Edit",
  save: "Save",
  cancel: "Cancel",
  deleteAccount: "Delete Account",
  deleteAccountConfirmTitle: "Are you sure?",
  deleteAccountConfirmText: "You won't be able to revert this account deletion!",
  yesDeleteIt: "Yes, delete it!",

  // Dashboard & Meters
  ownedMeters: "Owned Meters",
  noMetersFound: "No Meters for this user",
  loadingData: "Loading data ...",
  noType: "No type",
  noNumber: "No Number",
  noAddress: "No address",
  monthlyConsumption: "Monthly consumption",
  month: "Month",
  kwh: "Kwh",

  // Tiers
  consumptionTiers: "Consumption tiers",
  tier: "Tier",
  rate: "Rate",
  egpKwh: "EGP/kWh",

  // Placeholders
  forecastUnderConstruction: "Forecast Under Construction ......",
  walletUnderConstruction: "E-wallet Under Construction ......"
};

export type TranslationKeys = keyof typeof en;
