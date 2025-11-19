// utils/getUserLocation.ts
/**
 * 
 * @returns {
 * "latitude": 3.848,
 * "longitude": 11.502,
 * "city": "Yaoundé",
 * "state": "Centre",
 * "country": "Cameroon",
 * "countryCode": "CM",
 * "displayName": "Yaoundé, Centre, Cameroon"
 * }
 */
export async function getUserLocation() {
  try {
    // 1️⃣ Get user's coordinates via browser geolocation
    const position = await new Promise<GeolocationPosition>((resolve, reject) =>
      navigator.geolocation.getCurrentPosition(resolve, reject, {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      })
    );

    const { latitude, longitude } = position.coords;

    // 2️⃣ Use OpenStreetMap (Nominatim) for reverse geocoding
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
    );

    if (!response.ok) throw new Error("Failed to fetch location details");

    const data = await response.json();

    // 3️⃣ Extract relevant info
    const locationInfo = {
      latitude,
      longitude,
      city:
        data.address.city ||
        data.address.town ||
        data.address.village ||
        data.address.hamlet ||
        null,
      state: data.address.state || null,
      country: data.address.country || null,
      countryCode: data.address.country_code?.toUpperCase() || null,
      displayName: data.display_name || null,
    };

    return locationInfo;
  } catch (error: any) {
    console.error("Error getting user location:", error);
    return { error: error.message || "Unable to retrieve location" };
  }
}
