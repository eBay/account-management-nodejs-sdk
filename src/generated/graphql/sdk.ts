// Copyright 2026 eBay Inc.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
import { GraphQLClient, type RequestOptions } from 'graphql-request';
import { gql } from 'graphql-tag';
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** The base request type for the **addToWatchList** mutation. This type specifies the items to be added to a user's Watchlist. */
export type AddToWatchListInput = {
  /**
   * An array of items to be added to the user's Watchlist.
   *
   * **Note**: This array must contain at least one item.
   */
  itemsToAdd: Array<WatchListEntryToAdd>;
};

/** This enumerated type provides values for the status representing the buyer's bidding status for the given auction listing. */
export type BidStatus =
  /** This value indicates that the buyer has been outbid by another bid in this auction listing. */
  | 'OUTBID'
  /** This value indicates that the buyer has the leading/winning bid in this auction listing. */
  | 'WINNING';

/** Filters to refine and display a user's bidding activity history. */
export type BiddingActivityFilter = {
  /**
   * When used in conjunction with `activeBefore`, the **userBiddingActivity** query returns a list of items for which the user has placed bid that have end dates **on or after** this timestamp.
   *
   * **Note**: If `activeAfter` is not defined, it defaults to the 90 days before the current date.
   *
   * If both `activeAfter` and `activeBefore` are omitted, by default the query will return a list of items for which the user has placed a bid within the prior 90-day period that ends when the query is issued.
   *
   * This window can be adjusted to last 10 days to fetch items ending within the next 10 days. This will include all active items with some completed items.
   */
  activeAfter?: string | null | undefined;
  /**
   * When used in conjunction with `activeAfter`, the **userBiddingActivity** query returns a list of items for which the user has placed bid that have end dates **on or before** this timestamp.
   *
   * **Note**: If `activeBefore` is not defined, it defaults to the current date.
   *
   * If both `activeAfter` and `activeBefore` are omitted, by default the query will return a list of items for which the user has placed a bid within the prior 90-day period that ends when the query is issued.
   *
   * This window can be adjusted to last 10 days to fetch items ending within the next 10 days. This will include all active items with some completed items.
   */
  activeBefore?: string | null | undefined;
  /**
   * Specifies the maximum number of items displayed on a page when retrieving bidding activity history.
   * - Maximum page size: 20 items per request
   * - Minimum page size: 1 item per request
   *
   * By default, when this parameter is omitted, the `userBiddingActivity` query returns the first 20 results.
   */
  paginationInput?: PageInfoInput | null | undefined;
};

/** This enumerated type contains a list of ISO 3166 standard two-letter codes that represent countries around the world. */
export type CountryAlpha2Code =
  /** Andorra. */
  | 'AD'
  /** United Arab Emirates. */
  | 'AE'
  /** Afghanistan. */
  | 'AF'
  /** Antigua and Barbuda. */
  | 'AG'
  /** Anguilla. */
  | 'AI'
  /** Albania. */
  | 'AL'
  /** Armenia. */
  | 'AM'
  /** Angola. */
  | 'AO'
  /** Antarctica. */
  | 'AQ'
  /** Argentina. */
  | 'AR'
  /** American Samoa. */
  | 'AS'
  /** Austria. */
  | 'AT'
  /** Australia. */
  | 'AU'
  /** Aruba. */
  | 'AW'
  /** Aland Islands. */
  | 'AX'
  /** Azerbaijan. */
  | 'AZ'
  /** Bosnia and Herzegovina. */
  | 'BA'
  /** Barbados. */
  | 'BB'
  /** Bangladesh. */
  | 'BD'
  /** Belgium. */
  | 'BE'
  /** Burkina Faso. */
  | 'BF'
  /** Bulgaria. */
  | 'BG'
  /** Bahrain. */
  | 'BH'
  /** Burundi. */
  | 'BI'
  /** Benin. */
  | 'BJ'
  /** Burundi. */
  | 'BL'
  /** Bermuda. */
  | 'BM'
  /** Brunei Darussalam. */
  | 'BN'
  /** Bolivia. */
  | 'BO'
  /** Bonaire, Sint Eustatius and Saba. */
  | 'BQ'
  /** Brazil. */
  | 'BR'
  /** Bahamas. */
  | 'BS'
  /** Bhutan. */
  | 'BT'
  /** Bouvet Island. */
  | 'BV'
  /** Botswana. */
  | 'BW'
  /** Belarus. */
  | 'BY'
  /** Belize. */
  | 'BZ'
  /** Canada. */
  | 'CA'
  /** Cocos (Keeling) Islands. */
  | 'CC'
  /** Congo, The Democratic Republic of the. */
  | 'CD'
  /** Central African Republic. */
  | 'CF'
  /** Congo. */
  | 'CG'
  /** Switzerland. */
  | 'CH'
  /** Cote d'Ivoire. */
  | 'CI'
  /** Cook Islands. */
  | 'CK'
  /** Chile. */
  | 'CL'
  /** Cameroon. */
  | 'CM'
  /** China. */
  | 'CN'
  /** Colombia. */
  | 'CO'
  /** Costa Rica. */
  | 'CR'
  /** Cape Verde. */
  | 'CV'
  /** Curaçao. */
  | 'CW'
  /** Christmas Island. */
  | 'CX'
  /** Cyprus. */
  | 'CY'
  /** Czech Republic. */
  | 'CZ'
  /** Germany. */
  | 'DE'
  /** Djibouti. */
  | 'DJ'
  /** Denmark. */
  | 'DK'
  /** Dominica. */
  | 'DM'
  /** Dominican Republic. */
  | 'DO'
  /** Algeria. */
  | 'DZ'
  /** Ecuador. */
  | 'EC'
  /** Estonia. */
  | 'EE'
  /** Egypt. */
  | 'EG'
  /** Western Sahara. */
  | 'EH'
  /** Eritrea. */
  | 'ER'
  /** Spain. */
  | 'ES'
  /** Ethiopia. */
  | 'ET'
  /** Finland. */
  | 'FI'
  /** Fiji. */
  | 'FJ'
  /** Falkland Islands (Malvinas). */
  | 'FK'
  /** Federated States of Micronesia. */
  | 'FM'
  /** Faroe Islands. */
  | 'FO'
  /** France. */
  | 'FR'
  /** Gabon. */
  | 'GA'
  /** United Kingdom. */
  | 'GB'
  /** Grenada. */
  | 'GD'
  /** Georgia. */
  | 'GE'
  /** French Guiana. */
  | 'GF'
  /** Guernsey. */
  | 'GG'
  /** Ghana. */
  | 'GH'
  /** Gibraltar. */
  | 'GI'
  /** Greenland. */
  | 'GL'
  /** Gambia. */
  | 'GM'
  /** Guinea. */
  | 'GN'
  /** Guadeloupe. */
  | 'GP'
  /** Equatorial Guinea. */
  | 'GQ'
  /** Greece. */
  | 'GR'
  /** South Georgia and the South Sandwich Islands. */
  | 'GS'
  /** Guatemala. */
  | 'GT'
  /** Guam. */
  | 'GU'
  /** Guinea-Bissau. */
  | 'GW'
  /** Guyana. */
  | 'GY'
  /** Hong Kong. */
  | 'HK'
  /** Heard Island and McDonald Islands. */
  | 'HM'
  /** Honduras. */
  | 'HN'
  /** Croatia. */
  | 'HR'
  /** Haiti. */
  | 'HT'
  /** Hungary. */
  | 'HU'
  /** Indonesia. */
  | 'ID'
  /** Ireland. */
  | 'IE'
  /** Israel. */
  | 'IL'
  /** Isle of Man. */
  | 'IM'
  /** India. */
  | 'IN'
  /** British Indian Ocean Territory. */
  | 'IO'
  /** Iraq. */
  | 'IQ'
  /** Iceland. */
  | 'IS'
  /** Italy. */
  | 'IT'
  /** Jersey. */
  | 'JE'
  /** Jamaica. */
  | 'JM'
  /** Jordan. */
  | 'JO'
  /** Japan. */
  | 'JP'
  /** Kenya. */
  | 'KE'
  /** Kyrgyzstan. */
  | 'KG'
  /** Cambodia. */
  | 'KH'
  /** Kiribati. */
  | 'KI'
  /** Comoros. */
  | 'KM'
  /** Saint Kitts and Nevis. */
  | 'KN'
  /** Republic of Korea. */
  | 'KR'
  /** Kuwait. */
  | 'KW'
  /** Cayman Islands. */
  | 'KY'
  /** Kazakhstan. */
  | 'KZ'
  /** Lao People's Democratic Republic. */
  | 'LA'
  /** Lebanon. */
  | 'LB'
  /** Saint Lucia. */
  | 'LC'
  /** Liechtenstein. */
  | 'LI'
  /** Sri Lanka. */
  | 'LK'
  /** Liberia. */
  | 'LR'
  /** Lesotho. */
  | 'LS'
  /** Lithuania. */
  | 'LT'
  /** Luxembourg. */
  | 'LU'
  /** Latvia. */
  | 'LV'
  /** Libyan Arab Jamahiriya. */
  | 'LY'
  /** Morocco. */
  | 'MA'
  /** Monaco. */
  | 'MC'
  /** Republic of Moldova. */
  | 'MD'
  /** Montenegro. */
  | 'ME'
  /** SAINT MARTIN */
  | 'MF'
  /** Madagascar. */
  | 'MG'
  /** Marshall Islands. */
  | 'MH'
  /** The Former Yugoslav Republic of Macedonia. */
  | 'MK'
  /** Mali. */
  | 'ML'
  /** Myanmar. */
  | 'MM'
  /** Mongolia. */
  | 'MN'
  /** Macao. */
  | 'MO'
  /** Northern Mariana Islands. */
  | 'MP'
  /** Martinique. */
  | 'MQ'
  /** Mauritania. */
  | 'MR'
  /** Montserrat. */
  | 'MS'
  /** Malta. */
  | 'MT'
  /** Mauritius. */
  | 'MU'
  /** Maldives. */
  | 'MV'
  /** Malawi. */
  | 'MW'
  /** Mexico. */
  | 'MX'
  /** Malaysia. */
  | 'MY'
  /** Mozambique. */
  | 'MZ'
  /** Namibia. */
  | 'NA'
  /** New Caledonia. */
  | 'NC'
  /** Niger. */
  | 'NE'
  /** Norfolk Island. */
  | 'NF'
  /** Nigeria. */
  | 'NG'
  /** Nicaragua. */
  | 'NI'
  /** Netherlands. */
  | 'NL'
  /** Norway. */
  | 'NO'
  /** Nepal. */
  | 'NP'
  /** Nauru. */
  | 'NR'
  /** Niue. */
  | 'NU'
  /** New Zealand. */
  | 'NZ'
  /** Oman. */
  | 'OM'
  /** Panama. */
  | 'PA'
  /** Peru. */
  | 'PE'
  /** French Polynesia. Includes Tahiti. */
  | 'PF'
  /** Papua New Guinea. */
  | 'PG'
  /** Philippines. */
  | 'PH'
  /** Pakistan. */
  | 'PK'
  /** Poland. */
  | 'PL'
  /** Saint Pierre and Miquelon. */
  | 'PM'
  /** Pitcairn. */
  | 'PN'
  /** Puerto Rico. */
  | 'PR'
  /** Palestinian territory, Occupied. */
  | 'PS'
  /** Portugal. */
  | 'PT'
  /** Palau. */
  | 'PW'
  /** Paraguay. */
  | 'PY'
  /** Qatar. */
  | 'QA'
  /** Reunion. */
  | 'RE'
  /** Romania. */
  | 'RO'
  /** Serbia. */
  | 'RS'
  /** Russian Federation. */
  | 'RU'
  /** Rwanda. */
  | 'RW'
  /** Saudi Arabia. */
  | 'SA'
  /** Solomon Islands. */
  | 'SB'
  /** Seychelles. */
  | 'SC'
  /** Sweden. */
  | 'SE'
  /** Singapore. */
  | 'SG'
  /** Saint Helena. */
  | 'SH'
  /** Slovenia. */
  | 'SI'
  /** Svalbard and Jan Mayen. */
  | 'SJ'
  /** Slovakia. */
  | 'SK'
  /** Sierra Leone. */
  | 'SL'
  /** San Marino. */
  | 'SM'
  /** Senegal. */
  | 'SN'
  /** Somalia. */
  | 'SO'
  /** Suriname. */
  | 'SR'
  /** Sao Tome and Principe. */
  | 'ST'
  /** El Salvador. */
  | 'SV'
  /** Sint Maarten. */
  | 'SX'
  /** Swaziland. */
  | 'SZ'
  /** Turks and Caicos Islands. */
  | 'TC'
  /** Chad. */
  | 'TD'
  /** French Southern Territories. */
  | 'TF'
  /** Togo. */
  | 'TG'
  /** Thailand. */
  | 'TH'
  /** Tajikistan. */
  | 'TJ'
  /** Tokelau. */
  | 'TK'
  /** Tokelau. */
  | 'TL'
  /** Turkmenistan. */
  | 'TM'
  /** Tunisia. */
  | 'TN'
  /** Tonga. */
  | 'TO'
  /** Turkey. */
  | 'TR'
  /** Trinidad and Tobago. */
  | 'TT'
  /** Tuvalu. */
  | 'TV'
  /** Taiwan, Province of China. */
  | 'TW'
  /** Tanzania, United Republic of. */
  | 'TZ'
  /** Ukraine. */
  | 'UA'
  /** Uganda. */
  | 'UG'
  /** United States Minor Outlying Islands. */
  | 'UM'
  /** United States. */
  | 'US'
  /** Uruguay. */
  | 'UY'
  /** Uzbekistan. */
  | 'UZ'
  /** Holy See (Vatican City state). */
  | 'VA'
  /** Saint Vincent and the Grenadines. */
  | 'VC'
  /** Venezuela. */
  | 'VE'
  /** Virgin Islands, British. */
  | 'VG'
  /** Virgin Islands, U.S. */
  | 'VI'
  /** Vietnam. */
  | 'VN'
  /** Vanuatu. */
  | 'VU'
  /** Wallis and Futuna. */
  | 'WF'
  /** Samoa. */
  | 'WS'
  /** Yemen. */
  | 'YE'
  /** Mayotte. */
  | 'YT'
  /** South Africa. */
  | 'ZA'
  /** Zambia. */
  | 'ZM'
  /** Zimbabwe. */
  | 'ZW';

/** The base request type for the **createOrReplaceUserNote** mutation. This type is used to define the content of the new or updated user note, and the item or order line item for which the user note will be attached. The specified item ID or order line item ID will create a new user note; if a note already exists for a specified value, it will be replaced. */
export type CreateOrReplaceUserNoteInput = {
  /** The unique identifier of the purchasable item in a single-SKU or multiple-SKU listing for which the user note is being created or updated. If the item is part of a multi-SKU listing, the identifier of the variation is required. */
  itemId: string | number;
  /** The unique identifier of the order line item for which the user note is being created or updated. */
  orderLineItemId?: string | number | null | undefined;
  /**
   * The text content of the user note being created or updated.
   *
   * **Maximum length**: 255 characters
   */
  userNote: string;
};

/**
 * This enumerated type provides ISO 4217 three-letter currency codes. Each code represents an officially recognized national or supranational currency.
 *
 * **Note**: A supranational currency is a monetary unit issued or managed by a multi-country union or a central authority, rather than by a single country (for example, the euro).
 */
export type CurrencyAlpha3Code =
  /** This three-letter code indicates the currency is the United Arab Emirates Dirham. */
  | 'AED'
  /** This three-letter code indicates the currency is the Afghan Afghani. */
  | 'AFN'
  /** This three-letter code indicates the currency is the Albanian Lek. This value replaced ALK code. */
  | 'ALL'
  /** This three-letter code indicates the currency is the Armenian Dram. */
  | 'AMD'
  /** This three-letter code indicates the currency is the Angolan Kwanza. */
  | 'AOA'
  /** This three-letter code indicates the currency is the Argentine peso. */
  | 'ARS'
  /** This three-letter code indicates the currency is the Australian dollar. */
  | 'AUD'
  /** This three-letter code indicates the currency is the Aruban florin. */
  | 'AWG'
  /** This three-letter code indicates the currency is the Azerbaijani manat. */
  | 'AZN'
  /** This three-letter code indicates the currency is the Bosnia and Herzegovina Convertible Mark. */
  | 'BAM'
  /** This three-letter code indicates the currency is the Barbadian dollar. */
  | 'BBD'
  /** This three-letter code indicates the currency is the Bangladesh taka. */
  | 'BDT'
  /** This three-letter code indicates the currency is the Bulgarian lev. */
  | 'BGN'
  /** This three-letter code indicates the currency is the Bahraini dinar. */
  | 'BHD'
  /** This three-letter code indicates the currency is the Burundian franc. */
  | 'BIF'
  /** This three-letter code indicates the currency is the Bermudian dollar. */
  | 'BMD'
  /** This three-letter code indicates the currency is the Brunei Dollar. */
  | 'BND'
  /** This three-letter code indicates the currency is the Boliviano (the currency of Bolivia). */
  | 'BOB'
  /** This three-letter code indicates the currency is the Brazilian real. */
  | 'BRL'
  /** This three-letter code indicates the currency is the Bahamian dollar. */
  | 'BSD'
  /** This three-letter code indicates the currency is the Bhutanese ngultrum. */
  | 'BTN'
  /** This three-letter code indicates the currency is the Botswana Pula. */
  | 'BWP'
  /** This three-letter code indicates the currency is the Belarusian Ruble. */
  | 'BYN'
  /** This three-letter code indicates the currency is the Belize Dollar. */
  | 'BZD'
  /** This three-letter code indicates the currency is the Canadian Dollar. */
  | 'CAD'
  /** This three-letter code indicates the currency is the Congolese Franc (official currency of the Democratic Republic of the Congo) . */
  | 'CDF'
  /** This three-letter code indicates the currency is the Swiss Franc. */
  | 'CHF'
  /** This three-letter code indicates the currency is the Chilean peso. */
  | 'CLP'
  /** This three-letter code indicates the currency is the Chinese yuan (also known as renminbi). */
  | 'CNY'
  /** This three-letter code indicates the currency is the Colombian Peso. */
  | 'COP'
  /** This three-letter code indicates the currency is the Costa Rican colon. */
  | 'CRC'
  /** This three-letter code indicates the currency is the Cuban Peso. */
  | 'CUP'
  /** This three-letter code indicates the currency is the Cape Verdean escudo (official currency of Cabo Verde island). */
  | 'CVE'
  /** This three-letter code indicates the currency is the Czech Koruna. */
  | 'CZK'
  /** This three-letter code indicates the currency is the Djiboutian franc. */
  | 'DJF'
  /** This three-letter code indicates the currency is the Danish krone (official currency of Denmark, Greenland, and the Faroe Islands). */
  | 'DKK'
  /** This three-letter code indicates the currency is the Dominican Peso (official currency of the Dominican Republic). */
  | 'DOP'
  /** This three-letter code indicates the currency is the Algerian Dinar. */
  | 'DZD'
  /** This three-letter code indicates the currency is the Egyptian Pound. */
  | 'EGP'
  /** This three-letter code indicates the currency is the Eritrean nakfa. */
  | 'ERN'
  /** This three-letter code indicates the currency is the Ethiopian Birr. */
  | 'ETB'
  /** This three-letter code indicates the currency is the Euro, the currency used by countries in the European Union. */
  | 'EUR'
  /** This three-letter code indicates the currency is the Fijian dollar. */
  | 'FJD'
  /** This three-letter code indicates the currency is the Falkland Islands Pound, which is pegged to the British Pound Sterling (GBP). */
  | 'FKP'
  /** This three-letter code indicates the currency is the British Pound Sterling (also known as Great British Pound). */
  | 'GBP'
  /** This three-letter code indicates the currency is the Georgian lari. */
  | 'GEL'
  /** This three-letter code indicates the currency is the Ghana Cedi. */
  | 'GHS'
  /** This three-letter code indicates the currency is the Gibraltar Pound, which is pegged to the British Pound Sterling (GBP). */
  | 'GIP'
  /** This three-letter code indicates the currency is the Gambian dalasi (official currency of The Gambia). */
  | 'GMD'
  /** This three-letter code indicates the currency is the Guinean Franc (official currency of Guinea). */
  | 'GNF'
  /** This three-letter code indicates the currency is the Guatemalan Quetzal. */
  | 'GTQ'
  /** This three-letter code indicates the currency is the Guyanese Dollar. */
  | 'GYD'
  /** This three-letter code indicates the currency is the Hong Kong dollar. */
  | 'HKD'
  /** This three-letter code indicates the currency is the Honduran lempira. */
  | 'HNL'
  /** This three-letter code indicates the currency is the Haitian gourde. */
  | 'HTG'
  /** This three-letter code indicates the currency is the Hungarian forint. Hungary is a EU country, but is not using the Euro. */
  | 'HUF'
  /** This three-letter code indicates the currency is the Indonesian Rupiah. */
  | 'IDR'
  /** This three-letter code indicates the currency is the Israeli Shekel. */
  | 'ILS'
  /** This three-letter code indicates the currency is the Indian Rupee. */
  | 'INR'
  /** This three-letter code indicates the currency is the Iraqi dinar. */
  | 'IQD'
  /** This three-letter code indicates the currency is the Iranian Rial. */
  | 'IRR'
  /** This three-letter code indicates the currency is the Icelandic Króna. */
  | 'ISK'
  /** This three-letter code indicates the currency is the Jamaican dollar. */
  | 'JMD'
  /** This three-letter code indicates the currency is the Jordanian dinar. */
  | 'JOD'
  /** This three-letter code indicates the currency is the Japanese Yen. */
  | 'JPY'
  /** This three-letter code indicates the currency is the Kenyan Shilling. */
  | 'KES'
  /** This three-letter code indicates the currency is the Kyrgyzstani som. */
  | 'KGS'
  /** This three-letter code indicates the currency is the Cambodian riel. */
  | 'KHR'
  /** This three-letter code indicates the currency is the Comoro Franc (the official currency of the Comoros islands in East Africa). */
  | 'KMF'
  /** This three-letter code indicates the currency is the South Korean won. */
  | 'KRW'
  /** This three-letter code indicates the currency is the Kuwaiti dinar. */
  | 'KWD'
  /** This three-letter code indicates the currency is the Cayman Islands Dollar. */
  | 'KYD'
  /** This three-letter code indicates the currency is the Kazakhstani tenge. */
  | 'KZT'
  /** This three-letter code indicates the currency is the Laotian kip. */
  | 'LAK'
  /** This three-letter code indicates the currency is the Lebanese Pound. */
  | 'LBP'
  /** This three-letter code indicates the currency is the Sri Lankan Rupee. */
  | 'LKR'
  /** This three-letter code indicates the currency is the Liberian Dollar. */
  | 'LRD'
  /** This three-letter code indicates the currency is the Lesotho loti (the official currency of the Kingdom of Lesotho). */
  | 'LSL'
  /** This three-letter code indicates the currency is the Libyan Dinar. */
  | 'LYD'
  /** This three-letter code indicates the currency is the Moroccan Dirham. */
  | 'MAD'
  /** This three-letter code indicates the currency is the Moldovan Leu. */
  | 'MDL'
  /** This three-letter code indicates the currency is the Malagasy Ariary (the official currency of Madagascar). */
  | 'MGA'
  /** This three-letter code indicates the currency is the Macedonian Denar (the official currency of North Macedonia). */
  | 'MKD'
  /** This three-letter code indicates the currency is the Myanmar Kyat. */
  | 'MMK'
  /** This three-letter code indicates the currency is the Mongolian Tögrög. */
  | 'MNT'
  /** This three-letter code indicates the currency is the Macanese Pataca (the official currency of Macau). */
  | 'MOP'
  /** This three-letter code indicates the currency is the Mauritanian ouguiya. */
  | 'MRU'
  /** This three-letter code indicates the currency is the Mauritian rupee (the official currency of Mauritius). */
  | 'MUR'
  /** This three-letter code indicates the currency is the Maldivian rufiyaa (the official currency of the Maldives). */
  | 'MVR'
  /** This three-letter code indicates the currency is the Malawian Kwacha. */
  | 'MWK'
  /** This three-letter code indicates the currency is the Mexican peso. */
  | 'MXN'
  /** This three-letter code indicates the currency is the Malaysian Ringgit. */
  | 'MYR'
  /** This three-letter code indicates the currency is the Mozambican metical. */
  | 'MZN'
  /** This three-letter code indicates the currency is the Namibian Dollar. */
  | 'NAD'
  /** This three-letter code indicates the currency is the Nigerian naira. */
  | 'NGN'
  /** This three-letter code indicates the currency is the Nicaraguan Córdoba Oro. */
  | 'NIO'
  /** This three-letter code indicates the currency is the Norwegian krone. */
  | 'NOK'
  /** This three-letter code indicates the currency is the Nepalese Rupee. */
  | 'NPR'
  /** This three-letter code indicates the currency is the New Zealand dollar. */
  | 'NZD'
  /** This three-letter code indicates the currency is the Omani rial. */
  | 'OMR'
  /** This three-letter code indicates the currency is the Panamanian Balboa. */
  | 'PAB'
  /** This three-letter code indicates the currency is the Peruvian Sol. */
  | 'PEN'
  /** This three-letter code indicates the currency is the Papua New Guinean kina. */
  | 'PGK'
  /** This three-letter code indicates the currency is the Philippine Peso. */
  | 'PHP'
  /** This three-letter code indicates the currency is the Pakistani Rupee. */
  | 'PKR'
  /** This three-letter code indicates the currency is the Polish zloty. */
  | 'PLN'
  /** This three-letter code indicates the currency is the Paraguayan guaraní. */
  | 'PYG'
  /** This three-letter code indicates the currency is the Qatari riyal. */
  | 'QAR'
  /** This three-letter code indicates the currency is the Romanian New Leu. */
  | 'RON'
  /** This three-letter code indicates the currency is the Serbian dinar. */
  | 'RSD'
  /** This three-letter code indicates the currency is the Russian Ruble. */
  | 'RUB'
  /** This three-letter code indicates the currency is the Rwandan franc. */
  | 'RWF'
  /** This three-letter code indicates the currency is the Saudi riyal. */
  | 'SAR'
  /** This three-letter code indicates the currency is the Solomon Islands dollar. */
  | 'SBD'
  /** This three-letter code indicates the currency is the Seychellois Rupee, the official currency of the Seychelles. */
  | 'SCR'
  /** This three-letter code indicates the currency is the Sudanese Pound. */
  | 'SDG'
  /** This three-letter code indicates the currency is the Swedish Krona. */
  | 'SEK'
  /** This three-letter code indicates the currency is the Singapore Dollar. */
  | 'SGD'
  /** This three-letter code indicates the currency is the Saint Helena Pound, the official currency in Saint Helena and Ascension Island . */
  | 'SHP'
  /** This three-letter code indicates the currency is the Sierra Leonean Leone. */
  | 'SLE'
  /** This three-letter code indicates the currency is the Somalian Shilling. */
  | 'SOS'
  /** This three-letter code indicates the currency is the Surinamese Dollar. */
  | 'SRD'
  /** This three-letter code indicates the currency is the South Sudanese Pound. */
  | 'SSP'
  /** This three-letter code indicates the currency is the São Tomé and Príncipe dobra. */
  | 'STN'
  /** This three-letter code indicates the currency is the Syrian Pound. */
  | 'SYP'
  /** This three-letter code indicates the currency is the  Eswatini Lilangeni, the official currency of Eswatini (formerly Swaziland). */
  | 'SZL'
  /** This three-letter code indicates the currency is the Thai Baht. */
  | 'THB'
  /** This three-letter code indicates the currency is the Tajikistani somoni. */
  | 'TJS'
  /** This three-letter code indicates the currency is the Turkmenistan manat. */
  | 'TMT'
  /** This three-letter code indicates the currency is the Tunisian Dinar. */
  | 'TND'
  /** This three-letter code indicates the currency is the Tongan paʻanga. */
  | 'TOP'
  /** This three-letter code indicates the currency is the Turkish lira. */
  | 'TRY'
  /** This three-letter code indicates the currency is the Trinidad and Tobago Dollar. */
  | 'TTD'
  /** This three-letter code indicates the currency is the New Taiwan dollar. */
  | 'TWD'
  /** This three-letter code indicates the currency is the Tanzanian Shilling. */
  | 'TZS'
  /** This three-letter code indicates the currency is the Ukrainian hryvnia. */
  | 'UAH'
  /** This three-letter code indicates the currency is the Ugandan shilling. */
  | 'UGX'
  /** This three-letter code indicates the currency is the United States dollar. */
  | 'USD'
  /** This three-letter code indicates the currency is the Uruguayan peso. */
  | 'UYU'
  /** This three-letter code indicates the currency is the Uzbekistani som. */
  | 'UZS'
  /** This three-letter code is no longer valid, and was replaced by VED to represent the Bolívar Digital, the official currency of Venezuela. */
  | 'VES'
  /** This three-letter code indicates the currency is the Vietnamese đồng. */
  | 'VND'
  /** This three-letter code indicates the currency is the Vanuatu vatu. */
  | 'VUV'
  /** This three-letter code indicates the currency is the Samoan tala. */
  | 'WST'
  /** This three-letter code indicates the currency is the Central African CFA franc, which is the official currency for six Central African countries that form the Economic and Monetary Community of Central Africa (CEMAC). */
  | 'XAF'
  /** This three-letter code indicates the currency is the Eastern Caribbean dollar, the official currency shared by eight island countries and territories in the Eastern Caribbean. */
  | 'XCD'
  /** This three-letter code refers to the West African CFA franc, which is the official currency for eight West African countries that form the West African Economic and Monetary Union (UEMOA). */
  | 'XOF'
  /** This three-letter code refers to the CFP franc (franc Pacifique or Pacific franc), the official currency used in three French overseas collectivities in the Pacific Ocean. */
  | 'XPF'
  /** This three-letter code indicates the currency is the Yemeni rial. */
  | 'YER'
  /** This three-letter code indicates the currency is the South African rand. */
  | 'ZAR'
  /** This three-letter code indicates the currency is the Zambian kwacha. */
  | 'ZMW';

/** This enumerated type contains the reason a custom list operation failed. */
export type CustomListFailureReason =
  /** This value indicates that the specified custom list cannot be found. */
  | 'CUSTOM_LIST_NOT_FOUND';

/** The base request type for the **deleteUserNote** mutation. This type defines the item or order line item for which the user note will be deleted. The input must specify the exact same item ID or order line item ID specified when creating the user note. If not, the mutation will fail. */
export type DeleteUserNoteInput = {
  /** The unique identifier of the purchasable item in a single-SKU or multiple-SKU listing for which the user note is being deleted. */
  itemId: string | number;
  /** The unique identifier of the order line item for which the user note is being deleted. This field must be used if the user note being deleted is associated with a specific order line item. */
  orderLineItemId?: string | number | null | undefined;
};

/** Input object for **itemBiddingActivity** query. */
export type ItemBiddingActivityInput = {
  /** The unique identifier of the item for which the auction details are being requested. */
  itemId: string | number;
};

/** This input type is used to provide pagination parameters. These parameters control the number of results returned and navigate through paginated data. */
export type PageInfoInput = {
  /** The maximum number of items to return per page. Used to limit the size of result sets. */
  maxPageSize: number;
  /** The cursor string for pagination, used to fetch the next or previous page of results. */
  pageCursor?: string | null | undefined;
};

/** The base input type for the **removeFromWatchList** mutation. */
export type RemoveFromWatchListInput = {
  /**
   * An array of items to be removed from the user's Watchlist.
   *
   * **Note**: This array must contain at least one item.
   */
  itemsToRemove: Array<WatchListEntryToRemove>;
};

/** This type defines optional parameters that define a date range for which user bidding activity is being requested as well as how the returned data are organized. */
export type UserBiddingActivityInput = {
  /**
   * Optional filters used to specify:
   * - The date range for which bidding activity data are returned.
   * - The maximum number of items that can appear on one page of the result set.
   *
   * When This object is omitted, by default the query returns:
   * - A list of items for which the user has placed a bid during the previous 90-day window.
   * - The first 20 results with pagination.
   */
  filter?: BiddingActivityFilter | null | undefined;
};

/** This type is used to specify an array of up to 10 specific user custom Watchlists by their unique identifiers. This can be used to request only a subset of the user's custom lists, rather than retrieving all of them. */
export type UserCustomListFilter = {
  /**
   * An array of custom list identifiers specifying the user custom Watchlists to be retrieved. This array must contain at least one valid custom list ID, and each ID must correspond to a custom list owned by the authenticated user.
   *
   * **Maximum number of IDs**: 10 per request
   */
  customListIds: Array<string | number>;
};

/** This base request type for the **userCustomLists** query is used to specify input parameters for retrieving the user's custom Watchlists. */
export type UserCustomListsInput = {
  /** This object can be used to specify up to 10 custom list to retrieve using the **userCustomLists** query. If this field is not provided, all user's custom lists will be returned in the response. */
  filter?: UserCustomListFilter | null | undefined;
};

/** This enumerated type contains the values that indicate which eBay marketplace that the user created their eBay account. */
export type UserRegistrationMarketplace =
  /** This enumeration value indicates the applicable marketplace is eBay Austria. */
  | 'EBAY_AT'
  /** This enumeration value indicates the applicable marketplace is eBay Australia. */
  | 'EBAY_AU'
  /** This enumeration value indicates the applicable marketplace is eBay Belgium. */
  | 'EBAY_BE'
  /** This enumeration value indicates the applicable marketplace is eBay Belgium (Dutch). */
  | 'EBAY_BENL'
  /** This enumeration value indicates the applicable marketplace is eBay Canada. */
  | 'EBAY_CA'
  /** This enumeration value indicates the applicable marketplace is eBay Switzerland. */
  | 'EBAY_CH'
  /** This enumeration value indicates the applicable marketplace is eBay Germany. */
  | 'EBAY_DE'
  /** This enumeration value indicates the applicable marketplace is eBay Spain. */
  | 'EBAY_ES'
  /** This enumeration value indicates the applicable marketplace is eBay France. */
  | 'EBAY_FR'
  /** This enumeration value indicates the applicable marketplace is eBay UK. */
  | 'EBAY_GB'
  /** This enumeration value indicates the applicable marketplace is eBay Hong Kong. */
  | 'EBAY_HK'
  /** This enumeration value indicates the applicable marketplace is eBay Ireland. */
  | 'EBAY_IE'
  /** This enumeration value indicates the applicable marketplace is eBay Italy. */
  | 'EBAY_IT'
  /** This enumeration value indicates the applicable marketplace is eBay Malaysia. */
  | 'EBAY_MY'
  /** This enumeration value indicates the applicable marketplace is eBay Netherlands. */
  | 'EBAY_NL'
  /** This enumeration value indicates the applicable marketplace is eBay Philippines. */
  | 'EBAY_PH'
  /** This enumeration value indicates the applicable marketplace is eBay Poland. */
  | 'EBAY_PL'
  /** This enumeration value indicates the applicable marketplace is eBay Singapore. */
  | 'EBAY_SG'
  /** This enumeration value indicates the applicable marketplace is eBay Taiwan. */
  | 'EBAY_TW'
  /** This enumeration value indicates the applicable marketplace is eBay US. */
  | 'EBAY_US';

/**
 * The base request type for the **userWatchList** query. This object is used to specify pagination parameters for retrieving a user's default Watchlist.
 *
 * **Note**: All parameters are optional. If not provided, default values will be used.
 */
export type UserWatchListInput = {
  /** This object can be used to specify optional pagination settings that can be used to control page size and navigate through multiple pages of results. If pagination settings are not provided through this object, default pagination parameters will be applied. */
  pagination?: PageInfoInput | null | undefined;
};

/** This enumerated type contains the reasons why an item might fail to be added to a user's Watchlist. */
export type WatchListAddFailureReason =
  /** This enum value indicates that the item is already in the user's Watchlist. */
  | 'ITEM_ALREADY_WATCHED'
  /** This enum value indicates that the listing is not part of an active listing and cannot be added to a Watchlist. */
  | 'ITEM_NOT_ACTIVE'
  /** This enum value indicates that the specified item ID cannot be found. */
  | 'ITEM_NOT_FOUND'
  /** This enum value indicates that the user's Watchlist is full and no further items can be added at this time. */
  | 'WATCHLIST_FULL';

/** This type is used to specify an item to be added to a user's Watchlist. */
export type WatchListEntryToAdd = {
  /** The unique identifier of the item being added to a user's Watchlist. */
  itemId: string | number;
};

/** This type is used to specify an item to be removed from a user's Watchlist. */
export type WatchListEntryToRemove = {
  /** The unique identifier of an item being removed from a user's Watchlist. */
  itemId: string | number;
};

/** This enumerated type contains the reason an item failed to be removed from a user's Watchlist. */
export type WatchListRemoveFailureReason =
  /** The item is not currently in the user's Watchlist. */
  | 'ITEM_NOT_WATCHED';

export type AddToWatchListMutationVariables = Exact<{
  input: AddToWatchListInput;
}>;


export type AddToWatchListMutation = { addToWatchList:
    | { __typename: 'AddToWatchListFailure', errorCode: string, errorMessage: string, watchListCount: number, watchListMaximum: number, failedItems: Array<{ reason: WatchListAddFailureReason, item: { itemId: string } }> }
    | { __typename: 'AddToWatchListPartialFailure', errorCode: string, errorMessage: string, watchListCount: number, watchListMaximum: number, addedItems: Array<{ itemId: string }>, failedItems: Array<{ reason: WatchListAddFailureReason, item: { itemId: string } }> }
    | { __typename: 'AddToWatchListSuccess', watchListCount: number, watchListMaximum: number, addedItems: Array<{ itemId: string }> }
   };

export type CreateOrReplaceUserNoteMutationVariables = Exact<{
  input?: CreateOrReplaceUserNoteInput | null | undefined;
}>;


export type CreateOrReplaceUserNoteMutation = { createOrReplaceUserNote:
    | { __typename: 'CreateOrReplaceUserNoteSuccess', userNote: { note: string, orderLineItemId: string | null } }
    | { __typename: 'ReferenceArgumentsNotFound', argumentNames: Array<string>, errorCode: string, errorMessage: string }
   | null };

export type DeleteUserNoteMutationVariables = Exact<{
  input?: DeleteUserNoteInput | null | undefined;
}>;


export type DeleteUserNoteMutation = { deleteUserNote:
    | { __typename: 'DeleteUserNoteSuccess', userNote: { note: string, orderLineItemId: string | null } }
    | { __typename: 'ReferenceArgumentsNotFound', argumentNames: Array<string>, errorCode: string, errorMessage: string }
   | null };

export type ItemBiddingActivityQueryVariables = Exact<{
  input: ItemBiddingActivityInput;
  activeBidHistoryRecords_paginationInput?: PageInfoInput | null | undefined;
  cancelledBidHistoryRecords_paginationInput?: PageInfoInput | null | undefined;
  retractedBidHistoryRecords_paginationInput?: PageInfoInput | null | undefined;
}>;


export type ItemBiddingActivityQuery = { itemBiddingActivity: { itemBiddingActivity: { reservePriceMet: boolean | null, activeBidHistoryRecords: { bidHistoryRecords: Array<{ bidAmount: { converted: { currency: CurrencyAlpha3Code | null, value: unknown } | null, original: { currency: CurrencyAlpha3Code | null, value: unknown } | null } }>, paginationOutput: { nextCursor: string | null, previousCursor: string | null } | null }, cancelledBidHistoryRecords: { paginationOutput: { nextCursor: string | null, previousCursor: string | null } | null, bidHistoryRecords: Array<{ bidder: { userId: string, username: string | null }, bidAmount: { converted: { currency: CurrencyAlpha3Code | null, value: unknown } | null, original: { currency: CurrencyAlpha3Code | null, value: unknown } | null } }> }, retractedBidHistoryRecords: { paginationOutput: { nextCursor: string | null, previousCursor: string | null } | null, bidHistoryRecords: Array<{ bidAmount: { converted: { currency: CurrencyAlpha3Code | null, value: unknown } | null, original: { currency: CurrencyAlpha3Code | null, value: unknown } | null } }> }, leadingBid: { buyerBiddingSummary: { bidsWithSellerPercentage: unknown, totalBidCount: number, retractedBidCount: number, uniqueListingCategoryBidCount: number, uniqueSellerBidCount: number, itemBids: Array<{ bidCount: number, mostRecentBidAt: string }> }, bidder: { username: string | null, userId: string, shippingZone: { countryCode: CountryAlpha2Code | null, postalCode: string | null, stateOrProvince: string | null } | null }, bidAmount: { converted: { currency: CurrencyAlpha3Code | null, value: unknown } | null, original: { currency: CurrencyAlpha3Code | null, value: unknown } | null }, bidMetadata:
          | { placedAt: string }
          | { placedAt: string }
          | { placedAt: string }
         } | null, bidStatistics: { userSubmittedBidCount: number } | null } } };

export type RemoveAllFromWatchListMutationVariables = Exact<{ [key: string]: never; }>;


export type RemoveAllFromWatchListMutation = { removeAllFromWatchList: { __typename: 'RemoveAllFromWatchListSuccess', numberOfItemsUnwatched: number } };

export type RemoveFromWatchListMutationVariables = Exact<{
  input: RemoveFromWatchListInput;
}>;


export type RemoveFromWatchListMutation = { removeFromWatchList:
    | { __typename: 'RemoveFromWatchListFailure', errorCode: string, errorMessage: string, watchListCount: number, watchListMaximum: number, failedItems: Array<{ reason: WatchListRemoveFailureReason, item: { itemId: string } }> }
    | { __typename: 'RemoveFromWatchListPartialFailure', errorCode: string, errorMessage: string, numberOfItemsUnwatched: number, watchListCount: number, watchListMaximum: number, failedItems: Array<{ reason: WatchListRemoveFailureReason, item: { itemId: string } }>, removedItems: Array<{ itemId: string }> }
    | { __typename: 'RemoveFromWatchListSuccess', numberOfItemsUnwatched: number, watchListCount: number, watchListMaximum: number, removedItems: Array<{ itemId: string }> }
   };

export type UserQueryVariables = Exact<{ [key: string]: never; }>;


export type UserQuery = { user: { username: string | null, userIdLastChangedAt: string | null, userIdChanged: boolean | null, userId: string, userCreatedAt: string | null, registrationMarketPlace: UserRegistrationMarketplace | null, newUser: boolean | null, individualIdentityProfile: { email: string | null, lastName: string | null, firstName: string | null, middleName: string | null, primaryPhone: { dialCode: string | null, countryCode: CountryAlpha2Code | null, phoneNumber: string | null, phoneNumberType: string | null } | null, profileAddress: { addressLine1: string | null, addressLine2: string | null, city: string | null, countryCode: CountryAlpha2Code | null, postalCode: string | null, stateOrProvince: string | null } | null } | null } | null };

export type UserBiddingActivityQueryVariables = Exact<{
  input: UserBiddingActivityInput;
}>;


export type UserBiddingActivityQuery = { userBiddingActivity: { auctions: Array<{ itemId: string, auctionDataSummary: { itemId: string, bidStatistics: { userSubmittedBidCount: number }, leadingBid: { bidAmount: { converted: { value: unknown, currency: CurrencyAlpha3Code | null } | null, original: { currency: CurrencyAlpha3Code | null, value: unknown } | null }, bidder: { userId: string, username: string | null } } | null, bidderAuctionDetails: { userBiddingStatus: BidStatus | null, maxBid: { original: { value: unknown, currency: CurrencyAlpha3Code | null } | null } | null, minimumQualifyingBidForMaxBid: { original: { currency: CurrencyAlpha3Code | null, value: unknown } | null }, userPowerBids: Array<{ original: { value: unknown, currency: CurrencyAlpha3Code | null } | null }> } } | null }>, paginationOutput: { nextCursor: string | null, previousCursor: string | null } } };

export type UserCustomListsQueryVariables = Exact<{
  input?: UserCustomListsInput | null | undefined;
}>;


export type UserCustomListsQuery = { userCustomLists:
    | { __typename: 'UserCustomListsFailure', errorCode: string, errorMessage: string, failedCustomLists: Array<{ customListId: string, reason: CustomListFailureReason }> }
    | { __typename: 'UserCustomListsPartialFailure', errorCode: string, errorMessage: string, totalCount: number, customLists: Array<{ customListId: string, itemCount: number, name: string, items: { pagination: { nextCursor: string | null, previousCursor: string | null } | null, results: Array<{ addedAt: string, item: { itemId: string } }> } }>, failedCustomLists: Array<{ customListId: string, reason: CustomListFailureReason }> }
    | { __typename: 'UserCustomListsSuccess', totalCount: number, customLists: Array<{ customListId: string, itemCount: number, name: string, items: { pagination: { nextCursor: string | null, previousCursor: string | null } | null, results: Array<{ addedAt: string, item: { itemId: string } }> } }> }
   };

export type UserWatchListQueryVariables = Exact<{
  input?: UserWatchListInput | null | undefined;
}>;


export type UserWatchListQuery = { userWatchList: { watchListCount: number, watchListMaximum: number, items: Array<{ startedWatchingAt: string, item: { itemId: string, userNotes: Array<{ note: string, orderLineItemId: string | null }> }, startedWatchingPrice: { original: { currency: CurrencyAlpha3Code | null, value: unknown } | null } }>, pagination: { nextCursor: string | null, previousCursor: string | null } | null } };


export const AddToWatchListDocument = gql`
    mutation AddToWatchList($input: AddToWatchListInput!) {
  addToWatchList(input: $input) {
    __typename
    ... on AddToWatchListFailure {
      errorCode
      errorMessage
      failedItems {
        item {
          itemId
        }
        reason
      }
      watchListCount
      watchListMaximum
    }
    ... on AddToWatchListPartialFailure {
      addedItems {
        itemId
      }
      errorCode
      failedItems {
        item {
          itemId
        }
        reason
      }
      errorMessage
      watchListCount
      watchListMaximum
    }
    ... on AddToWatchListSuccess {
      addedItems {
        itemId
      }
      watchListCount
      watchListMaximum
    }
  }
}
    `;
export const CreateOrReplaceUserNoteDocument = gql`
    mutation CreateOrReplaceUserNote($input: CreateOrReplaceUserNoteInput) {
  createOrReplaceUserNote(input: $input) {
    __typename
    ... on CreateOrReplaceUserNoteSuccess {
      userNote {
        note
        orderLineItemId
      }
    }
    ... on ReferenceArgumentsNotFound {
      argumentNames
      errorCode
      errorMessage
    }
  }
}
    `;
export const DeleteUserNoteDocument = gql`
    mutation DeleteUserNote($input: DeleteUserNoteInput) {
  deleteUserNote(input: $input) {
    __typename
    ... on DeleteUserNoteSuccess {
      userNote {
        note
        orderLineItemId
      }
    }
    ... on ReferenceArgumentsNotFound {
      argumentNames
      errorCode
      errorMessage
    }
  }
}
    `;
export const ItemBiddingActivityDocument = gql`
    query ItemBiddingActivity($input: ItemBiddingActivityInput!, $activeBidHistoryRecords_paginationInput: PageInfoInput, $cancelledBidHistoryRecords_paginationInput: PageInfoInput, $retractedBidHistoryRecords_paginationInput: PageInfoInput) {
  itemBiddingActivity(input: $input) {
    itemBiddingActivity {
      activeBidHistoryRecords(
        paginationInput: $activeBidHistoryRecords_paginationInput
      ) {
        bidHistoryRecords {
          bidAmount {
            converted {
              currency
              value
            }
            original {
              currency
              value
            }
          }
        }
        paginationOutput {
          nextCursor
          previousCursor
        }
      }
      cancelledBidHistoryRecords(
        paginationInput: $cancelledBidHistoryRecords_paginationInput
      ) {
        paginationOutput {
          nextCursor
          previousCursor
        }
        bidHistoryRecords {
          bidder {
            userId
            username
          }
          bidAmount {
            converted {
              currency
              value
            }
            original {
              currency
              value
            }
          }
        }
      }
      retractedBidHistoryRecords(
        paginationInput: $retractedBidHistoryRecords_paginationInput
      ) {
        paginationOutput {
          nextCursor
          previousCursor
        }
        bidHistoryRecords {
          bidAmount {
            converted {
              currency
              value
            }
            original {
              currency
              value
            }
          }
        }
      }
      leadingBid {
        buyerBiddingSummary {
          bidsWithSellerPercentage
          itemBids {
            bidCount
            mostRecentBidAt
          }
          totalBidCount
          retractedBidCount
          uniqueListingCategoryBidCount
          uniqueSellerBidCount
        }
        bidder {
          username
          userId
          shippingZone {
            countryCode
            postalCode
            stateOrProvince
          }
        }
        bidAmount {
          converted {
            currency
            value
          }
          original {
            currency
            value
          }
        }
        bidMetadata {
          placedAt
        }
      }
      reservePriceMet
      bidStatistics {
        userSubmittedBidCount
      }
    }
  }
}
    `;
export const RemoveAllFromWatchListDocument = gql`
    mutation RemoveAllFromWatchList {
  removeAllFromWatchList {
    __typename
    ... on RemoveAllFromWatchListSuccess {
      numberOfItemsUnwatched
    }
  }
}
    `;
export const RemoveFromWatchListDocument = gql`
    mutation RemoveFromWatchList($input: RemoveFromWatchListInput!) {
  removeFromWatchList(input: $input) {
    __typename
    ... on RemoveFromWatchListFailure {
      errorCode
      failedItems {
        item {
          itemId
        }
        reason
      }
      errorMessage
      watchListCount
      watchListMaximum
    }
    ... on RemoveFromWatchListPartialFailure {
      errorCode
      errorMessage
      failedItems {
        item {
          itemId
        }
        reason
      }
      numberOfItemsUnwatched
      removedItems {
        itemId
      }
      watchListCount
      watchListMaximum
    }
    ... on RemoveFromWatchListSuccess {
      numberOfItemsUnwatched
      watchListCount
      removedItems {
        itemId
      }
      watchListMaximum
    }
  }
}
    `;
export const UserDocument = gql`
    query User {
  user {
    username
    userIdLastChangedAt
    userIdChanged
    userId
    userCreatedAt
    registrationMarketPlace
    newUser
    individualIdentityProfile {
      email
      lastName
      firstName
      middleName
      primaryPhone {
        dialCode
        countryCode
        phoneNumber
        phoneNumberType
      }
      profileAddress {
        addressLine1
        addressLine2
        city
        countryCode
        postalCode
        stateOrProvince
      }
    }
  }
}
    `;
export const UserBiddingActivityDocument = gql`
    query UserBiddingActivity($input: UserBiddingActivityInput!) {
  userBiddingActivity(input: $input) {
    auctions {
      itemId
      auctionDataSummary {
        bidStatistics {
          userSubmittedBidCount
        }
        leadingBid {
          bidAmount {
            converted {
              value
              currency
            }
            original {
              currency
              value
            }
          }
          bidder {
            userId
            username
          }
        }
        itemId
        bidderAuctionDetails {
          userBiddingStatus
          maxBid {
            original {
              value
              currency
            }
          }
          minimumQualifyingBidForMaxBid {
            original {
              currency
              value
            }
          }
          userPowerBids {
            original {
              value
              currency
            }
          }
        }
      }
    }
    paginationOutput {
      nextCursor
      previousCursor
    }
  }
}
    `;
export const UserCustomListsDocument = gql`
    query UserCustomLists($input: UserCustomListsInput) {
  userCustomLists(input: $input) {
    __typename
    ... on UserCustomListsFailure {
      errorCode
      errorMessage
      failedCustomLists {
        customListId
        reason
      }
    }
    ... on UserCustomListsPartialFailure {
      customLists {
        customListId
        itemCount
        items {
          pagination {
            nextCursor
            previousCursor
          }
          results {
            addedAt
            item {
              itemId
            }
          }
        }
        name
      }
      errorCode
      errorMessage
      failedCustomLists {
        customListId
        reason
      }
      totalCount
    }
    ... on UserCustomListsSuccess {
      customLists {
        customListId
        itemCount
        items {
          pagination {
            nextCursor
            previousCursor
          }
          results {
            addedAt
            item {
              itemId
            }
          }
        }
        name
      }
      totalCount
    }
  }
}
    `;
export const UserWatchListDocument = gql`
    query UserWatchList($input: UserWatchListInput) {
  userWatchList(input: $input) {
    items {
      item {
        itemId
        userNotes {
          note
          orderLineItemId
        }
      }
      startedWatchingAt
      startedWatchingPrice {
        original {
          currency
          value
        }
      }
    }
    pagination {
      nextCursor
      previousCursor
    }
    watchListCount
    watchListMaximum
  }
}
    `;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    AddToWatchList(variables: AddToWatchListMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<AddToWatchListMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<AddToWatchListMutation>({ document: AddToWatchListDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'AddToWatchList', 'mutation', variables);
    },
    CreateOrReplaceUserNote(variables?: CreateOrReplaceUserNoteMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreateOrReplaceUserNoteMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreateOrReplaceUserNoteMutation>({ document: CreateOrReplaceUserNoteDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreateOrReplaceUserNote', 'mutation', variables);
    },
    DeleteUserNote(variables?: DeleteUserNoteMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DeleteUserNoteMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<DeleteUserNoteMutation>({ document: DeleteUserNoteDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DeleteUserNote', 'mutation', variables);
    },
    ItemBiddingActivity(variables: ItemBiddingActivityQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ItemBiddingActivityQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<ItemBiddingActivityQuery>({ document: ItemBiddingActivityDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ItemBiddingActivity', 'query', variables);
    },
    RemoveAllFromWatchList(variables?: RemoveAllFromWatchListMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<RemoveAllFromWatchListMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<RemoveAllFromWatchListMutation>({ document: RemoveAllFromWatchListDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'RemoveAllFromWatchList', 'mutation', variables);
    },
    RemoveFromWatchList(variables: RemoveFromWatchListMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<RemoveFromWatchListMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<RemoveFromWatchListMutation>({ document: RemoveFromWatchListDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'RemoveFromWatchList', 'mutation', variables);
    },
    User(variables?: UserQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UserQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<UserQuery>({ document: UserDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'User', 'query', variables);
    },
    UserBiddingActivity(variables: UserBiddingActivityQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UserBiddingActivityQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<UserBiddingActivityQuery>({ document: UserBiddingActivityDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UserBiddingActivity', 'query', variables);
    },
    UserCustomLists(variables?: UserCustomListsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UserCustomListsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<UserCustomListsQuery>({ document: UserCustomListsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UserCustomLists', 'query', variables);
    },
    UserWatchList(variables?: UserWatchListQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UserWatchListQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<UserWatchListQuery>({ document: UserWatchListDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UserWatchList', 'query', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;