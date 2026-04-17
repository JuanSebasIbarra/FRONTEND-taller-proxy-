"use client";

import { useMutation } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { GenerateRequest, GenerateResponse } from "@/lib/types";

export function useGenerate() {
  return useMutation<GenerateResponse, Error, GenerateRequest>({
    mutationFn: (payload) => api.generateText(payload)
  });
}
