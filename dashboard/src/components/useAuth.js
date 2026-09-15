import { useContext } from "react";
import AuthStore from "./authStore";

export const useAuth = () => useContext(AuthStore);
