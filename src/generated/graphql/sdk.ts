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
/** The base request type for the **addToWatchList** mutation. This container specifies the items to be added to a user's Watchlist. */
export type AddToWatchListInput = {
  /**
   * An array of items to be added to the user's Watchlist.
   * **Note:** This array must contain at least one item.
   */
  itemsToAdd: Array<WatchListEntryToAdd>;
};

/** Status representing the buyer's bidding status for the given auction listing. */
export type BidStatus =
  /** The buyer has been outbid by another bid in this auction listing. */
  | 'OUTBID'
  /** The buyer has the winning bid in this auction listing. */
  | 'WINNING';

/** Filters to refine and display a user's bidding activity history. */
export type BiddingActivityFilter = {
  /**
   * When used in conjunction with `activeBefore`, the **userBiddingActivity** query returns a list of items for which the user has placed bid that have end dates **on or after** this timestamp.
   *
   * **Note:** If `activeAfter` is not defined, it defaults to the 90 days before the current date.
   *
   * If both `activeAfter` and `activeBefore` are omitted, by default the query will return a list of items for which the user has placed a bid within the prior 90-day period that ends when the query is issued.
   *
   * This window can be adjusted to last 10 days to fetch items ending within the next 10 days. This will include all active items with some completed items.
   */
  activeAfter?: string | null | undefined;
  /**
   * When used in conjunction with `activeAfter`, the **userBiddingActivity** query returns a list of items for which the user has placed bid that have end dates **on or before** this timestamp.
   *
   * **Note:** If `activeBefore` is not defined, it defaults to the current date.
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

/** This enumerated type provides supported ISO 3166-1 alpha-2 country codes. */
export type CountryAlpha2Code =
  /** Andorra */
  | 'AD'
  /** United Arab Emirates */
  | 'AE'
  /** Afghanistan */
  | 'AF'
  /** Antigua and Barbuda */
  | 'AG'
  /** Anguilla */
  | 'AI'
  /** Albania */
  | 'AL'
  /** Armenia */
  | 'AM'
  /** Angola */
  | 'AO'
  /** Antarctica */
  | 'AQ'
  /** Argentina */
  | 'AR'
  /** American Samoa */
  | 'AS'
  /** Austria */
  | 'AT'
  /** Australia */
  | 'AU'
  /** Aruba */
  | 'AW'
  /** Aland Islands */
  | 'AX'
  /** Azerbaijan */
  | 'AZ'
  /** Bosnia and Herzegovina */
  | 'BA'
  /** Barbados */
  | 'BB'
  /** Bangladesh */
  | 'BD'
  /** Belgium */
  | 'BE'
  /** Burkina Faso */
  | 'BF'
  /** Bulgaria */
  | 'BG'
  /** Bahrain */
  | 'BH'
  /** Burundi */
  | 'BI'
  /** Benin */
  | 'BJ'
  /** Saint Barthélemy */
  | 'BL'
  /** Bermuda */
  | 'BM'
  /** Brunei Darussalam */
  | 'BN'
  /** Bolivia */
  | 'BO'
  /** Bonaire, Sint Eustatius and Saba */
  | 'BQ'
  /** Brazil */
  | 'BR'
  /** Bahamas */
  | 'BS'
  /** Bhutan */
  | 'BT'
  /** Bouvet Island */
  | 'BV'
  /** Botswana */
  | 'BW'
  /** Belarus */
  | 'BY'
  /** Belize */
  | 'BZ'
  /** Canada */
  | 'CA'
  /** Cocos (Keeling) Islands */
  | 'CC'
  /** Congo, Democratic Republic of the (formerly Zaire) */
  | 'CD'
  /** Central African Republic */
  | 'CF'
  /** Congo, Republic of the */
  | 'CG'
  /** Switzerland */
  | 'CH'
  /** Côte d'Ivoire */
  | 'CI'
  /** Cook Islands */
  | 'CK'
  /** Chile */
  | 'CL'
  /** Cameroon */
  | 'CM'
  /** China */
  | 'CN'
  /** Colombia */
  | 'CO'
  /** Costa Rica */
  | 'CR'
  /** Cabo Verde */
  | 'CV'
  /** Curaçao */
  | 'CW'
  /** Christmas Island */
  | 'CX'
  /** Cyprus */
  | 'CY'
  /** Czechia */
  | 'CZ'
  /** Germany */
  | 'DE'
  /** Djibouti */
  | 'DJ'
  /** Denmark */
  | 'DK'
  /** Dominica */
  | 'DM'
  /** Dominican Republic */
  | 'DO'
  /** Algeria */
  | 'DZ'
  /** Ecuador */
  | 'EC'
  /** Estonia */
  | 'EE'
  /** Egypt */
  | 'EG'
  /** Western Sahara */
  | 'EH'
  /** Eritrea */
  | 'ER'
  /** Spain */
  | 'ES'
  /** Ethiopia */
  | 'ET'
  /** Finland */
  | 'FI'
  /** Fiji */
  | 'FJ'
  /** Falkland Islands (Islas Malvinas) */
  | 'FK'
  /** Micronesia */
  | 'FM'
  /** Faroe Islands */
  | 'FO'
  /** France */
  | 'FR'
  /** Gabon */
  | 'GA'
  /** United Kingdom */
  | 'GB'
  /** Grenada */
  | 'GD'
  /** Georgia */
  | 'GE'
  /** French Guiana */
  | 'GF'
  /** Guernsey */
  | 'GG'
  /** Ghana */
  | 'GH'
  /** Gibraltar */
  | 'GI'
  /** Greenland */
  | 'GL'
  /** Gambia */
  | 'GM'
  /** Guinea */
  | 'GN'
  /** Guadeloupe */
  | 'GP'
  /** Equatorial Guinea */
  | 'GQ'
  /** Greece */
  | 'GR'
  /** South Georgia and the South Sandwich Islands */
  | 'GS'
  /** Guatemala */
  | 'GT'
  /** Guam */
  | 'GU'
  /** Guinea-Bissau */
  | 'GW'
  /** Guyana */
  | 'GY'
  /** Hong Kong */
  | 'HK'
  /** Heard Island and McDonald Islands */
  | 'HM'
  /** Honduras */
  | 'HN'
  /** Croatia */
  | 'HR'
  /** Haiti */
  | 'HT'
  /** Hungary */
  | 'HU'
  /** Indonesia */
  | 'ID'
  /** Ireland */
  | 'IE'
  /** Israel */
  | 'IL'
  /** Isle of Man */
  | 'IM'
  /** India */
  | 'IN'
  /** British Indian Ocean Territory */
  | 'IO'
  /** Iraq */
  | 'IQ'
  /** Iceland */
  | 'IS'
  /** Italy */
  | 'IT'
  /** Jersey */
  | 'JE'
  /** Jamaica */
  | 'JM'
  /** Jordan */
  | 'JO'
  /** Japan */
  | 'JP'
  /** Kenya */
  | 'KE'
  /** Kyrgyzstan */
  | 'KG'
  /** Cambodia */
  | 'KH'
  /** Kiribati */
  | 'KI'
  /** Comoros */
  | 'KM'
  /** Saint Kitts and Nevis */
  | 'KN'
  /** South Korea */
  | 'KR'
  /** Kuwait */
  | 'KW'
  /** Cayman Islands */
  | 'KY'
  /** Kazakhstan */
  | 'KZ'
  /** Laos */
  | 'LA'
  /** Lebanon */
  | 'LB'
  /** Saint Lucia */
  | 'LC'
  /** Liechtenstein */
  | 'LI'
  /** Sri Lanka */
  | 'LK'
  /** Liberia */
  | 'LR'
  /** Lesotho */
  | 'LS'
  /** Lithuania */
  | 'LT'
  /** Luxembourg */
  | 'LU'
  /** Latvia */
  | 'LV'
  /** Libya */
  | 'LY'
  /** Morocco */
  | 'MA'
  /** Monaco */
  | 'MC'
  /** Moldova */
  | 'MD'
  /** Montenegro */
  | 'ME'
  /** Saint Martin (French part) */
  | 'MF'
  /** Madagascar */
  | 'MG'
  /** Marshall Islands */
  | 'MH'
  /** North Macedonia */
  | 'MK'
  /** Mali */
  | 'ML'
  /** Myanmar */
  | 'MM'
  /** Mongolia */
  | 'MN'
  /** Macao */
  | 'MO'
  /** Northern Mariana Islands */
  | 'MP'
  /** Martinique */
  | 'MQ'
  /** Mauritania */
  | 'MR'
  /** Montserrat */
  | 'MS'
  /** Malta */
  | 'MT'
  /** Mauritius */
  | 'MU'
  /** Maldives */
  | 'MV'
  /** Malawi */
  | 'MW'
  /** Mexico */
  | 'MX'
  /** Malaysia */
  | 'MY'
  /** Mozambique */
  | 'MZ'
  /** Namibia */
  | 'NA'
  /** New Caledonia */
  | 'NC'
  /** Niger */
  | 'NE'
  /** Norfolk Island */
  | 'NF'
  /** Nigeria */
  | 'NG'
  /** Nicaragua */
  | 'NI'
  /** Netherlands */
  | 'NL'
  /** Norway */
  | 'NO'
  /** Nepal */
  | 'NP'
  /** Nauru */
  | 'NR'
  /** Niue */
  | 'NU'
  /** New Zealand */
  | 'NZ'
  /** Oman */
  | 'OM'
  /** Panama */
  | 'PA'
  /** Peru */
  | 'PE'
  /** French Polynesia */
  | 'PF'
  /** Papua New Guinea */
  | 'PG'
  /** Philippines */
  | 'PH'
  /** Pakistan */
  | 'PK'
  /** Poland */
  | 'PL'
  /** Saint Pierre and Miquelon */
  | 'PM'
  /** Pitcairn Islands */
  | 'PN'
  /** Puerto Rico */
  | 'PR'
  /** Palestine, State of */
  | 'PS'
  /** Portugal */
  | 'PT'
  /** Palau */
  | 'PW'
  /** Paraguay */
  | 'PY'
  /** Qatar */
  | 'QA'
  /** Réunion */
  | 'RE'
  /** Romania */
  | 'RO'
  /** Serbia */
  | 'RS'
  /** Russian Federation */
  | 'RU'
  /** Rwanda */
  | 'RW'
  /** Saudi Arabia */
  | 'SA'
  /** Solomon Islands */
  | 'SB'
  /** Seychelles */
  | 'SC'
  /** Sweden */
  | 'SE'
  /** Singapore */
  | 'SG'
  /** Saint Helena */
  | 'SH'
  /** Slovenia */
  | 'SI'
  /** Svalbard and Jan Mayen */
  | 'SJ'
  /** Slovakia */
  | 'SK'
  /** Sierra Leone */
  | 'SL'
  /** San Marino */
  | 'SM'
  /** Senegal */
  | 'SN'
  /** Somalia */
  | 'SO'
  /** Suriname */
  | 'SR'
  /** Sao Tome and Principe */
  | 'ST'
  /** El Salvador */
  | 'SV'
  /** Sint Maarten (Dutch part) */
  | 'SX'
  /** Swaziland */
  | 'SZ'
  /** Turks and Caicos Islands */
  | 'TC'
  /** Chad */
  | 'TD'
  /** French Southern Territories */
  | 'TF'
  /** Togo */
  | 'TG'
  /** Thailand */
  | 'TH'
  /** Tajikistan */
  | 'TJ'
  /** Tokelau */
  | 'TK'
  /** Timor-Leste */
  | 'TL'
  /** Turkmenistan */
  | 'TM'
  /** Tunisia */
  | 'TN'
  /** Tonga */
  | 'TO'
  /** Turkey */
  | 'TR'
  /** Trinidad and Tobago */
  | 'TT'
  /** Tuvalu */
  | 'TV'
  /** Taiwan */
  | 'TW'
  /** Tanzania */
  | 'TZ'
  /** Ukraine */
  | 'UA'
  /** Uganda */
  | 'UG'
  /** United States Minor Outlying Islands */
  | 'UM'
  /** United States */
  | 'US'
  /** Uruguay */
  | 'UY'
  /** Uzbekistan */
  | 'UZ'
  /** Vatican City State */
  | 'VA'
  /** Saint Vincent and the Grenadines */
  | 'VC'
  /** Venezuela */
  | 'VE'
  /** British Virgin Islands */
  | 'VG'
  /** Virgin Islands (US) */
  | 'VI'
  /** Viet Nam */
  | 'VN'
  /** Vanuatu */
  | 'VU'
  /** Wallis and Futuna */
  | 'WF'
  /** Samoa */
  | 'WS'
  /** Yemen */
  | 'YE'
  /** Mayotte */
  | 'YT'
  /** South Africa */
  | 'ZA'
  /** Zambia */
  | 'ZM'
  /** Zimbabwe */
  | 'ZW';

/** The base request type for the **createOrReplaceUserNote** mutation. This container is used to define the content of the new or updated user note, and the item or order line item for which the user note will be attached. The specified item ID or order line item ID will create a new user note; if a note already exists for a specified value, it will be replaced.  */
export type CreateOrReplaceUserNoteInput = {
  /** The unique identifier of the purchasable item in a single-SKU or multiple-SKU listing for which the user note is being created or updated. If the item is part of a multi-SKU listing, the identifier of the variation is required. */
  itemId: string | number;
  /** The unique identifier of the order line item for which the user note is being created or updated. */
  orderLineItemId?: string | number | null | undefined;
  /**
   * The text content of the user note being created or updated.
   * **Maximum length**: 255 characters
   */
  userNote: string;
};

/** This enumeration type list the three-letter codes that represent currency types used in countries and territories of the world. */
export type CurrencyAlpha3Code =
  /** This three-letter code indicates the currency is the United Arab Emirates Dirham. */
  | 'AED'
  /** 	United Arab Emirates dirham */
  | 'AFN'
  /** 	Afghan afghani */
  | 'ALL'
  /** 	Albanian lek */
  | 'AMD'
  /** 	Armenian dram */
  | 'AOA'
  /** 	Angolan kwanza */
  | 'ARS'
  /** 	Argentine peso */
  | 'AUD'
  /** 	Australian dollar */
  | 'AWG'
  /** 	Aruban florin */
  | 'AZN'
  /** 	Azerbaijani manat */
  | 'BAM'
  /** 	Bosnia and Herzegovina convertible mark */
  | 'BBD'
  /** 	Barbados dollar */
  | 'BDT'
  /** 	Bangladeshi taka */
  | 'BGN'
  /** 	Bulgarian lev */
  | 'BHD'
  /** 	Bahraini dinar */
  | 'BIF'
  /** 	Burundian franc */
  | 'BMD'
  /** 	Bermudian dollar */
  | 'BND'
  /** 	Brunei dollar */
  | 'BOB'
  /** 	Bolivian Mvdol (funds code) */
  | 'BRL'
  /** 	Brazilian real */
  | 'BSD'
  /** 	Bahamian dollar */
  | 'BTN'
  /** 	Bhutanese ngultrum */
  | 'BWP'
  /** 	Botswana pula */
  | 'BYN'
  /** 	Belarusian ruble */
  | 'BZD'
  /** 	Belize dollar */
  | 'CAD'
  /** 	Canadian dollar */
  | 'CDF'
  /** 	WIR euro (complementary currency) */
  | 'CHF'
  /** 	Unidad de Fomento (funds code) */
  | 'CLP'
  /** 	Chilean peso */
  | 'CNY'
  /** 	Renminbi[6] */
  | 'COP'
  /** 	Unidad de Valor Real (UVR) (funds code)[7] */
  | 'CRC'
  /** 	Costa Rican colon */
  | 'CUP'
  /** 	Cuban peso */
  | 'CVE'
  /** 	Cape Verdean escudo */
  | 'CZK'
  /** 	Czech koruna */
  | 'DJF'
  /** 	Djiboutian franc */
  | 'DKK'
  /** 	Danish krone */
  | 'DOP'
  /** 	Dominican peso */
  | 'DZD'
  /** 	Algerian dinar */
  | 'EGP'
  /** 	Egyptian pound */
  | 'ERN'
  /** 	Eritrean nakfa */
  | 'ETB'
  /** 	Ethiopian birr */
  | 'EUR'
  /** 	Euro */
  | 'FJD'
  /** 	Fiji dollar */
  | 'FKP'
  /** 	Faroese Króna */
  | 'GBP'
  /** 	Pound sterling */
  | 'GEL'
  /** 	Georgian lari */
  | 'GHS'
  /** 	Guernsey Pound */
  | 'GIP'
  /** 	Gibraltar pound */
  | 'GMD'
  /** 	Gambian dalasi */
  | 'GNF'
  /** 	Guinean franc */
  | 'GTQ'
  /** 	Guatemalan quetzal */
  | 'GYD'
  /** 	Guyanese dollar */
  | 'HKD'
  /** 	Hong Kong dollar */
  | 'HNL'
  /** 	Honduran lempira */
  | 'HTG'
  /** 	Haitian gourde */
  | 'HUF'
  /** 	Hungarian forint */
  | 'IDR'
  /** 	Indonesian rupiah */
  | 'ILS'
  /** 	Israeli new shekel */
  | 'INR'
  /** 	Isle of Man Pound */
  | 'IQD'
  /** 	Iraqi dinar */
  | 'IRR'
  /** 	Iranian rial */
  | 'ISK'
  /** 	Icelandic króna */
  | 'JMD'
  /** 	Jamaican dollar */
  | 'JOD'
  /** 	Jordanian dinar */
  | 'JPY'
  /** 	Japanese yen */
  | 'KES'
  /** 	Kenyan shilling */
  | 'KGS'
  /** 	Kyrgyzstani som */
  | 'KHR'
  /** 	Kiribati Dollar */
  | 'KMF'
  /** 	North Korean won */
  | 'KRW'
  /** 	South Korean won */
  | 'KWD'
  /** 	Kuwaiti dinar */
  | 'KYD'
  /** 	Cayman Islands dollar */
  | 'KZT'
  /** 	Kazakhstani tenge */
  | 'LAK'
  /** 	Lao kip */
  | 'LBP'
  /** 	Lebanese pound */
  | 'LKR'
  /** 	Sri Lankan rupee */
  | 'LRD'
  /** 	Liberian dollar */
  | 'LSL'
  /** 	Lesotho loti */
  | 'LYD'
  /** 	Libyan dinar */
  | 'MAD'
  /** 	Moroccan dirham */
  | 'MDL'
  /** 	Moldovan leu */
  | 'MGA'
  /** 	Malagasy ariary */
  | 'MKD'
  /** 	Macedonian denar */
  | 'MMK'
  /** 	Myanmar kyat */
  | 'MNT'
  /** 	Mongolian tögrög */
  | 'MOP'
  /** 	Macanese pataca */
  | 'MRU'
  /** 	Mauritanian ouguiya */
  | 'MUR'
  /** 	Mauritian rupee */
  | 'MVR'
  /** 	Maldivian rufiyaa */
  | 'MWK'
  /** 	Malawian kwacha */
  | 'MXN'
  /** 	Mexican Unidad de Inversion (UDI) (funds code) */
  | 'MYR'
  /** 	Malaysian ringgit */
  | 'MZN'
  /** 	Mozambican metical */
  | 'NAD'
  /** 	Namibian dollar */
  | 'NGN'
  /** 	Nigerian naira */
  | 'NIO'
  /** 	Nicaraguan córdoba */
  | 'NOK'
  /** 	Norwegian krone */
  | 'NPR'
  /** 	Nepalese rupee */
  | 'NZD'
  /** 	New Zealand dollar */
  | 'OMR'
  /** 	Omani rial */
  | 'PAB'
  /** 	Panamanian balboa */
  | 'PEN'
  /** 	Peruvian sol */
  | 'PGK'
  /** 	Papua New Guinean kina */
  | 'PHP'
  /** 	Philippine peso[11] */
  | 'PKR'
  /** 	Pakistani rupee */
  | 'PLN'
  /** 	Polish złoty */
  | 'PYG'
  /** 	Paraguayan guaraní */
  | 'QAR'
  /** 	Qatari riyal */
  | 'RON'
  /** 	Romanian leu */
  | 'RSD'
  /** 	Serbian dinar */
  | 'RUB'
  /** 	Russian ruble */
  | 'RWF'
  /** 	Rwandan franc */
  | 'SAR'
  /** 	Saudi riyal */
  | 'SBD'
  /** 	Solomon Islands dollar */
  | 'SCR'
  /** 	Seychelles rupee */
  | 'SDG'
  /** 	Sudanese pound */
  | 'SEK'
  /** 	Swedish krona */
  | 'SGD'
  /** 	Singapore dollar */
  | 'SHP'
  /** 	Saint Helena pound */
  | 'SLE'
  /** 	Sierra Leonean leone (new leone)[12][13][14] */
  | 'SOS'
  /** 	Somalian shilling */
  | 'SRD'
  /** 	Surinamese dollar */
  | 'SSP'
  /** 	South Sudanese pound */
  | 'STN'
  /** 	Salvadoran colón */
  | 'SYP'
  /** 	Syrian pound */
  | 'SZL'
  /** 	Swazi lilangeni */
  | 'THB'
  /** 	Thai baht */
  | 'TJS'
  /** 	Tajikistani somoni */
  | 'TMT'
  /** 	Turkmenistan manat */
  | 'TND'
  /** 	Tunisian dinar */
  | 'TOP'
  /** 	Tongan paʻanga */
  | 'TRY'
  /** 	Turkish lira */
  | 'TTD'
  /** 	Tuvaluan Dollar */
  | 'TWD'
  /** 	New Taiwan dollar */
  | 'TZS'
  /** 	Tanzanian shilling */
  | 'UAH'
  /** 	Ukrainian hryvnia */
  | 'UGX'
  /** 	Ugandan shilling */
  | 'USD'
  /** 	Uruguay Peso en Unidades Indexadas (URUIURUI) (funds code) */
  | 'UYU'
  /** 	Unidad previsional[16] */
  | 'UZS'
  /** 	Venezuelan digital bolívar[17] */
  | 'VES'
  /** 	Venezuelan sovereign bolívar[11] */
  | 'VND'
  /** 	Vietnamese đồng */
  | 'VUV'
  /** 	Vanuatu vatu */
  | 'WST'
  /** 	Arab Accounting Dinar[18] */
  | 'XAF'
  /** 	European Unit of Account 17 (E.U.A.-17) (bond market unit) */
  | 'XCD'
  /** 	Special drawing rights */
  | 'XOF'
  /** 	Palladium (one troy ounce) */
  | 'XPF'
  /** 	No currency */
  | 'YER'
  /** 	Yemeni rial */
  | 'ZAR'
  /** 	South African rand */
  | 'ZMW';

/** This enumerated type contains the reason a custom list operation failed. */
export type CustomListFailureReason =
  /** The specified custom list cannot be found. */
  | 'CUSTOM_LIST_NOT_FOUND';

/** The base request type for the **deleteUserNote** mutation. This type defines the item or order line item for which the user note will be deleted. The input must specify the exact same item ID or order line item ID specified when creating the user note. If not, the mutation will fail.  */
export type DeleteUserNoteInput = {
  /** The unique identifier of the purchasable item in a single-SKU or multiple-SKU listing for which the user note is being deleted. */
  itemId: string | number;
  /** The unique identifier of the order line item for which the user note is being deleted. This field must be used if the user note being deleted is associated with a specific order line item. */
  orderLineItemId?: string | number | null | undefined;
};

/** Input object for `itemBiddingActivity` query. */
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

/** The base request type for the **removeFromWatchList** mutation. */
export type RemoveFromWatchListInput = {
  /**
   * An array of items to be removed from the user's Watchlist.
   * **Note:** This array must contain at least one item.
   */
  itemsToRemove: Array<WatchListEntryToRemove>;
};

/** Optional parameters that define a date range for which user bidding activity is being requested as well as how the returned data are organized. */
export type UserBiddingActivityInput = {
  /**
   * Optional filters used to specify:
   * - The date range for which bidding activity data are returned.
   * - The maximum number of items that can appear on one page of the result set.
   *
   * When this container is omitted, by default the query returns:
   * - A list of items for which the user has placed a bid during the previous 90-day window.
   * - The first 20 results with pagination.
   */
  filter?: BiddingActivityFilter | null | undefined;
};

/** This type is used to specify an array of up to 10 specific user custom Watchlists by their unique identifiers. This can be used to request only a subset of the user's custom lists, rather of retrieving all of them. */
export type UserCustomListFilter = {
  /**
   * An array of custom list identifiers specifying the user custom Watchlists to be retrieved. This array must contain at least one valid list ID, and each ID must correspond to a custom list owned by the authenticated user.
   * **Maximum number of IDs**: 10 per request
   */
  customListIds: Array<string | number>;
};

/** The base request type for the **userCustomLists** query. This container is used to specify input parameters for retrieving the user's custom Watchlists.  */
export type UserCustomListsInput = {
  /** This container can be used to specify up to 10 custom list to retrieve using the **userCustomLists** query. If this field is not provided, all user's custom lists will be returned in the response. */
  filter?: UserCustomListFilter | null | undefined;
};

/** This enumerated type contains the values that specify the eBay marketplaces where registration can be performed. */
export type UserRegistrationMarketplace =
  /** This enumeration value indicates the applicable marketplace is eBay Austria. */
  | 'EBAY_AT'
  /** This enumeration value indicates the applicable marketplace is eBay Australia. */
  | 'EBAY_AU'
  /** This enumeration value indicates the applicable marketplace is eBay Belgium. */
  | 'EBAY_BE'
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
 * The base request type for the **userWatchList** query. This container is used to specify pagination parameters for retrieving a user's default Watchlist.
 * **Note**: All parameters are optional. If not provided, default values will be used.
 */
export type UserWatchListInput = {
  /** This container can be used to specify optional pagination settings that can be used to control page size and navigate through multiple pages of results. If pagination settings are not provided through this container, default pagination parameters will be applied. */
  pagination?: PageInfoInput | null | undefined;
};

/** This enumerated type contains the reason an item failed to be added to a user's Watchlist. */
export type WatchListAddFailureReason =
  /** The item is already in the user's Watchlist. */
  | 'ITEM_ALREADY_WATCHED'
  /** The listing is not part of an active listing and cannot be added to a Watchlist. */
  | 'ITEM_NOT_ACTIVE'
  /** The specified item ID cannot be found. */
  | 'ITEM_NOT_FOUND'
  /** The user's Watchlist is full and no further items can be added at this time. */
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