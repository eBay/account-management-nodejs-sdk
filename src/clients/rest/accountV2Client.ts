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

import { GeneratedRestClient } from "./generatedRestClient.js";
import { assertTrustedUrl } from "../../configuration/allowedHosts.js";
import type { KiotaAuthProvider } from "../../configuration/kiotaAuthProvider.js";
import type { RequestOptions } from "../../configuration/requestOptions.js";
import type { AccountManagementConfiguration } from "../../configuration/accountManagementConfiguration.js";
import {
  createClient as createHeyApiClient,
  createConfig as createHeyApiConfig,
  type Client as HeyApiClient,
} from "../../generated/account-v2/client/index.js";
import {
  getRateTable,
  updateShippingCost,
  getPayoutSettings,
  updatePayoutPercentage,
  createCalculatedShippingRules,
  createFlatShippingRules,
  createPromotionalShippingRule,
  getCombinedShippingRules,
  updateCalculatedShippingRules,
  updateCombinedPayments,
  updateFlatShippingRules,
  updatePromotionalShippingRule,
  getUserPreferences,
  setUserPreferences,
  type GetRateTableData,
  type UpdateShippingCostData,
  type UpdatePayoutPercentageData,
  type CreateCalculatedShippingRulesData,
  type CreateFlatShippingRulesData,
  type CreatePromotionalShippingRuleData,
  type GetCombinedShippingRulesData,
  type UpdateCalculatedShippingRulesData,
  type UpdateCombinedPaymentsData,
  type UpdateFlatShippingRulesData,
  type UpdatePromotionalShippingRuleData,
  type GetUserPreferencesData,
  type SetUserPreferencesData,
} from "../../generated/account-v2/index.js";

/** Typed account-v2 REST wrapper. One method per operationId over the generated hey-api client. */
export class AccountV2Client extends GeneratedRestClient<HeyApiClient> {
  constructor(config: AccountManagementConfiguration, auth: KiotaAuthProvider) {
    const baseUrl = config.accountV2BaseUrl ?? "https://api.ebay.com/sell/account/v2";
    assertTrustedUrl(baseUrl, config.allowedHosts);
    super(createHeyApiClient(createHeyApiConfig({ baseUrl })), auth, config, baseUrl);
  }

  async getRateTable(
    rateTableId: NonNullable<GetRateTableData["path"]>["rate_table_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getRateTable({
        client: this.client,
        throwOnError: true,
        path: { rate_table_id: rateTableId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async updateShippingCost(
    rateTableId: NonNullable<UpdateShippingCostData["path"]>["rate_table_id"],
    body: UpdateShippingCostData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      updateShippingCost({
        client: this.client,
        throwOnError: true,
        path: { rate_table_id: rateTableId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getPayoutSettings(
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getPayoutSettings({
        client: this.client,
        throwOnError: true,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async updatePayoutPercentage(
    body: UpdatePayoutPercentageData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      updatePayoutPercentage({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async createCalculatedShippingRules(
    body: CreateCalculatedShippingRulesData["body"],
    xEbayCMarketplaceId: NonNullable<CreateCalculatedShippingRulesData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createCalculatedShippingRules({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json", "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId },
      })
    );
  }

  async createFlatShippingRules(
    body: CreateFlatShippingRulesData["body"],
    xEbayCMarketplaceId: NonNullable<CreateFlatShippingRulesData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createFlatShippingRules({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json", "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId },
      })
    );
  }

  async createPromotionalShippingRule(
    body: CreatePromotionalShippingRuleData["body"],
    xEbayCMarketplaceId: NonNullable<CreatePromotionalShippingRuleData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createPromotionalShippingRule({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json", "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId },
      })
    );
  }

  async getCombinedShippingRules(
    xEbayCMarketplaceId: NonNullable<GetCombinedShippingRulesData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getCombinedShippingRules({
        client: this.client,
        throwOnError: true,
        headers: { ...this.headers(accessToken, requestOptions), "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId },
      })
    );
  }

  async updateCalculatedShippingRules(
    body: UpdateCalculatedShippingRulesData["body"],
    xEbayCMarketplaceId: NonNullable<UpdateCalculatedShippingRulesData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      updateCalculatedShippingRules({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json", "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId },
      })
    );
  }

  async updateCombinedPayments(
    body: UpdateCombinedPaymentsData["body"],
    xEbayCMarketplaceId: NonNullable<UpdateCombinedPaymentsData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      updateCombinedPayments({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json", "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId },
      })
    );
  }

  async updateFlatShippingRules(
    body: UpdateFlatShippingRulesData["body"],
    xEbayCMarketplaceId: NonNullable<UpdateFlatShippingRulesData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      updateFlatShippingRules({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json", "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId },
      })
    );
  }

  async updatePromotionalShippingRule(
    body: UpdatePromotionalShippingRuleData["body"],
    xEbayCMarketplaceId: NonNullable<UpdatePromotionalShippingRuleData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      updatePromotionalShippingRule({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json", "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId },
      })
    );
  }

  async getUserPreferences(
    xEbayCMarketplaceId: NonNullable<GetUserPreferencesData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    query?: GetUserPreferencesData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getUserPreferences({
        client: this.client,
        throwOnError: true,
        query,
        headers: { ...this.headers(accessToken, requestOptions), "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId },
      })
    );
  }

  async setUserPreferences(
    body: SetUserPreferencesData["body"],
    xEbayCMarketplaceId: NonNullable<SetUserPreferencesData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      setUserPreferences({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json", "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId },
      })
    );
  }
}
