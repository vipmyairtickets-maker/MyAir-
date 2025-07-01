import { X } from "lucide-react";
import React from "react";
import Button from "@/components/button";
import { useLoginMutation } from "@/app/api/authApi";
import { useForm } from "react-hook-form";
import { loginValidation } from "@/validations/auth.scheme";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

type LoginData = z.infer<typeof loginValidation>;

const SignInModal: React.FC<Props> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [login] = useLoginMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginData>({
    resolver: zodResolver(loginValidation),
  });

  const onSubmit = async (value: LoginData) => {
    await login({
      password: value.password,
      email: value.email,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white p-6 rounded-xl w-full max-w-md shadow-xl relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-gray-500 hover:text-black text-lg"
        >
          <X />
        </button>
        <h2 className="text-2xl font-bold mb-4 text-center">Sign In</h2>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4 text-black"
        >
          <input
            type="email"
            placeholder="Email"
            className="w-full border px-4 py-2 rounded"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>
          )}
          <input
            type="password"
            placeholder="Password"
            className="w-full border px-4 py-2 rounded"
            {...register("password")}
          />
          {errors.password && (
            <p className="text-red-600 text-sm mt-1">
              {errors.password.message}
            </p>
          )}
          <Button type="submit">Login</Button>
        </form>
      </div>
    </div>
  );
};

export default SignInModal;
