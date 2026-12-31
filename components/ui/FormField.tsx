"use client";

import Image from "next/image";
import { useState, type ComponentProps } from "react";

type Props = ComponentProps<"input"> & { label: string; icon?: string; error?: string };

export default function FormField({ label, icon, error, type = "text", ...input }: Props) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <div>
      <label htmlFor={input.name} className="mb-1 block text-[10px] font-bold uppercase tracking-wide text-muted">
        {label}
      </label>
      <div className={`flex items-center gap-3 rounded-lg border bg-field px-3 ${error ? "border-red-400" : "border-transparent focus-within:border-accent"}`}>
        {icon && <Image src={icon} alt="" width={16} height={14} />}
        <input
          id={input.name}
          type={isPassword && show ? "text" : type}
          className="w-full bg-transparent py-2 text-[12px] outline-none placeholder:text-placeholder"
          {...input}
        />
        {isPassword && (
          <button type="button" onClick={() => setShow(!show)} aria-label="Show or hide password">
            <Image src="/icons/eye.svg" alt="" width={16} height={11} />
          </button>
        )}
      </div>
      {error && <p className="mt-1 text-[10px] text-red-400">{error}</p>}
    </div>
  );
}