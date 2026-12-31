
import Image from "next/image";

const providers = [
  { name: "GitHub", icon: "/icons/github.svg" },
  { name: "Google", icon: "/icons/google.svg" },
];

export default function SocialButtons({ label }: { label: string }) {
  return (
    <div className="mt-3">
      <div className="grid grid-cols-2 gap-2">
        {providers.map((p) => (
          <button
            key={p.name}
            type="button"
            className="flex items-center justify-center gap-2 rounded-lg bg-white/[0.03] py-1.5 text-[11px] font-semibold hover:bg-white/10"
          >
            <Image src={p.icon} alt="" width={14} height={14} />
            {p.name}
          </button>
        ))}
      </div>

      <div className="my-2.5 flex items-center gap-3 text-[10px] text-muted">
        <span className="h-px flex-1 bg-white/10" />
        {label}
        <span className="h-px flex-1 bg-white/10" />
      </div>
    </div>
  );
}
