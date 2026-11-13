export default function Loader({ text = 'Generating your blueprint…' }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-6">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-4 border-gray-800" />
        <div className="absolute inset-0 rounded-full border-4 border-t-brand-500 animate-spin" />
      </div>
      <p className="text-gray-400 text-sm font-medium">{text}</p>
    </div>
  )
}
