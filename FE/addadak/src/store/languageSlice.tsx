import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Language } from "../translations";

interface LanguageState {
  lang: Language;
}

const getInitialLanguage = (): Language => {
  const saved = localStorage.getItem("lang");
  if (saved === "ar" || saved === "en") {
    return saved;
  }
  return "en";
};

const initialState: LanguageState = {
  lang: getInitialLanguage(),
};

const languageSlice = createSlice({
  name: "language",
  initialState,
  reducers: {
    setLanguage(state, action: PayloadAction<Language>) {
      state.lang = action.payload;
      localStorage.setItem("lang", action.payload);
    },
    toggleLanguage(state) {
      state.lang = state.lang === "en" ? "ar" : "en";
      localStorage.setItem("lang", state.lang);
    },
  },
});

export const { setLanguage, toggleLanguage } = languageSlice.actions;
export default languageSlice.reducer;
