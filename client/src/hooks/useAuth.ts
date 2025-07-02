import { useLoginMutation, useMeQuery } from "@/app/api/authApi";
import { clearUser, setUser } from "@/app/slices/auth.slice";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useAppSelector } from "./hooks";

export const useAuth = () => {
  const dispatch = useDispatch();
  const user = useAppSelector((state) => state.auth.value);

  const [loginMutation, { isLoading, error }] = useLoginMutation();
  const { data: meData, isSuccess } = useMeQuery(undefined, {
    skip: !!user,
  });

  useEffect(() => {
    if (isSuccess && meData) {
      dispatch(setUser(meData));
    }
  }, [isSuccess, meData, dispatch]);

  const login = async (credentials: { email: string; password: string }) => {
    try {
      await loginMutation(credentials).unwrap();
    } catch {
      dispatch(clearUser());
      throw new Error("Login failed");
    }
  };

  const signUp = async () => {
    try {
    } catch {
      dispatch(clearUser());
    }
  };

  const logout = () => {
    dispatch(clearUser());
  };

  return {
    user,
    login,
    logout,
    signUp,
    isLoading,
    error,
  };
};
