import { Globe, Wifi, Shield, Clock, MapPin, Building } from 'lucide-react';
import { useIPInfo } from '@/hooks/useIPInfo';
import { InfoCard, InfoRow } from '@/components/InfoCard';
import { SecurityStatus } from '@/components/SecurityBadge';
import { LoadingSkeleton } from '@/components/LoadingSkeleton';
import { ErrorDisplay } from '@/components/ErrorDisplay';
import { LocationMap } from '@/components/LocationMap';
import { IPBadge } from '@/components/IPBadge';
import { ManualLookup } from '@/components/ManualLookup';

const Index = () => {
  const { data, loading, error, refetch, lookupIP } = useIPInfo();

  if (loading) {
    return <LoadingSkeleton />;
  }

  if (error || !data) {
    return <ErrorDisplay message={error || 'Unknown error'} onRetry={refetch} />;
  }

  const formatTime = (timeString: string) => {
    try {
      const date = new Date(timeString);
      return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      });
    } catch {
      return timeString;
    }
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background glow effect */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none"
        style={{ background: 'var(--gradient-glow)' }}
      />

      <div className="relative z-10 p-6 md:p-10">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <header className="text-center mb-10 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border mb-6">
              <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <span className="text-sm text-muted-foreground">Live Detection</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              IP Address <span className="text-primary">Lookup</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Instantly discover your IP address and detailed location information
            </p>
          </header>

          {/* Manual IP Lookup */}
          <div className="mb-8 animate-fade-in-up" style={{ animationDelay: '50ms' }}>
            <ManualLookup onSearch={lookupIP} isLoading={loading} />
          </div>

          {/* IP Badge */}
          <div className="flex justify-center mb-10">
            <IPBadge ip={data.ip} type={data.type} />
          </div>

          {/* Info Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            {/* Location Card */}
            <InfoCard title="Location" icon={<Globe className="w-5 h-5" />} delay={100}>
              <InfoRow
                label="Country"
                value={
                  <span className="flex items-center gap-2">
                    <span className="text-2xl">{data.flag?.emoji}</span>
                    {data.country}
                  </span>
                }
              />
              <InfoRow label="City" value={data.city || 'N/A'} />
              <InfoRow label="Region" value={data.region || 'N/A'} />
              <InfoRow label="Postal Code" value={data.postal || 'N/A'} />
            </InfoCard>

            {/* Coordinates Card */}
            <InfoCard title="Coordinates" icon={<MapPin className="w-5 h-5" />} delay={200}>
              <InfoRow label="Latitude" value={data.latitude.toFixed(6)} mono />
              <InfoRow label="Longitude" value={data.longitude.toFixed(6)} mono />
              <InfoRow label="Continent" value={data.continent} />
            </InfoCard>

            {/* Network Card */}
            <InfoCard title="Network" icon={<Wifi className="w-5 h-5" />} delay={300}>
              <InfoRow label="ISP" value={data.connection?.isp || 'N/A'} />
              <InfoRow label="Organization" value={data.connection?.org || 'N/A'} />
              <InfoRow label="ASN" value={`AS${data.connection?.asn || 'N/A'}`} mono />
            </InfoCard>

            {/* Timezone Card */}
            <InfoCard title="Timezone" icon={<Clock className="w-5 h-5" />} delay={350}>
              <InfoRow label="Timezone" value={data.timezone?.id || 'N/A'} />
              <InfoRow label="UTC Offset" value={data.timezone?.utc || 'N/A'} />
              <InfoRow
                label="Local Time"
                value={formatTime(data.timezone?.current_time)}
                mono
              />
              <InfoRow
                label="DST Active"
                value={data.timezone?.is_dst ? 'Yes' : 'No'}
              />
            </InfoCard>

            {/* Security Card */}
            <InfoCard
              title="Security Status"
              icon={<Shield className="w-5 h-5" />}
              delay={400}
            >
              <SecurityStatus
                vpn={data.security?.vpn || false}
                proxy={data.security?.proxy || false}
                tor={data.security?.tor || false}
              />
            </InfoCard>

            {/* Additional Info Card */}
            <InfoCard title="Additional Info" icon={<Building className="w-5 h-5" />} delay={450}>
              <InfoRow label="IP Version" value={data.type?.toUpperCase() || 'N/A'} />
              <InfoRow label="EU Member" value={data.is_eu ? 'Yes' : 'No'} />
              <InfoRow label="Country Code" value={data.country_code || 'N/A'} />
            </InfoCard>
          </div>

          {/* Map Section */}
          <LocationMap
            latitude={data.latitude}
            longitude={data.longitude}
            city={data.city}
            country={data.country}
          />

          {/* Footer */}
          <footer className="mt-12 text-center text-sm text-muted-foreground animate-fade-in-up" style={{ animationDelay: '500ms' }}>
            <p>
              Data provided by{' '}
              <a
                href="https://ipwho.is"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                ipwho.is
              </a>
              {' '}• No data is stored or logged
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default Index;
