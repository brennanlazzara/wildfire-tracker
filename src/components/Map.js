import React from 'react';
import GoogleMapReact from 'google-map-react';

export const Map = ({ center, zoom }) => {
  return (
    <div>
      <GoogleMapReact
        bootstrapURLKeys={{ key: '<google-api-key>' }}
        defaultCenter={center}
        defaultZoom={zoom}
      ></GoogleMapReact>
    </div>
  );
};

Map.defaultProps = {
  center: {
    lat: 42.3265,
    lng: -122.8756,
  },
  zoom: 6,
};

export default Map;
