import { WithContext, Activity, Organization, Place, AggregateRating } from 'schema-dts';

type Schema = WithContext<Activity | Organization | Place>;

interface ActivityStructuredDataProps {
  name: string;
  description: string;
  image: string | string[];
  url: string;
  startDate?: string;
  endDate?: string;
  location?: {
    name: string;
    address: string;
    latitude?: number;
    longitude?: number;
  };
  offers?: {
    price: string;
    priceCurrency: string;
    availability?: string;
    url: string;
  };
  organizer?: {
    name: string;
    url: string;
  };
  rating?: {
    ratingValue: string;
    reviewCount: string;
    bestRating?: string;
    worstRating?: string;
  };
  duration?: string;
  activityType?: string[];
}

export function generateActivityStructuredData({
  name,
  description,
  image,
  url,
  startDate,
  endDate,
  location,
  offers,
  organizer,
  rating,
  duration,
  activityType = [],
}: ActivityStructuredDataProps): Schema {
  const images = Array.isArray(image) ? image : [image];
  const activityLocation = location && ({
    '@type': 'Place',
    name: location.name,
    address: location.address,
    ...(location.latitude && location.longitude && {
      geo: {
        '@type': 'GeoCoordinates',
        latitude: location.latitude,
        longitude: location.longitude,
      },
    }),
  });

  const offer = offers && {
    '@type': 'Offer',
    price: offers.price,
    priceCurrency: offers.priceCurrency,
    availability: offers.availability || 'https://schema.org/InStock',
    url: offers.url,
    category: 'Activity',
  };

  const organizerData = organizer && {
    '@type': 'Organization',
    name: organizer.name,
    url: organizer.url,
  };

  const aggregateRating = rating && {
    '@type': 'AggregateRating',
    ratingValue: rating.ratingValue,
    reviewCount: rating.reviewCount,
    bestRating: rating.bestRating || '5',
    worstRating: rating.worstRating || '1',
  } as AggregateRating;

  return {
    '@context': 'https://schema.org',
    '@type': 'Activity',
    name,
    description,
    image: images,
    url,
    ...(startDate && { startDate }),
    ...(endDate && { endDate }),
    ...(activityLocation && { location: activityLocation }),
    ...(offer && { offers: offer }),
    ...(organizerData && { organizer: organizerData }),
    ...(aggregateRating && { aggregateRating }),
    ...(duration && { duration }),
    ...(activityType.length > 0 && { activityType }),
  };
}

interface CityStructuredDataProps {
  name: string;
  description: string;
  image: string | string[];
  url: string;
  country: {
    name: string;
    url: string;
  };
  latitude?: number;
  longitude?: number;
  touristAttractions?: Array<{
    name: string;
    description: string;
    type: string;
  }>;
}

export function generateCityStructuredData({
  name,
  description,
  image,
  url,
  country,
  latitude,
  longitude,
  touristAttractions = [],
}: CityStructuredDataProps): Schema {
  const images = Array.isArray(image) ? image : [image];
  
  const geo = latitude && longitude ? {
    '@type': 'GeoCoordinates',
    latitude,
    longitude,
  } : undefined;

  const attractions = touristAttractions.map(attraction => ({
    '@type': 'TouristAttraction',
    name: attraction.name,
    description: attraction.description,
    additionalType: attraction.type,
  }));

  return {
    '@context': 'https://schema.org',
    '@type': 'City',
    name,
    description,
    image: images,
    url,
    address: {
      '@type': 'PostalAddress',
      addressLocality: name,
      addressCountry: country.name,
    },
    ...(geo && { geo }),
    containedInPlace: {
      '@type': 'Country',
      name: country.name,
      url: country.url,
    },
    ...(attractions.length > 0 && {
      touristAttractions: attractions,
    }),
  };
}
