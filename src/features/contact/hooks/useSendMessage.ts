import { useMutation } from "@tanstack/react-query";
import { api } from "@/shared/api/http";

export type ContactMessage = { name: string; email: string; message: string };

/** POSTs to `${VITE_API_URL}/messages`. Change the path to match your backend. */
export function useSendMessage() {
  return useMutation({
    mutationFn: (data: ContactMessage) => api.post<{ ok: boolean }>("/messages", data),
  });
}
