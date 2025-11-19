/**
 * visaCountries.ts
 *
 * Exports a list of all countries with their ISO codes,
 * emoji flags, and continent/region classification.
 *
 * Each country object has:
 *  - name: string          → Full name of the country
 *  - code: string          → ISO 3166-1 alpha-2 country code
 *  - flag: string          → Unicode flag emoji
 *  - continent: string     → Continent or region (Africa, Europe, Asia, etc.)
 */

export interface VisaCountry {
  name: string;
  code: string;
  flag: string;
  continent:
    | "Africa"
    | "Asia"
    | "Europe"
    | "North America"
    | "South America"
    | "Oceania"
    | "Middle East";
}

/**
 * Converts a country code (e.g. "CM") to its emoji flag (🇨🇲)
 */
const getFlagEmoji = (countryCode: string): string => {
  return countryCode
    .toUpperCase()
    .replace(/./g, (char) =>
      String.fromCodePoint(127397 + char.charCodeAt(0))
    );
};

/**
 * Exported array of countries with their emoji flag and continent.
 */
export const Countries: VisaCountry[] = [
  // Africa
  { name: "Angola", code: "AO", flag: getFlagEmoji("AO"), continent: "Africa" },
  { name: "Burkina Faso", code: "BF", flag: getFlagEmoji("BF"), continent: "Africa" },
  { name: "Burundi", code: "BI", flag: getFlagEmoji("BI"), continent: "Africa" },
  { name: "Benin", code: "BJ", flag: getFlagEmoji("BJ"), continent: "Africa" },
  { name: "Botswana", code: "BW", flag: getFlagEmoji("BW"), continent: "Africa" },
  { name: "Democratic Republic of the Congo", code: "CD", flag: getFlagEmoji("CD"), continent: "Africa" },
  { name: "Central African Republic", code: "CF", flag: getFlagEmoji("CF"), continent: "Africa" },
  { name: "Republic of the Congo", code: "CG", flag: getFlagEmoji("CG"), continent: "Africa" },
  { name: "Cameroon", code: "CM", flag: getFlagEmoji("CM"), continent: "Africa" },
  { name: "Ivory Coast", code: "CI", flag: getFlagEmoji("CI"), continent: "Africa" },
  { name: "Djibouti", code: "DJ", flag: getFlagEmoji("DJ"), continent: "Africa" },
  { name: "Algeria", code: "DZ", flag: getFlagEmoji("DZ"), continent: "Africa" },
  { name: "Egypt", code: "EG", flag: getFlagEmoji("EG"), continent: "Africa" },
  { name: "Eritrea", code: "ER", flag: getFlagEmoji("ER"), continent: "Africa" },
  { name: "Ethiopia", code: "ET", flag: getFlagEmoji("ET"), continent: "Africa" },
  { name: "Gabon", code: "GA", flag: getFlagEmoji("GA"), continent: "Africa" },
  { name: "Ghana", code: "GH", flag: getFlagEmoji("GH"), continent: "Africa" },
  { name: "Gambia", code: "GM", flag: getFlagEmoji("GM"), continent: "Africa" },
  { name: "Guinea", code: "GN", flag: getFlagEmoji("GN"), continent: "Africa" },
  { name: "Equatorial Guinea", code: "GQ", flag: getFlagEmoji("GQ"), continent: "Africa" },
  { name: "Guinea-Bissau", code: "GW", flag: getFlagEmoji("GW"), continent: "Africa" },
  { name: "Kenya", code: "KE", flag: getFlagEmoji("KE"), continent: "Africa" },
  { name: "Comoros", code: "KM", flag: getFlagEmoji("KM"), continent: "Africa" },
  { name: "Liberia", code: "LR", flag: getFlagEmoji("LR"), continent: "Africa" },
  { name: "Lesotho", code: "LS", flag: getFlagEmoji("LS"), continent: "Africa" },
  { name: "Libya", code: "LY", flag: getFlagEmoji("LY"), continent: "Africa" },
  { name: "Morocco", code: "MA", flag: getFlagEmoji("MA"), continent: "Africa" },
  { name: "Madagascar", code: "MG", flag: getFlagEmoji("MG"), continent: "Africa" },
  { name: "Mali", code: "ML", flag: getFlagEmoji("ML"), continent: "Africa" },
  { name: "Mauritania", code: "MR", flag: getFlagEmoji("MR"), continent: "Africa" },
  { name: "Mauritius", code: "MU", flag: getFlagEmoji("MU"), continent: "Africa" },
  { name: "Malawi", code: "MW", flag: getFlagEmoji("MW"), continent: "Africa" },
  { name: "Mozambique", code: "MZ", flag: getFlagEmoji("MZ"), continent: "Africa" },
  { name: "Namibia", code: "NA", flag: getFlagEmoji("NA"), continent: "Africa" },
  { name: "Niger", code: "NE", flag: getFlagEmoji("NE"), continent: "Africa" },
  { name: "Nigeria", code: "NG", flag: getFlagEmoji("NG"), continent: "Africa" },
  { name: "Rwanda", code: "RW", flag: getFlagEmoji("RW"), continent: "Africa" },
  { name: "Sudan", code: "SD", flag: getFlagEmoji("SD"), continent: "Africa" },
  { name: "Sierra Leone", code: "SL", flag: getFlagEmoji("SL"), continent: "Africa" },
  { name: "Senegal", code: "SN", flag: getFlagEmoji("SN"), continent: "Africa" },
  { name: "Somalia", code: "SO", flag: getFlagEmoji("SO"), continent: "Africa" },
  { name: "South Sudan", code: "SS", flag: getFlagEmoji("SS"), continent: "Africa" },
  { name: "São Tomé and Príncipe", code: "ST", flag: getFlagEmoji("ST"), continent: "Africa" },
  { name: "Eswatini", code: "SZ", flag: getFlagEmoji("SZ"), continent: "Africa" },
  { name: "Chad", code: "TD", flag: getFlagEmoji("TD"), continent: "Africa" },
  { name: "Togo", code: "TG", flag: getFlagEmoji("TG"), continent: "Africa" },
  { name: "Tunisia", code: "TN", flag: getFlagEmoji("TN"), continent: "Africa" },
  { name: "Tanzania", code: "TZ", flag: getFlagEmoji("TZ"), continent: "Africa" },
  { name: "Uganda", code: "UG", flag: getFlagEmoji("UG"), continent: "Africa" },
  { name: "South Africa", code: "ZA", flag: getFlagEmoji("ZA"), continent: "Africa" },
  { name: "Zambia", code: "ZM", flag: getFlagEmoji("ZM"), continent: "Africa" },
  { name: "Zimbabwe", code: "ZW", flag: getFlagEmoji("ZW"), continent: "Africa" },

  // Europe
  { name: "Andorra", code: "AD", flag: getFlagEmoji("AD"), continent: "Europe" },
  { name: "Albania", code: "AL", flag: getFlagEmoji("AL"), continent: "Europe" },
  { name: "Austria", code: "AT", flag: getFlagEmoji("AT"), continent: "Europe" },
  { name: "Belgium", code: "BE", flag: getFlagEmoji("BE"), continent: "Europe" },
  { name: "Bulgaria", code: "BG", flag: getFlagEmoji("BG"), continent: "Europe" },
  { name: "Switzerland", code: "CH", flag: getFlagEmoji("CH"), continent: "Europe" },
  { name: "Cyprus", code: "CY", flag: getFlagEmoji("CY"), continent: "Europe" },
  { name: "Czech Republic", code: "CZ", flag: getFlagEmoji("CZ"), continent: "Europe" },
  { name: "Germany", code: "DE", flag: getFlagEmoji("DE"), continent: "Europe" },
  { name: "Denmark", code: "DK", flag: getFlagEmoji("DK"), continent: "Europe" },
  { name: "Estonia", code: "EE", flag: getFlagEmoji("EE"), continent: "Europe" },
  { name: "Spain", code: "ES", flag: getFlagEmoji("ES"), continent: "Europe" },
  { name: "Finland", code: "FI", flag: getFlagEmoji("FI"), continent: "Europe" },
  { name: "France", code: "FR", flag: getFlagEmoji("FR"), continent: "Europe" },
  { name: "United Kingdom", code: "GB", flag: getFlagEmoji("GB"), continent: "Europe" },
  { name: "Greece", code: "GR", flag: getFlagEmoji("GR"), continent: "Europe" },
  { name: "Croatia", code: "HR", flag: getFlagEmoji("HR"), continent: "Europe" },
  { name: "Hungary", code: "HU", flag: getFlagEmoji("HU"), continent: "Europe" },
  { name: "Ireland", code: "IE", flag: getFlagEmoji("IE"), continent: "Europe" },
  { name: "Iceland", code: "IS", flag: getFlagEmoji("IS"), continent: "Europe" },
  { name: "Italy", code: "IT", flag: getFlagEmoji("IT"), continent: "Europe" },
  { name: "Lithuania", code: "LT", flag: getFlagEmoji("LT"), continent: "Europe" },
  { name: "Luxembourg", code: "LU", flag: getFlagEmoji("LU"), continent: "Europe" },
  { name: "Latvia", code: "LV", flag: getFlagEmoji("LV"), continent: "Europe" },
  { name: "Monaco", code: "MC", flag: getFlagEmoji("MC"), continent: "Europe" },
  { name: "Moldova", code: "MD", flag: getFlagEmoji("MD"), continent: "Europe" },
  { name: "Montenegro", code: "ME", flag: getFlagEmoji("ME"), continent: "Europe" },
  { name: "North Macedonia", code: "MK", flag: getFlagEmoji("MK"), continent: "Europe" },
  { name: "Malta", code: "MT", flag: getFlagEmoji("MT"), continent: "Europe" },
  { name: "Netherlands", code: "NL", flag: getFlagEmoji("NL"), continent: "Europe" },
  { name: "Norway", code: "NO", flag: getFlagEmoji("NO"), continent: "Europe" },
  { name: "Poland", code: "PL", flag: getFlagEmoji("PL"), continent: "Europe" },
  { name: "Portugal", code: "PT", flag: getFlagEmoji("PT"), continent: "Europe" },
  { name: "Romania", code: "RO", flag: getFlagEmoji("RO"), continent: "Europe" },
  { name: "Serbia", code: "RS", flag: getFlagEmoji("RS"), continent: "Europe" },
  { name: "Sweden", code: "SE", flag: getFlagEmoji("SE"), continent: "Europe" },
  { name: "Slovenia", code: "SI", flag: getFlagEmoji("SI"), continent: "Europe" },
  { name: "Slovakia", code: "SK", flag: getFlagEmoji("SK"), continent: "Europe" },
  { name: "Ukraine", code: "UA", flag: getFlagEmoji("UA"), continent: "Europe" },
  { name: "Kosovo", code: "XK", flag: getFlagEmoji("XK"), continent: "Europe" },
  { name: "Vatican City", code: "VA", flag: getFlagEmoji("VA"), continent: "Europe" },

  // Asia & Middle East
  { name: "United Arab Emirates", code: "AE", flag: getFlagEmoji("AE"), continent: "Middle East" },
  { name: "Armenia", code: "AM", flag: getFlagEmoji("AM"), continent: "Asia" },
  { name: "Azerbaijan", code: "AZ", flag: getFlagEmoji("AZ"), continent: "Asia" },
  { name: "Bangladesh", code: "BD", flag: getFlagEmoji("BD"), continent: "Asia" },
  { name: "Bahrain", code: "BH", flag: getFlagEmoji("BH"), continent: "Middle East" },
  { name: "Brunei", code: "BN", flag: getFlagEmoji("BN"), continent: "Asia" },
  { name: "Bhutan", code: "BT", flag: getFlagEmoji("BT"), continent: "Asia" },
  { name: "China", code: "CN", flag: getFlagEmoji("CN"), continent: "Asia" },
  { name: "Georgia", code: "GE", flag: getFlagEmoji("GE"), continent: "Asia" },
  { name: "Hong Kong", code: "HK", flag: getFlagEmoji("HK"), continent: "Asia" },
  { name: "Indonesia", code: "ID", flag: getFlagEmoji("ID"), continent: "Asia" },
  { name: "Israel", code: "IL", flag: getFlagEmoji("IL"), continent: "Middle East" },
  { name: "India", code: "IN", flag: getFlagEmoji("IN"), continent: "Asia" },
  { name: "Iraq", code: "IQ", flag: getFlagEmoji("IQ"), continent: "Middle East" },
  { name: "Iran", code: "IR", flag: getFlagEmoji("IR"), continent: "Middle East" },
  { name: "Japan", code: "JP", flag: getFlagEmoji("JP"), continent: "Asia" },
  { name: "Jordan", code: "JO", flag: getFlagEmoji("JO"), continent: "Middle East" },
  { name: "Cambodia", code: "KH", flag: getFlagEmoji("KH"), continent: "Asia" },
  { name: "South Korea", code: "KR", flag: getFlagEmoji("KR"), continent: "Asia" },
  { name: "Kuwait", code: "KW", flag: getFlagEmoji("KW"), continent: "Middle East" },
  { name: "Kazakhstan", code: "KZ", flag: getFlagEmoji("KZ"), continent: "Asia" },
  { name: "Laos", code: "LA", flag: getFlagEmoji("LA"), continent: "Asia" },
  { name: "Lebanon", code: "LB", flag: getFlagEmoji("LB"), continent: "Middle East" },
  { name: "Sri Lanka", code: "LK", flag: getFlagEmoji("LK"), continent: "Asia" },
  { name: "Myanmar", code: "MM", flag: getFlagEmoji("MM"), continent: "Asia" },
  { name: "Mongolia", code: "MN", flag: getFlagEmoji("MN"), continent: "Asia" },
  { name: "Maldives", code: "MV", flag: getFlagEmoji("MV"), continent: "Asia" },
  { name: "Malaysia", code: "MY", flag: getFlagEmoji("MY"), continent: "Asia" },
  { name: "Nepal", code: "NP", flag: getFlagEmoji("NP"), continent: "Asia" },
  { name: "Oman", code: "OM", flag: getFlagEmoji("OM"), continent: "Middle East" },
  { name: "Philippines", code: "PH", flag: getFlagEmoji("PH"), continent: "Asia" },
  { name: "Pakistan", code: "PK", flag: getFlagEmoji("PK"), continent: "Asia" },
  { name: "Qatar", code: "QA", flag: getFlagEmoji("QA"), continent: "Middle East" },
  { name: "Russia", code: "RU", flag: getFlagEmoji("RU"), continent: "Europe" },
  { name: "Saudi Arabia", code: "SA", flag: getFlagEmoji("SA"), continent: "Middle East" },
  { name: "Singapore", code: "SG", flag: getFlagEmoji("SG"), continent: "Asia" },
  { name: "Syria", code: "SY", flag: getFlagEmoji("SY"), continent: "Middle East" },
  { name: "Thailand", code: "TH", flag: getFlagEmoji("TH"), continent: "Asia" },
  { name: "Tajikistan", code: "TJ", flag: getFlagEmoji("TJ"), continent: "Asia" },
  { name: "Timor-Leste", code: "TL", flag: getFlagEmoji("TL"), continent: "Asia" },
  { name: "Turkmenistan", code: "TM", flag: getFlagEmoji("TM"), continent: "Asia" },
  { name: "Turkey", code: "TR", flag: getFlagEmoji("TR"), continent: "Asia" },
  { name: "Taiwan", code: "TW", flag: getFlagEmoji("TW"), continent: "Asia" },
  { name: "Uzbekistan", code: "UZ", flag: getFlagEmoji("UZ"), continent: "Asia" },
  { name: "Yemen", code: "YE", flag: getFlagEmoji("YE"), continent: "Middle East" },

  // North America
  { name: "Antigua and Barbuda", code: "AG", flag: getFlagEmoji("AG"), continent: "North America" },
  { name: "Anguilla", code: "AI", flag: getFlagEmoji("AI"), continent: "North America" },
  { name: "Aruba", code: "AW", flag: getFlagEmoji("AW"), continent: "North America" },
  { name: "Bahamas", code: "BS", flag: getFlagEmoji("BS"), continent: "North America" },
  { name: "Barbados", code: "BB", flag: getFlagEmoji("BB"), continent: "North America" },
  { name: "Bermuda", code: "BM", flag: getFlagEmoji("BM"), continent: "North America" },
  { name: "Belize", code: "BZ", flag: getFlagEmoji("BZ"), continent: "North America" },
  { name: "Canada", code: "CA", flag: getFlagEmoji("CA"), continent: "North America" },
  { name: "Costa Rica", code: "CR", flag: getFlagEmoji("CR"), continent: "North America" },
  { name: "Cuba", code: "CU", flag: getFlagEmoji("CU"), continent: "North America" },
  { name: "Dominica", code: "DM", flag: getFlagEmoji("DM"), continent: "North America" },
  { name: "Dominican Republic", code: "DO", flag: getFlagEmoji("DO"), continent: "North America" },
  { name: "Grenada", code: "GD", flag: getFlagEmoji("GD"), continent: "North America" },
  { name: "Guatemala", code: "GT", flag: getFlagEmoji("GT"), continent: "North America" },
  { name: "Honduras", code: "HN", flag: getFlagEmoji("HN"), continent: "North America" },
  { name: "Haiti", code: "HT", flag: getFlagEmoji("HT"), continent: "North America" },
  { name: "Jamaica", code: "JM", flag: getFlagEmoji("JM"), continent: "North America" },
  { name: "Saint Kitts and Nevis", code: "KN", flag: getFlagEmoji("KN"), continent: "North America" },
  { name: "Saint Lucia", code: "LC", flag: getFlagEmoji("LC"), continent: "North America" },
  { name: "Mexico", code: "MX", flag: getFlagEmoji("MX"), continent: "North America" },
  { name: "Nicaragua", code: "NI", flag: getFlagEmoji("NI"), continent: "North America" },
  { name: "Panama", code: "PA", flag: getFlagEmoji("PA"), continent: "North America" },
  { name: "Trinidad and Tobago", code: "TT", flag: getFlagEmoji("TT"), continent: "North America" },
  { name: "United States", code: "US", flag: getFlagEmoji("US"), continent: "North America" },
  { name: "Saint Vincent and the Grenadines", code: "VC", flag: getFlagEmoji("VC"), continent: "North America" },

  // South America
  { name: "Argentina", code: "AR", flag: getFlagEmoji("AR"), continent: "South America" },
  { name: "Bolivia", code: "BO", flag: getFlagEmoji("BO"), continent: "South America" },
  { name: "Brazil", code: "BR", flag: getFlagEmoji("BR"), continent: "South America" },
  { name: "Chile", code: "CL", flag: getFlagEmoji("CL"), continent: "South America" },
  { name: "Colombia", code: "CO", flag: getFlagEmoji("CO"), continent: "South America" },
  { name: "Ecuador", code: "EC", flag: getFlagEmoji("EC"), continent: "South America" },
  { name: "Guyana", code: "GY", flag: getFlagEmoji("GY"), continent: "South America" },
  { name: "Peru", code: "PE", flag: getFlagEmoji("PE"), continent: "South America" },
  { name: "Paraguay", code: "PY", flag: getFlagEmoji("PY"), continent: "South America" },
  { name: "Suriname", code: "SR", flag: getFlagEmoji("SR"), continent: "South America" },
  { name: "Uruguay", code: "UY", flag: getFlagEmoji("UY"), continent: "South America" },
  { name: "Venezuela", code: "VE", flag: getFlagEmoji("VE"), continent: "South America" },

  // Oceania
  { name: "Australia", code: "AU", flag: getFlagEmoji("AU"), continent: "Oceania" },
  { name: "Fiji", code: "FJ", flag: getFlagEmoji("FJ"), continent: "Oceania" },
  { name: "Kiribati", code: "KI", flag: getFlagEmoji("KI"), continent: "Oceania" },
  { name: "Marshall Islands", code: "MH", flag: getFlagEmoji("MH"), continent: "Oceania" },
  { name: "Nauru", code: "NR", flag: getFlagEmoji("NR"), continent: "Oceania" },
  { name: "New Zealand", code: "NZ", flag: getFlagEmoji("NZ"), continent: "Oceania" },
  { name: "Papua New Guinea", code: "PG", flag: getFlagEmoji("PG"), continent: "Oceania" },
  { name: "Solomon Islands", code: "SB", flag: getFlagEmoji("SB"), continent: "Oceania" },
  { name: "Tonga", code: "TO", flag: getFlagEmoji("TO"), continent: "Oceania" },
  { name: "Tuvalu", code: "TV", flag: getFlagEmoji("TV"), continent: "Oceania" },
  { name: "Vanuatu", code: "VU", flag: getFlagEmoji("VU"), continent: "Oceania" },
  { name: "Samoa", code: "WS", flag: getFlagEmoji("WS"), continent: "Oceania" },
  { name: "Seychelles", code: "SC", flag: getFlagEmoji("SC"), continent: "Africa" },
];