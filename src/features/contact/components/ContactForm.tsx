import { useState, type FormEvent } from "react";
import { Button } from "@/shared/components/Button";
import { useSendMessage, type ContactMessage } from "../hooks/useSendMessage";

const EMPTY: ContactMessage = { name: "", email: "", message: "" };
const inputClass = "mt-1 w-full rounded-xl border border-[#c9a27e]/60 bg-white/80 px-4 py-2 outline-none focus:border-[#6f4e37]";

export function ContactForm() {
  const [form, setForm] = useState<ContactMessage>(EMPTY);
  const { mutate, isPending, isSuccess, isError } = useSendMessage();

  const update = (key: keyof ContactMessage) => (value: string) => setForm((f) => ({ ...f, [key]: value }));
  const submit = (e: FormEvent) => {
    e.preventDefault();
    mutate(form, { onSuccess: () => setForm(EMPTY) });
  };

  return (
    <form onSubmit={submit} className="space-y-4 text-left">
      <label className="block text-sm font-medium">
        Name
        <input required className={inputClass} value={form.name} onChange={(e) => update("name")(e.target.value)} />
      </label>
      <label className="block text-sm font-medium">
        Email
        <input required type="email" className={inputClass} value={form.email} onChange={(e) => update("email")(e.target.value)} />
      </label>
      <label className="block text-sm font-medium">
        Message
        <textarea required rows={4} className={inputClass} value={form.message} onChange={(e) => update("message")(e.target.value)} />
      </label>
      <Button type="submit" disabled={isPending}>{isPending ? "Sending..." : "Send message"}</Button>
      {isSuccess && <p className="text-sm text-green-700">Thanks! I'll get back to you soon.</p>}
      {isError && <p className="text-sm text-red-700">Couldn't send. Please email me directly.</p>}
    </form>
  );
}
