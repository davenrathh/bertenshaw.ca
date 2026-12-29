import type { Copy } from "@/content/site";

export function PlaceholderTag() {
  return (
    <span className="mr-2 inline-block rounded bg-amber-200 px-2 py-0.5 text-sm font-medium text-amber-950">
      Placeholder
    </span>
  );
}

export function CopyText({ copy, className }: { copy: Copy; className?: string }) {
  return (
    <p className={className}>
      {copy.placeholder && <PlaceholderTag />}
      {copy.text}
    </p>
  );
}
