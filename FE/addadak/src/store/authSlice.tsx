import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface AuthState {
  nid: string;
  id: string;
  firstName:string,
  status:"unknown" | "authenticated" | "guest",

}

const  initialState: AuthState = {
  nid: "",
  id: "",
  firstName:"",
  status: "unknown"
};

const applyAuthenticated = (state: AuthState, action: PayloadAction<{ nid: string; id: string; firstName: string }>) => {
  state.nid = action.payload.nid;
  state.id = action.payload.id;
  state.firstName = action.payload.firstName;
  state.status = "authenticated";
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login:applyAuthenticated,
    setAuthenticated: applyAuthenticated,
    logout(state) {
      state.nid = "";
      state.id = "";
      state.firstName="";
      state.status="guest"
    },
   
      
    
  },
});

export const { login, logout ,setAuthenticated} = authSlice.actions;
export default authSlice.reducer;
