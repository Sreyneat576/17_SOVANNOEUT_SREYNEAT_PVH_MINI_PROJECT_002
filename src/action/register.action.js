"use server";
import { registerService } from "@/services/register.service";

export const registerAction = async (userData) => {
  try {
    const response = await registerService(userData);
    return response;
  } catch (error) {
    throw error;
  }
};
