import { useState, useEffect } from 'react';
import type { IPInfo } from '@/types/ipInfo';

interface UseIPInfoResult {
  data: IPInfo | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
  lookupIP: (ip: string) => void;
}

export function useIPInfo(): UseIPInfoResult {
  const [data, setData] = useState<IPInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchIPInfo = async (ip?: string) => {
    setLoading(true);
    setError(null);

    try {
      const url = ip
        ? `https://ipwho.is/${encodeURIComponent(ip)}?fields=ip,success,type,continent,country,country_code,region,city,latitude,longitude,postal,flag,connection,timezone,security,is_eu`
        : 'https://ipwho.is/?fields=ip,success,type,continent,country,country_code,region,city,latitude,longitude,postal,flag,connection,timezone,security,is_eu';

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error('Failed to fetch IP information');
      }

      const result = await response.json();

      if (!result.success) {
        throw new Error(result.message || 'Unable to retrieve IP information');
      }

      setData(result as IPInfo);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIPInfo();
  }, []);

  const lookupIP = (ip: string) => {
    fetchIPInfo(ip);
  };

  return { data, loading, error, refetch: () => fetchIPInfo(), lookupIP };
}
