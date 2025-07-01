import { createUser, findUserByEmail } from "@src/services/user.service";
import {
  loginValidation,
  registerValidation,
} from "@src/validations/auth.scheme";
import { Request, Response } from "express";
import asyncHandler from "express-async-handler";
import argon2 from "argon2";
import { AppError } from "@src/lib/app-error.class";
import { generateToken } from "@src/utils/token-generator";

export const register = asyncHandler(async (req: Request, res: Response) => {
  const validationValues = registerValidation.parse(req.body);

  await createUser(validationValues);
  res.status(201).json({ message: "User created successfully" });
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = loginValidation.parse(req.body);

  const user = await findUserByEmail(email, {
    id: true,
    password_hash: true,
    email: true,
  });

  const isValid = argon2.verify(user.password_hash, password);
  if (!isValid) throw new AppError("Invalid Password", 401);

  const { accessToken, refreshToken } = await generateToken(user);
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 30 * 24 * 60 * 60 * 1000,
  });
  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 1 * 24 * 60 * 1000,
  });
  res.status(200).json({ message: "Logged in successfully" });
});

export const getMe = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user === null)
    throw new AppError("Invalid token. Please log in again.", 401);

  res.json(req.user);
});
