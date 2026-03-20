export const LoadingState = ({ label = 'Loading...' }: { label?: string }) => (
  <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center text-sm text-slate-500">
    {label}
  </div>
);
