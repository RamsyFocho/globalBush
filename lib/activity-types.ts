// types/sightseeing.ts
export type PaxInfo = {
    adults: number;
    children: number;
    child_ages: number[];
  };
  
  export type SearchFilters = {
    cities?: City;
    hotel_code?: string;
    geo_code?: string;
    paxes: PaxInfo;
    currency: string;
    from_date?: string;
    to_date?: string;
  };

    
  export type City = {
    city_code: string;
    name: string;
    country: string;
    countryCode: string;
  };
  
  export type ActivityRate = {
    rateCode: string;
    rateClass: string;
    rateName: string;
    rateKey: string;
    rateSessions: Array<{
      code: string;
      name: string;
    }>;
    minimumDuration: string;
    maximumDuration: string;
    operationDates: Array<{
      from: string;
      to: string;
      cancellationPolicies: Array<{
        dateFrom: string;
        amount: string;
        currency: string;
      }>;
    }>;
    totalFares: {
      amount: string;
      currency: string;
    };
    fareBreakdown: Array<{
      paxType: string;
      ageFrom: string;
      ageTo: string;
      amount: string;
      currency: string;
    }>;
  };
  
  export type ActivityOption = {
    code: string;
    name: string;
    duration: string;
    rates: ActivityRate[];
  };
  
  export type Activity = {
    code: string;
    type: string;
    name: string;
    options: ActivityOption[];
    content: {
      features: Array<{
        type: string;
        included: string[];
        excluded: string[];
      }>;
      guidingOption: {
        type: string;
        included: boolean;
      };
      media: {
        images: string[];
        documents: any[];
      };
      location: {
        startingPoints: Array<{
          type: string;
          meetingPoint: {
            type: string;
            address: string;
            city: string;
            countryCode: string;
            countryName: string;
            zip: string;
            geolocation: {
              latitude: number;
              longitude: number;
            };
            description: string;
          };
        }>;
        endPoints: Array<{
          type: string;
          description: string;
        }>;
      };
      routes: Array<{
        description: string;
        duration: string;
        points: Array<{
          order: number;
          type: string;
          pointOfInterest: any;
        }>;
      }>;
      description: string;
      summary: string;
      highlights: string[];
      importantInfo: string[];
    };
    country: {
      code: string;
      name: string;
      destinations: Array<{
        code: string;
        name: string;
      }>;
    };
  };
  
  export type SearchResponse = {
    sessionId: string;
    totalResults: number;
    activities: Activity[];
  };
  
  export type BookingDetails = {
    confirmation_id: string;
    status: string;
    lead_passenger: any;
    activities: Activity[];
    [key: string]: any;
  };