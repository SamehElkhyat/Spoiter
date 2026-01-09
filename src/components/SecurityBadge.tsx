import { Shield, ShieldAlert, ShieldCheck } from 'lucide-react';

interface SecurityBadgeProps {
  isSecure: boolean;
  label: string;
}

export function SecurityBadge({ isSecure, label }: SecurityBadgeProps) {
  return (
    <div
      className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${
        isSecure ? 'status-safe' : 'status-warning'
      }`}
    >
      {isSecure ? (
        <ShieldCheck className="w-4 h-4" />
      ) : (
        <ShieldAlert className="w-4 h-4" />
      )}
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}

interface SecurityStatusProps {
  vpn: boolean;
  proxy: boolean;
  tor: boolean;
}

export function SecurityStatus({ vpn, proxy, tor }: SecurityStatusProps) {
  const isClean = !vpn && !proxy && !tor;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 mb-4">
        <div
          className={`p-3 rounded-full ${
            isClean ? 'bg-success/20' : 'bg-destructive/20'
          }`}
        >
          {isClean ? (
            <Shield className="w-6 h-6 text-success" />
          ) : (
            <ShieldAlert className="w-6 h-6 text-destructive" />
          )}
        </div>
        <div>
          <p className={`font-semibold ${isClean ? 'text-success' : 'text-destructive'}`}>
            {isClean ? 'Direct Connection' : 'Protected Connection'}
          </p>
          <p className="text-sm text-muted-foreground">
            {isClean
              ? 'No VPN, Proxy, or TOR detected'
              : 'Privacy tools detected'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <SecurityBadge isSecure={!vpn} label={vpn ? 'VPN Active' : 'No VPN'} />
        <SecurityBadge isSecure={!proxy} label={proxy ? 'Proxy Active' : 'No Proxy'} />
        <SecurityBadge isSecure={!tor} label={tor ? 'TOR Active' : 'No TOR'} />
      </div>
    </div>
  );
}
