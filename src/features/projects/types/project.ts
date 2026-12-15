export type Project = {
  id: string;
  name: string;
  category: "flutter" | "web";
  summary: string;
  tech: string[];
  live?: string;
  code?: string;
  images?: string[];
  details?: string[];
};
