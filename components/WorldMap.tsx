"use client";
import React, { useMemo } from "react";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import worldGeoJson from "@/lib/world.geo.json";

// ISO2 → ISO3 converter (only common codes for shading)
const ISO2_TO_ISO3: Record<string, string> = {
  AF: "AFG", AL: "ALB", DZ: "DZA", AD: "AND", AO: "AGO", AG: "ATG", AR: "ARG", AM: "ARM",
  AU: "AUS", AT: "AUT", AZ: "AZE", BS: "BHS", BH: "BHR", BD: "BGD", BB: "BRB", BY: "BLR",
  BE: "BEL", BZ: "BLZ", BJ: "BEN", BT: "BTN", BO: "BOL", BA: "BIH", BW: "BWA", BR: "BRA",
  BN: "BRN", BG: "BGR", BF: "BFA", BI: "BDI", KH: "KHM", CM: "CMR", CA: "CAN", CV: "CPV",
  CF: "CAF", TD: "TCD", CL: "CHL", CN: "CHN", CO: "COL", KM: "COM", CD: "COD", CG: "COG",
  CR: "CRI", HR: "HRV", CU: "CUB", CY: "CYP", CZ: "CZE", DK: "DNK", DJ: "DJI", DM: "DMA",
  DO: "DOM", EC: "ECU", EG: "EGY", SV: "SLV", GQ: "GNQ", ER: "ERI", EE: "EST", SZ: "SWZ",
  ET: "ETH", FJ: "FJI", FI: "FIN", FR: "FRA", GA: "GAB", GM: "GMB", GE: "GEO", DE: "DEU",
  GH: "GHA", GR: "GRC", GD: "GRD", GT: "GTM", GN: "GIN", GW: "GNB", GY: "GUY", HT: "HTI",
  HN: "HND", HU: "HUN", IS: "ISL", IN: "IND", ID: "IDN", IR: "IRN", IQ: "IRQ", IE: "IRL",
  IL: "ISR", IT: "ITA", JM: "JAM", JP: "JPN", JO: "JOR", KZ: "KAZ", KE: "KEN", KI: "KIR",
  KP: "PRK", KR: "KOR", KW: "KWT", LA: "LAO", LB: "LBN", LS: "LSO", LR: "LBR", LY: "LBY",
  LT: "LTU", LU: "LUX", MG: "MDG", MW: "MWI", MY: "MYS", MV: "MDV", ML: "MLI", MT: "MLT",
  MR: "MRT", MU: "MUS", MX: "MEX", MD: "MDA", MN: "MNG", ME: "MNE", MA: "MAR", MZ: "MOZ",
  NA: "NAM", NP: "NPL", NL: "NLD", NZ: "NZL", NI: "NIC", NE: "NER", NG: "NGA", NO: "NOR",
  OM: "OMN", PK: "PAK", PA: "PAN", PY: "PRY", PE: "PER", PH: "PHL", PL: "POL", PT: "PRT",
  QA: "QAT", RO: "ROU", RU: "RUS", RW: "RWA", SA: "SAU", SN: "SEN", SL: "SLE", SG: "SGP",
  SK: "SVK", SI: "SVN", SO: "SOM", ZA: "ZAF", ES: "ESP", LK: "LKA", SD: "SDN", SR: "SUR",
  SE: "SWE", CH: "CHE", SY: "SYR", TW: "TWN", TJ: "TJK", TZ: "TZA", TH: "THA", TG: "TGO",
  TN: "TUN", TR: "TUR", TM: "TKM", UG: "UGA", UA: "UKR", AE: "ARE", GB: "GBR", US: "USA",
  UY: "URY", UZ: "UZB", VE: "VEN", VN: "VNM", YE: "YEM", ZM: "ZMB", ZW: "ZWE",
};

const DEFAULT_PALETTE: Record<string, string> = {
  red: "#dc2626",
  blue: "#2563eb",
  green: "#16a34a",
  yellow: "#ca8a04",
};

const WorldMap: React.FC<{ colors: Record<string, string> }> = ({ colors }) => {
  // Build a map with ISO3 codes (to match your GeoJSON)
  const colorMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const [color, countries] of Object.entries(colors || {})) {
      if (!countries) continue;
      countries
        .split(",")
        .map((c) => c.trim().toUpperCase())
        .filter(Boolean)
        .forEach((iso2) => {
          const iso3 = ISO2_TO_ISO3[iso2];
          if (iso3) map[iso3] = color.toLowerCase();
        });
    }
    return map;
  }, [colors]);

  return (
    <div className="w-full h-fit md:h-full bg-gray-900 rounded-xl">
      <ComposableMap projectionConfig={{ scale: 160 }}>
        <Geographies geography={worldGeoJson as any}>
          {({ geographies }) =>
            geographies.map((geo) => {
              const iso3 = geo.id?.toUpperCase();
              const colorKey = colorMap[iso3];
              const fill = colorKey
                ? DEFAULT_PALETTE[colorKey] || "#9ca3af"
                : "#1f2937";
              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill={fill}
                  stroke="#0b1220"
                  strokeWidth={0.4}
                  style={{
                    default: { outline: "none" },
                    hover: { fill: "#374151", outline: "none" },
                    pressed: { outline: "none" },
                  }}
                />
              );
            })
          }
        </Geographies>
      </ComposableMap>
    </div>
  );
};

export default WorldMap;
