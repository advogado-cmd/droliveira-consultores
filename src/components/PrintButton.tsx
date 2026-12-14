"use client";
import { Icons } from "./icons";
export default function PrintButton({ label }: { label: string }) {
  return <button onClick={() => window.print()} className="inline-flex items-center gap-2 rounded border border-graphite-800 px-5 py-3 font-medium text-brand hover:bg-canvas"><Icons.download className="h-5 w-5" />{label}</button>;
}
