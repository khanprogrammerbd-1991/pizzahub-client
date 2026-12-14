import { Loader2 } from "lucide-react";

export default function GlobalLoading() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 px-4">
      <Loader2 className="w-9 h-9 animate-spin text-primary" />
      <p className="text-sm font-semibold text-base-content/70">
        Firing up the brick oven...
      </p>
    </div>
  );
}