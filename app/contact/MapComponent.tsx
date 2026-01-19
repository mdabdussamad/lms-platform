// app/contact/MapComponent.tsx
'use client';

import { useEffect, useRef } from 'react';

const MapComponent = () => {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mapInstance: google.maps.Map | null = null;
    let abortController = new AbortController();

    const initMap = async () => {
      try {
        // Modern Google Maps v3.54+ - use importLibrary instead of deprecated Loader
        const { Map } = await google.maps.importLibrary('maps') as any;
        const { AdvancedMarkerElement } = await google.maps.importLibrary('marker') as any;

        if (!mapRef.current) return;

        // Initialize map
        mapInstance = new Map(mapRef.current, {
          zoom: 15,
          center: { lat: 27.7172, lng: 85.3240 }, // Kathmandu
          mapId: 'DEMO_MAP_ID', // Optional - create in Google Cloud Console
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: false,
        });

        // Custom marker (AdvancedMarkerElement replaces deprecated Marker)
        const marker = new AdvancedMarkerElement({
          map: mapInstance,
          position: { lat: 27.7172, lng: 85.3240 },
          title: 'LearnHub Office',
          gmpDraggable: false,
        });

      } catch (error) {
        console.error('Google Maps failed to load:', error);
      }
    };

    initMap();

    return () => {
      abortController.abort();
      if (mapInstance) {
        google.maps.event.clearInstanceListeners(mapInstance);
      }
    };
  }, []);

  return (
    <div 
      ref={mapRef}
      style={{ width: '100%', height: '100%', minHeight: '300px' }}
      className="w-full h-full rounded-lg"
    />
  );
};

export default MapComponent;
