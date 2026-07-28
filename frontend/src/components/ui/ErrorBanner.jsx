export default function ErrorBanner({ message, onDismiss }) {
  return (
    <div className="flex items-start gap-3 bg-red-50 border border-red-200 text-red-700 rounded-2xl p-4 animate-fade-in">
      <span className="text-xl mt-0.5">⚠️</span>
      <div className="flex-1 text-sm font-medium">{message}</div>
      {onDismiss && (
        <button onClick={onDismiss} className="text-red-400 hover:text-red-600 text-lg leading-none">✕</button>
      )}
    </div>
  );
}
