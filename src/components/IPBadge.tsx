import { Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface IPBadgeProps {
  ip: string;
  type: string;
}

export function IPBadge({ ip, type }: IPBadgeProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(ip);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="inline-flex items-center gap-4 px-6 py-4 rounded-xl bg-secondary border border-border animate-pulse-glow">
      <div className="text-center">
        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
          Your IP Address
        </p>
        <p className="text-2xl md:text-3xl font-mono font-semibold text-primary">
          {ip}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <span className="px-2 py-1 text-xs font-medium rounded bg-primary/20 text-primary uppercase">
          {type}
        </span>
        <button
          onClick={handleCopy}
          className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
          title="Copy IP address"
        >
          {copied ? (
            <Check className="w-4 h-4 text-success" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
        </button>
      </div>
    </div>
  );
}
