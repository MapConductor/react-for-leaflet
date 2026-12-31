import { LeafletMapViewStateParams, LeafletMapViewStateInterface } from '@mapconductor/js-for-leaflet';
export { LeafletConfig, LeafletDesign, LeafletMapDesignType, LeafletMapViewController, LeafletMapViewHolder, LeafletMapViewState, LeafletMapViewStateInterface, LeafletMapViewStateParams, LeafletProvider } from '@mapconductor/js-for-leaflet';
import * as react from 'react';
import { CSSProperties, ReactNode } from 'react';
import { MapViewBaseProps, GeoRectBounds, MarkerTilingOptions, PolylineTilingOptions, CircleTilingOptions } from '@mapconductor/js-sdk-core';
import { MapOptions } from 'leaflet';

declare function useLeafletMapViewState(params?: LeafletMapViewStateParams): LeafletMapViewStateInterface;

interface LeafletMapViewProps extends MapViewBaseProps<LeafletMapViewStateInterface> {
    maxZoom?: number;
    minZoom?: number;
    /** Restricts panning/zooming so the viewport cannot leave this rectangle. */
    restrictBounds?: GeoRectBounds;
    className?: string;
    containerStyle?: CSSProperties;
    options?: MapOptions;
    onError?: (error: Error) => void;
    children?: ReactNode;
    markerTilingOptions?: MarkerTilingOptions;
    /**
     * When to draw polylines as raster tiles ({@link PolylineTilingOptions.Default} if omitted).
     * Read when the map is created; a later value applies from the next time the polylines are
     * handed to the map.
     */
    polylineTilingOptions?: PolylineTilingOptions;
    /**
     * When to draw circles as raster tiles ({@link CircleTilingOptions.Default} if omitted).
     * Read when the map is created; a later value applies from the next time the circles are
     * handed to the map.
     */
    circleTilingOptions?: CircleTilingOptions;
}
declare function LeafletMapView({ state, mapStyle, onStyleDiagnostics, onMapLoaded, onMapClick, onMapLongClick, onCameraMoveStart, onCameraMove, onCameraMoveEnd, maxZoom, minZoom, restrictBounds, cameraRestriction, className, containerStyle, options, onError, children, markerTilingOptions, polylineTilingOptions, circleTilingOptions, }: LeafletMapViewProps): react.JSX.Element;

export { LeafletMapView, useLeafletMapViewState };
export type { LeafletMapViewProps };
