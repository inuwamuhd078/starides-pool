import * as turf from '@turf/turf';

/**
 * Calculates fare based on distance (₦200 base + ₦100/km)
 * @param {number} distanceKm 
 * @returns {number}
 */
export const calculateFare = (distanceKm) => {
    return 200 + (distanceKm * 100);
};

/**
 * Finds a pool match for a new ride request
 * @param {Object} newRequest - { pickup: [lng, lat], dropoff: [lng, lat] }
 * @param {Array} activeRequests - Array of waiting pool requests
 * @param {number} thresholdKm - Matching distance threshold (default 1km)
 * @returns {Object|null} - Matched request or null
 */
export const findPoolMatch = (newRequest, activeRequests, thresholdKm = 1.0) => {
    if (!newRequest || !activeRequests || activeRequests.length === 0) return null;

    const newPickup = turf.point(newRequest.pickup);
    const newDropoff = turf.point(newRequest.dropoff);

    for (const request of activeRequests) {
        const reqPickup = turf.point(request.pickup);
        const reqDropoff = turf.point(request.dropoff);

        const pickupDist = turf.distance(newPickup, reqPickup, { units: 'kilometers' });
        const dropoffDist = turf.distance(newDropoff, reqDropoff, { units: 'kilometers' });

        if (pickupDist <= thresholdKm && dropoffDist <= thresholdKm) {
            return request;
        }
    }

    return null;
};
