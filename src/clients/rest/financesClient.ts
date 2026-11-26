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
} from "../../generated/finances/client/index.js";
import {
  getOrderEarnings,
  getOrderEarningsById,
  getOrderEarningsSummary,
  getPayout,
  getPayouts,
  getPayoutSummary,
  getSellerFundsSummary,
  getTransactions,
  getTransactionSummary,
  getTransfer,
  getBillingActivities,
  type GetOrderEarningsData,
  type GetOrderEarningsByIdData,
  type GetOrderEarningsSummaryData,
  type GetPayoutData,
  type GetPayoutsData,
  type GetPayoutSummaryData,
  type GetSellerFundsSummaryData,
  type GetTransactionsData,
  type GetTransactionSummaryData,
  type GetTransferData,
  type GetBillingActivitiesData,
} from "../../generated/finances/index.js";

/** Typed finances REST wrapper. One method per operationId over the generated hey-api client. */
export class FinancesClient extends GeneratedRestClient<HeyApiClient> {
  constructor(config: AccountManagementConfiguration, auth: KiotaAuthProvider) {
    const baseUrl = config.financesBaseUrl ?? "https://apiz.ebay.com/sell/finances/v1";
    assertTrustedUrl(baseUrl, config.allowedHosts);
    super(createHeyApiClient(createHeyApiConfig({ baseUrl })), auth, config, baseUrl);
  }

  async getOrderEarnings(
    xEbayCMarketplaceId: NonNullable<GetOrderEarningsData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    query?: GetOrderEarningsData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getOrderEarnings({
        client: this.client,
        throwOnError: true,
        query,
        headers: { ...this.headers(accessToken, requestOptions), "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId },
      })
    );
  }

  async getOrderEarningsById(
    orderId: NonNullable<GetOrderEarningsByIdData["path"]>["order_id"],
    xEbayCMarketplaceId: NonNullable<GetOrderEarningsByIdData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getOrderEarningsById({
        client: this.client,
        throwOnError: true,
        path: { order_id: orderId },
        headers: { ...this.headers(accessToken, requestOptions), "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId },
      })
    );
  }

  async getOrderEarningsSummary(
    xEbayCMarketplaceId: NonNullable<GetOrderEarningsSummaryData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    query?: GetOrderEarningsSummaryData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getOrderEarningsSummary({
        client: this.client,
        throwOnError: true,
        query,
        headers: { ...this.headers(accessToken, requestOptions), "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId },
      })
    );
  }

  async getPayout(
    payoutId: NonNullable<GetPayoutData["path"]>["payout_Id"],
    xEbayCMarketplaceId: NonNullable<GetPayoutData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getPayout({
        client: this.client,
        throwOnError: true,
        path: { payout_Id: payoutId },
        headers: { ...this.headers(accessToken, requestOptions), "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId },
      })
    );
  }

  async getPayouts(
    xEbayCMarketplaceId: NonNullable<GetPayoutsData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    query?: GetPayoutsData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getPayouts({
        client: this.client,
        throwOnError: true,
        query,
        headers: { ...this.headers(accessToken, requestOptions), "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId },
      })
    );
  }

  async getPayoutSummary(
    xEbayCMarketplaceId: NonNullable<GetPayoutSummaryData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    query?: GetPayoutSummaryData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getPayoutSummary({
        client: this.client,
        throwOnError: true,
        query,
        headers: { ...this.headers(accessToken, requestOptions), "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId },
      })
    );
  }

  async getSellerFundsSummary(
    xEbayCMarketplaceId: NonNullable<GetSellerFundsSummaryData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getSellerFundsSummary({
        client: this.client,
        throwOnError: true,
        headers: { ...this.headers(accessToken, requestOptions), "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId },
      })
    );
  }

  async getTransactions(
    xEbayCMarketplaceId: NonNullable<GetTransactionsData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    query?: GetTransactionsData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getTransactions({
        client: this.client,
        throwOnError: true,
        query,
        headers: { ...this.headers(accessToken, requestOptions), "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId },
      })
    );
  }

  async getTransactionSummary(
    xEbayCMarketplaceId: NonNullable<GetTransactionSummaryData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    query: GetTransactionSummaryData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getTransactionSummary({
        client: this.client,
        throwOnError: true,
        query,
        headers: { ...this.headers(accessToken, requestOptions), "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId },
      })
    );
  }

  async getTransfer(
    transferId: NonNullable<GetTransferData["path"]>["transfer_Id"],
    xEbayCMarketplaceId: NonNullable<GetTransferData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getTransfer({
        client: this.client,
        throwOnError: true,
        path: { transfer_Id: transferId },
        headers: { ...this.headers(accessToken, requestOptions), "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId },
      })
    );
  }

  async getBillingActivities(
    acceptLanguage?: NonNullable<GetBillingActivitiesData["headers"]>["Accept-Language"],
    query?: GetBillingActivitiesData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getBillingActivities({
        client: this.client,
        throwOnError: true,
        query,
        headers: { ...this.headers(accessToken, requestOptions), ...(acceptLanguage === undefined ? {} : { "Accept-Language": acceptLanguage }) },
      })
    );
  }
}
