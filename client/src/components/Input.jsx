export default function Input({ label, ...props }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="font-medium text-sm">{label}</label>
      <input
        {...props}
        className="border rounded px-3 py-2 w-full focus:ring-2 ring-blue-400"
      />
    </div>
  );
}
