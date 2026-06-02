type StatCardProps = {
  label: string;
  value: string;
  change?: string;
  positive?: boolean;
  icon?: React.ReactNode;
};

export function StatCard({ label, value, change, positive, icon }: StatCardProps) {
  return (
    <div className="glass card-hover rounded-2xl p-5">
      <div className="flex items-start justify-between">
        <p className="text-sm text-zinc-500">{label}</p>
        {icon && (
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10">
            {icon}
          </span>
        )}
      </div>
      <p className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
        {value}
      </p>
      {change && (
        <p
          className={`mt-1 text-xs font-medium ${
            positive ? "text-emerald-400" : "text-red-400"
          }`}
        >
          {change}
        </p>
      )}
    </div>
  );
}
