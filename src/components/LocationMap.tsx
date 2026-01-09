import { MapPin } from 'lucide-react';

interface LocationMapProps {
  latitude: number;
  longitude: number;
  city: string;
  country: string;
}

export function LocationMap({ latitude, longitude, city, country }: LocationMapProps) {
  // Using OpenStreetMap static tile as a simple map display
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${longitude - 0.1}%2C${latitude - 0.1}%2C${longitude + 0.1}%2C${latitude + 0.1}&layer=mapnik&marker=${latitude}%2C${longitude}`;

  return (
    <div
      className="card-glow rounded-lg p-6 animate-fade-in-up"
      style={{ animationDelay: '400ms' }}
    >
      <div className="flex items-center gap-3 mb-5">
        <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
          <MapPin className="w-5 h-5" />
        </div>
        <h2 className="text-lg font-semibold text-foreground">Your Location</h2>
      </div>

      <div className="relative rounded-lg overflow-hidden border border-border">
        <iframe
          src={mapUrl}
          width="100%"
          height="300"
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title={`Map showing location of ${city}, ${country}`}
          className="grayscale-[30%] contrast-[1.1]"
        />
        <div className="absolute inset-0 pointer-events-none border border-primary/20 rounded-lg" />
      </div>

      <div className="mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground">
        <MapPin className="w-4 h-4 text-primary" />
        <span>
          {city}, {country}
        </span>
        <span className="text-border">•</span>
        <span className="font-mono">
          {latitude.toFixed(4)}°, {longitude.toFixed(4)}°
        </span>
      </div>
    </div>
  );
}
