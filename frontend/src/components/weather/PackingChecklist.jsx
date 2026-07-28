import { useState, useCallback } from "react";
import Card from "../ui/Card";
import SectionTitle from "../ui/SectionTitle";

export default function PackingChecklist({ items }) {
  const [checked, setChecked] = useState({});
  const [copied, setCopied] = useState(false);

  const toggle = useCallback((item) => {
    setChecked((prev) => ({ ...prev, [item]: !prev[item] }));
  }, []);

  const checkedCount = Object.values(checked).filter(Boolean).length;

  const plainText = items.map((i) => `${checked[i] ? "✓" : "☐"} ${i}`).join("\n");

  const handleCopy = async () => {
    await navigator.clipboard.writeText(plainText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([`Packing List\n\n${plainText}`], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "packing-list.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    const win = window.open("", "_blank");
    win.document.write(`<pre style="font-family:sans-serif;padding:24px">Packing List\n\n${plainText}</pre>`);
    win.print();
    win.close();
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({ title: "Packing List", text: plainText });
    } else {
      handleCopy();
    }
  };

  return (
    <Card className="animate-slide-up">
      <div className="flex items-center justify-between flex-wrap gap-2 mb-1">
        <SectionTitle icon="📦" title="Packing Checklist" />
        <span className="text-xs text-sky-600 font-medium bg-sky-50 px-2 py-1 rounded-full">
          {checkedCount}/{items.length} packed
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-sky-100 rounded-full h-1.5 mb-4">
        <div
          className="bg-sky-500 h-1.5 rounded-full transition-all duration-300"
          style={{ width: `${items.length ? (checkedCount / items.length) * 100 : 0}%` }}
        />
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {items.map((item) => (
          <li key={item}>
            <label className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={!!checked[item]}
                onChange={() => toggle(item)}
                className="w-4 h-4 accent-sky-500 rounded"
              />
              <span className={`text-sm transition-colors ${checked[item] ? "line-through text-slate-400" : "text-slate-700 group-hover:text-sky-700"}`}>
                {item}
              </span>
            </label>
          </li>
        ))}
      </ul>

      {/* Action buttons */}
      <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-sky-50">
        {[
          { label: copied ? "✓ Copied!" : "📋 Copy",    action: handleCopy     },
          { label: "⬇️ Download",                        action: handleDownload },
          { label: "🖨️ Print",                           action: handlePrint    },
          { label: "🔗 Share",                           action: handleShare    },
        ].map(({ label, action }) => (
          <button
            key={label}
            onClick={action}
            className="text-xs font-medium px-3 py-1.5 rounded-lg bg-sky-50 text-sky-700 hover:bg-sky-100 transition-colors"
          >
            {label}
          </button>
        ))}
      </div>
    </Card>
  );
}
