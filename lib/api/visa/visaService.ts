import axios, { AxiosInstance } from "axios";

/**
 * Type definitions
 */
export interface VisaRule {
  name: string;
  duration?: string;
  color?: string;
  link?: string;
}

export interface CountryInfo {
  code: string;
  name: string;
  continent?: string;
  capital?: string;
  currency_code?: string;
  currency?: string;
  exchange?: string;
  passport_validity?: string;
  phone_code?: string;
  timezone?: string;
  population?: number;
  area_km2?: number;
  embassy_url?: string;
}

export interface VisaCheckResponse {
  data: {
    passport: CountryInfo;
    destination: CountryInfo;
    mandatory_registration?: {
      name: string;
      color: string;
      link?: string;
    };
    visa_rules: {
      primary_rule: VisaRule;
      secondary_rule?: VisaRule;
    };
  };
  meta: {
    version: string;
    language: string;
    generated_at: string;
  };
}

export interface VisaMapResponse {
  data: {
    passport: string;
    colors: {
      red?: string;
      green?: string;
      blue?: string;
      yellow?: string;
      [key: string]: string | undefined;
    };
  };
  meta: {
    version: string;
    language: string;
    generated_at: string;
  };
}

export interface PassportRankResponse {
  data: {
    rank: number;
    score: number;
    passport: {
      code: string;
      name: string;
    };
    categories: Record<string, number>;
  }[];
  meta: {
    version: string;
    language: string;
    weights: Record<string, number>;
    generated_at: string;
  };
}

/* -------------------------------------------------------------------------- */
/*                               VISA SERVICE CLASS                           */
/* -------------------------------------------------------------------------- */

export class VisaService {
  private readonly baseUrl: string;
  private readonly apiKey: string;
  private readonly apiHost: string;
  private readonly api: AxiosInstance;

  constructor() {
    this.baseUrl =
      process.env.VISA_BASE_URL ||
      "https://visa-requirement.p.rapidapi.com/v2";
    this.apiKey = process.env.VISA_RAPIDAPI_SECRET || "dec97a0a9dmshdf8958946b9c412p171049jsn6f08e986835b";
    this.apiHost = "visa-requirement.p.rapidapi.com";

    // console.log("✅ VisaService initialized with base URL:", this.baseUrl);

    // Configure axios instance
    // console.log("API KEY ===>>",this.apiKey);
    this.api = axios.create({
      baseURL: this.baseUrl,
      headers: {
        "Content-Type": "application/json",
        "x-rapidapi-host": this.apiHost,
        "x-rapidapi-key": this.apiKey,
      },
    });
  }

  /**
   * Check visa requirements between two countries
   */
  public async checkVisaRequirement(
    passport: string,
    destination: string
  ): Promise<VisaCheckResponse> {
    try {
      const response = await this.api.post<VisaCheckResponse>("/visa/check", {
        passport,
        destination,
      });
      console.log("✅ Visa requirement response:", response.data);
      return response.data;
    } catch (error: any) {
      console.error("❌ Error checking visa requirement:", error.message);
      throw new Error(
        error.response?.data || "Failed to fetch visa requirement"
      );
    }
  }

  /**
   * Get a visa color map for a given passport
   */
  public async getVisaMap(passport: string): Promise<VisaMapResponse> {
    try {
      const response = await this.api.post<VisaMapResponse>("/visa/map", {
        passport,
      });
      console.log("✅ Visa map response:", response.data);
      return response.data;
    } catch (error: any) {
      console.error("❌ Error fetching visa map:", error.message);
      throw new Error(error.response?.data || "Failed to fetch visa map");
    }
  }

  /**
   * Get custom passport rankings based on category weights
   */
  public async getCustomPassportRank(
    weights?: Record<string, number>
  ): Promise<PassportRankResponse> {
    const defaultWeights = {
      "Visa-free": 2,
      "Visa on arrival": 1,
      "Visa required": 0,
      eVisa: 1,
      eTA: 1,
      "Tourist card": 0,
      "Freedom of movement": 3,
      "Not admitted": -1,
    };

    try {
      const response = await this.api.post<PassportRankResponse>(
        "/passport/rank/custom",
        { weights: weights || defaultWeights }
      );
      console.log("✅ Passport rank response:", response.data);
      return response.data;
    } catch (error: any) {
      console.error("❌ Error fetching passport rank:", error.message);
      throw new Error(
        error.response?.data || "Failed to fetch passport ranking"
      );
    }
  }
}

/* -------------------------------------------------------------------------- */
/*                             EXPORTED INSTANCE                              */
/* -------------------------------------------------------------------------- */

export const visaService = new VisaService();
