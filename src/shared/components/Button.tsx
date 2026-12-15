import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  href?: string;
  download?: boolean;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  variant?: "solid" | "soft";
};

const styles = {
  solid: "bg-[#6f4e37] text-white hover:bg-[#3b2417]",
  soft: "bg-white/80 text-[#3b2417] hover:bg-white",
};

export function Button({ children, href, download, onClick, type = "button", disabled, variant = "solid" }: Props) {
  const className = `inline-block rounded-full px-6 py-3 font-medium transition disabled:opacity-60 ${styles[variant]}`;
  if (href) {
    return (
      <a href={href} download={download} className={className}>
        {children}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={className}>
      {children}
    </button>
  );
}
