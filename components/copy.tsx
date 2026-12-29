import type { Copy } from "@/content/site";

export function CopyText({ copy, className }: { copy: Copy; className?: string }) {
  return <p className={className}>{copy.text}</p>;
}
