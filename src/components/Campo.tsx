type Props = {
  label: string;
  valor: string;
  onChange: (v: string) => void;
  multi?: boolean;
  ajuda?: string;
  erro?: string;
  placeholder?: string;
  tipo?: string;
};

export function Campo({ label, valor, onChange, multi, ajuda, erro, placeholder, tipo = "text" }: Props) {
  const cls =
    "w-full min-h-[44px] rounded-xl border bg-white px-3 py-2 text-base text-neutral-900 outline-none focus:ring-2 focus:ring-neutral-900 " +
    (erro ? "border-red-400" : "border-neutral-300");
  return (
    <label className="block space-y-1">
      <span className="text-sm font-medium text-neutral-800">{label}</span>
      {multi ? (
        <textarea rows={3} className={cls} value={valor} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input type={tipo} className={cls} value={valor} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      )}
      {ajuda && !erro && <span className="block text-xs text-neutral-500">{ajuda}</span>}
      {erro && <span className="block text-xs text-red-600">{erro}</span>}
    </label>
  );
}
