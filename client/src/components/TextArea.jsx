export default function TextArea({ label, ...props }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="font-medium text-sm">{label}</label>
      <textarea
        {...props}
        className="border rounded px-3 py-2 w-full min-h-[90px] focus:ring-2 ring-blue-400"
      />
    </div>
  );
}