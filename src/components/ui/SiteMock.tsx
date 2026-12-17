import type { ServiceSlug } from "@/lib/site";

/** Decorative browser-window mock-up that shows the "shape" of each website type. */
const bar = (w: string, extra = "") => (
  <span className={`block h-2 rounded-full bg-[#e4dff0] ${extra}`} style={{ width: w }} />
);

function Body({ kind }: { kind: ServiceSlug }) {
  switch (kind) {
    case "custom-websites":
      return (
        <div className="grid h-full grid-cols-5 gap-3 p-4">
          <div className="col-span-3 flex flex-col justify-center gap-2.5">
            <span className="block h-4 w-4/5 rounded-full bg-ink" />
            <span className="block h-4 w-3/5 rounded-full bg-gradient-to-r from-brand to-brand-mid" />
            {bar("90%")}
            {bar("70%")}
            <span className="mt-2 block h-7 w-24 rounded-full bg-ink" />
          </div>
          <div className="col-span-2 rounded-2xl bg-gradient-to-br from-brand via-brand-mid to-brand-deep">
            <span className="m-3 block size-8 rounded-full bg-white/25" />
          </div>
        </div>
      );
    case "dynamic-websites":
      return (
        <div className="grid h-full grid-cols-[3rem_1fr] gap-3 p-3">
          <div className="flex flex-col gap-2 rounded-xl bg-brand-deep p-2">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={`block h-2 rounded-full ${i === 0 ? "bg-white" : "bg-white/30"}`} />
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <div className="grid grid-cols-3 gap-2">
              {["bg-brand-tint", "bg-mist", "bg-brand-tint"].map((c, i) => (
                <div key={i} className={`rounded-xl p-2 ${c}`}>
                  <span className="block h-1.5 w-1/2 rounded-full bg-brand/40" />
                  <span className="mt-2 block h-3 w-3/4 rounded-full bg-ink/80" />
                </div>
              ))}
            </div>
            <div className="flex flex-1 items-end gap-1.5 rounded-xl bg-mist p-3">
              {[40, 65, 50, 80, 60, 92, 70, 100].map((h, i) => (
                <span
                  key={i}
                  className="block flex-1 rounded-t-md bg-gradient-to-t from-brand to-[#b98cff]"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      );
    case "ecommerce-websites":
      return (
        <div className="flex h-full flex-col gap-3 p-3">
          <div className="flex items-center justify-between">
            {bar("30%")}
            <span className="block h-6 w-16 rounded-full bg-ink" />
          </div>
          <div className="grid flex-1 grid-cols-3 gap-2.5">
            {["from-brand-tint", "from-[#cdb6f1]", "from-mist"].map((g, i) => (
              <div key={i} className="flex flex-col gap-1.5">
                <span className={`block flex-1 rounded-xl bg-gradient-to-br ${g} to-white`} />
                {bar("80%")}
                <span className="block h-2 w-1/3 rounded-full bg-brand" />
              </div>
            ))}
          </div>
        </div>
      );
    case "corporate-websites":
      return (
        <div className="flex h-full flex-col gap-3 p-3">
          <div className="flex items-center gap-3">
            <span className="block size-4 rounded-md bg-brand" />
            {bar("14%")}
            {bar("14%")}
            {bar("14%")}
          </div>
          <div className="flex-1 rounded-2xl bg-gradient-to-r from-brand-deep to-brand-mid p-4">
            <span className="block h-3 w-1/2 rounded-full bg-white" />
            <span className="mt-2 block h-2 w-1/3 rounded-full bg-white/40" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-xl bg-mist p-2">
                <span className="block size-4 rounded-full bg-brand-tint" />
                <span className="mt-2 block h-1.5 w-4/5 rounded-full bg-ink/20" />
              </div>
            ))}
          </div>
        </div>
      );
    default:
      return (
        <div className="grid h-full grid-cols-5 gap-3 p-4">
          <div className="col-span-3 flex flex-col justify-center gap-2.5">
            <span className="block h-4 w-full rounded-full bg-ink" />
            <span className="block h-4 w-2/3 rounded-full bg-ink" />
            {bar("85%")}
            <span className="mt-2 block h-8 w-28 rounded-full bg-gradient-to-r from-brand to-brand-mid" />
          </div>
          <div className="col-span-2 flex flex-col justify-center gap-2 rounded-2xl bg-mist p-3">
            <span className="block h-6 rounded-lg bg-white" />
            <span className="block h-6 rounded-lg bg-white" />
            <span className="block h-6 rounded-lg bg-brand" />
          </div>
        </div>
      );
  }
}

export default function SiteMock({ kind, className = "" }: { kind: ServiceSlug; className?: string }) {
  return (
    <div
      aria-hidden
      dir="ltr"
      className={`overflow-hidden rounded-[1rem] bg-white shadow-[0_30px_70px_-28px_rgba(13,4,60,0.55)] ring-1 ring-black/5 ${className}`}
    >
      <div className="flex items-center gap-1.5 border-b border-line bg-[#faf9fd] px-3 py-2">
        <span className="size-2 rounded-full bg-[#ff6b6b]" />
        <span className="size-2 rounded-full bg-[#ffc14d]" />
        <span className="size-2 rounded-full bg-[#4cd08a]" />
        <span className="ms-3 h-4 flex-1 rounded-full bg-[#eeebf5]" />
      </div>
      <div className="aspect-[16/10]">
        <Body kind={kind} />
      </div>
    </div>
  );
}
