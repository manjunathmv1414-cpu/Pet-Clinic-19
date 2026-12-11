import React, { useState, useCallback } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  InfoWindow,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  APILoadingStatus,
} from '@vis.gl/react-google-maps';
import { MapPin, Navigation, Phone, Clock } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

function ClinicMarkerWithInfo() {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  const handleMarkerClick = useCallback(() => {
    setInfoOpen((prev) => !prev);
  }, []);

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${CLINIC_INFO.coordinates.lat},${CLINIC_INFO.coordinates.lng}`;

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={CLINIC_INFO.coordinates}
        title={CLINIC_INFO.name}
        onClick={handleMarkerClick}
      >
        <Pin background="#087F8C" borderColor="#193B50" glyphColor="#FFC857" scale={1.25} />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={270}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#193B50]">
            <p className="font-display font-bold text-sm text-[#087F8C]">
              {CLINIC_INFO.name}
            </p>
            <p className="text-xs text-[#193B50]/80 mt-1">{CLINIC_INFO.address}</p>
            <p className="text-xs text-[#193B50]/75 mt-1 tabular-nums">{CLINIC_INFO.phone}</p>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 mt-2.5 text-xs font-semibold text-[#087F8C] hover:underline"
            >
              <Navigation className="w-3.5 h-3.5" />
              Get Directions
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function MapStatusContent() {
  const status = useApiLoadingStatus();
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${CLINIC_INFO.coordinates.lat},${CLINIC_INFO.coordinates.lng}`;

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="h-[380px] w-full rounded-3xl bg-[#E8F5EF] border border-[#193B50]/10 p-8 flex flex-col items-center justify-center text-center">
        <div className="w-12 h-12 rounded-2xl bg-[#087F8C] text-white flex items-center justify-center mb-4">
          <MapPin className="w-6 h-6" />
        </div>
        <h4 className="font-display font-bold text-lg text-[#193B50]">{CLINIC_INFO.name}</h4>
        <p className="text-sm text-[#193B50]/80 mt-1 max-w-sm">{CLINIC_INFO.address}</p>
        <p className="text-xs text-[#193B50]/65 mt-2">
          Dedicated parking lot behind Hawthorne Grove Ave · Wheelchair &amp; stroller ramp
        </p>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#087F8C] text-white text-sm font-semibold hover:bg-[#066974] transition-colors"
        >
          <Navigation className="w-4 h-4" />
          Open in Google Maps
        </a>
      </div>
    );
  }

  return (
    <div className="h-[380px] w-full rounded-3xl overflow-hidden border border-[#193B50]/15 shadow-sm relative bg-[#E8F5EF]">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={CLINIC_INFO.coordinates}
        defaultZoom={15}
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <ClinicMarkerWithInfo />
      </GoogleMap>
    </div>
  );
}

export function ClinicMap() {
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${CLINIC_INFO.coordinates.lat},${CLINIC_INFO.coordinates.lng}`;

  if (!MAPS_API_KEY) {
    return (
      <div className="h-[380px] w-full rounded-3xl bg-gradient-to-br from-[#E8F5EF] via-[#FFF9EF] to-[#FFE5D6] border border-[#193B50]/10 p-8 flex flex-col items-center justify-center text-center">
        <div className="w-14 h-14 rounded-2xl bg-[#087F8C] text-white flex items-center justify-center mb-4 shadow-sm">
          <MapPin className="w-7 h-7" />
        </div>
        <h4 className="font-display font-bold text-xl text-[#193B50]">{CLINIC_INFO.name}</h4>
        <p className="text-sm text-[#193B50]/80 mt-2 max-w-sm">{CLINIC_INFO.address}</p>
        <div className="mt-4 flex flex-wrap justify-center gap-4 text-xs text-[#193B50]/75 tabular-nums">
          <span className="inline-flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-[#087F8C]" />
            {CLINIC_INFO.phone}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#64B66B]" />
            Open Daily
          </span>
        </div>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#087F8C] hover:bg-[#066974] text-white text-sm font-display font-semibold transition-colors"
        >
          <Navigation className="w-4 h-4" />
          Get Directions on Google Maps
        </a>
      </div>
    );
  }

  return (
    <APIProvider
      apiKey={MAPS_API_KEY}
      libraries={['marker']}
      language="en"
      region="US"
    >
      <MapStatusContent />
    </APIProvider>
  );
}
