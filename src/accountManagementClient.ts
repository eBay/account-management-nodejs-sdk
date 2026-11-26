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

import { assertTrustedUrl } from "./configuration/allowedHosts.js";
import { AccountV1Client, AccountV2Client, FinancesClient } from "./clients/rest/index.js";
import { KiotaAuthProvider } from "./configuration/kiotaAuthProvider.js";
import { RequestOptions } from "./configuration/requestOptions.js";
import type { AccountManagementConfiguration } from "./configuration/accountManagementConfiguration.js";
import { DynamicGraphQLClient } from "./clients/graphql/dynamicGraphQLClient.js";
import { EBayGraphQLClient } from "./clients/graphql/eBayGraphQLClient.js";

const DEFAULT_CONFIG: Required<AccountManagementConfiguration> = {
  accessToken: "",
  allowedHosts: [],
  defaultRequestOptions: new RequestOptions(),
  accountV1BaseUrl: "https://api.ebay.com/sell/account/v1",
  accountV2BaseUrl: "https://api.ebay.com/sell/account/v2",
  financesBaseUrl: "https://apiz.ebay.com/sell/finances/v1",
  graphQLBaseUrl: "https://api.ebay.com/graphql",
};

/** Main facade for the Account Management SDK. */
export class AccountManagementClient {
  readonly accountV1: AccountV1Client;
  readonly accountV2: AccountV2Client;
  readonly finances: FinancesClient;
  readonly graphql: EBayGraphQLClient;

  constructor(config?: AccountManagementConfiguration) {
    const { accessToken: providedToken, ...configWithoutToken } = config ?? {};
    const merged: Required<AccountManagementConfiguration> = {
      ...DEFAULT_CONFIG,
      ...configWithoutToken,
    };
    Object.defineProperty(merged, "accessToken", {
      value: providedToken ?? "",
      enumerable: false,
      writable: true,
      configurable: true,
    });
    Object.defineProperty(merged, "toJSON", {
      enumerable: false,
      value: () => {
        const safe: Record<string, unknown> = {};
        for (const key of Object.keys(merged)) {
          if (key !== "accessToken") {
            safe[key] = merged[key as keyof typeof merged];
          }
        }
        return safe;
      },
    });
    assertTrustedUrl(merged.accountV1BaseUrl, merged.allowedHosts);
    assertTrustedUrl(merged.accountV2BaseUrl, merged.allowedHosts);
    assertTrustedUrl(merged.financesBaseUrl, merged.allowedHosts);
    assertTrustedUrl(merged.graphQLBaseUrl, merged.allowedHosts);
    const auth = new KiotaAuthProvider(merged);
    this.accountV1 = new AccountV1Client(merged, auth);
    this.accountV2 = new AccountV2Client(merged, auth);
    this.finances = new FinancesClient(merged, auth);
    this.graphql = new EBayGraphQLClient(new DynamicGraphQLClient(merged), merged);
  }
}
