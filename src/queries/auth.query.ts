"use client";

import { useMutation } from "@tanstack/react-query";
import {
	login,
	LoginPayload,
	forgotPassword,
	resetPassword,
	ForgotPasswordPayload,
	ResetPasswordPayload,
} from "@/api/auth.api";

export const useLogin = () =>
	useMutation({
		mutationFn: (payload: LoginPayload) => login(payload),
	});

export const useForgotPassword = () =>
	useMutation({
		mutationFn: (payload: ForgotPasswordPayload) => forgotPassword(payload),
	});

export const useResetPassword = () =>
	useMutation({
		mutationFn: (payload: ResetPasswordPayload) => resetPassword(payload),
	});
