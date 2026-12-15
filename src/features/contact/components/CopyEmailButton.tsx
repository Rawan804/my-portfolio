import { Button } from "@/shared/components/Button";
import { useCopyToClipboard } from "@/shared/hooks/useCopyToClipboard";
import { SITE } from "@/shared/config/site";

export function CopyEmailButton() {
  const { copied, copy } = useCopyToClipboard();
  return (
    <Button variant="soft" onClick={() => copy(SITE.email)}>
      {copied ? "Email copied!" : SITE.email}
    </Button>
  );
}
