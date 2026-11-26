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
} from "../../generated/account-v1/client/index.js";
import {
  getCustomPolicies,
  createCustomPolicy,
  getCustomPolicy,
  updateCustomPolicy,
  createFulfillmentPolicy,
  getFulfillmentPolicy,
  updateFulfillmentPolicy,
  deleteFulfillmentPolicy,
  getFulfillmentPolicies,
  getFulfillmentPolicyByName,
  getPaymentPolicies,
  createPaymentPolicy,
  getPaymentPolicy,
  updatePaymentPolicy,
  deletePaymentPolicy,
  getPaymentPolicyByName,
  getPaymentsProgram,
  getPaymentsProgramOnboarding,
  getPrivileges,
  getOptedInPrograms,
  optInToProgram,
  optOutOfProgram,
  getRateTables,
  getReturnPolicies,
  createReturnPolicy,
  getReturnPolicy,
  updateReturnPolicy,
  deleteReturnPolicy,
  getReturnPolicyByName,
  bulkCreateOrReplaceSalesTax,
  getSalesTax,
  createOrReplaceSalesTax,
  deleteSalesTax,
  getSalesTaxes,
  getSubscription,
  getKyc,
  getAdvertisingEligibility,
  type GetCustomPoliciesData,
  type CreateCustomPolicyData,
  type GetCustomPolicyData,
  type UpdateCustomPolicyData,
  type CreateFulfillmentPolicyData,
  type GetFulfillmentPolicyData,
  type UpdateFulfillmentPolicyData,
  type DeleteFulfillmentPolicyData,
  type GetFulfillmentPoliciesData,
  type GetFulfillmentPolicyByNameData,
  type GetPaymentPoliciesData,
  type CreatePaymentPolicyData,
  type GetPaymentPolicyData,
  type UpdatePaymentPolicyData,
  type DeletePaymentPolicyData,
  type GetPaymentPolicyByNameData,
  type GetPaymentsProgramData,
  type GetPaymentsProgramOnboardingData,
  type OptInToProgramData,
  type OptOutOfProgramData,
  type GetRateTablesData,
  type GetReturnPoliciesData,
  type CreateReturnPolicyData,
  type GetReturnPolicyData,
  type UpdateReturnPolicyData,
  type DeleteReturnPolicyData,
  type GetReturnPolicyByNameData,
  type BulkCreateOrReplaceSalesTaxData,
  type GetSalesTaxData,
  type CreateOrReplaceSalesTaxData,
  type DeleteSalesTaxData,
  type GetSalesTaxesData,
  type GetSubscriptionData,
  type GetAdvertisingEligibilityData,
} from "../../generated/account-v1/index.js";

/** Typed account-v1 REST wrapper. One method per operationId over the generated hey-api client. */
export class AccountV1Client extends GeneratedRestClient<HeyApiClient> {
  constructor(config: AccountManagementConfiguration, auth: KiotaAuthProvider) {
    const baseUrl = config.accountV1BaseUrl ?? "https://api.ebay.com/sell/account/v1";
    assertTrustedUrl(baseUrl, config.allowedHosts);
    super(createHeyApiClient(createHeyApiConfig({ baseUrl })), auth, config, baseUrl);
  }

  async getCustomPolicies(
    query?: GetCustomPoliciesData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getCustomPolicies({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async createCustomPolicy(
    body: CreateCustomPolicyData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createCustomPolicy({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getCustomPolicy(
    customPolicyId: NonNullable<GetCustomPolicyData["path"]>["custom_policy_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getCustomPolicy({
        client: this.client,
        throwOnError: true,
        path: { custom_policy_id: customPolicyId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async updateCustomPolicy(
    customPolicyId: NonNullable<UpdateCustomPolicyData["path"]>["custom_policy_id"],
    body: UpdateCustomPolicyData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      updateCustomPolicy({
        client: this.client,
        throwOnError: true,
        path: { custom_policy_id: customPolicyId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async createFulfillmentPolicy(
    body: CreateFulfillmentPolicyData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createFulfillmentPolicy({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getFulfillmentPolicy(
    fulfillmentPolicyId: NonNullable<GetFulfillmentPolicyData["path"]>["fulfillmentPolicyId"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getFulfillmentPolicy({
        client: this.client,
        throwOnError: true,
        path: { fulfillmentPolicyId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async updateFulfillmentPolicy(
    fulfillmentPolicyId: NonNullable<UpdateFulfillmentPolicyData["path"]>["fulfillmentPolicyId"],
    body: UpdateFulfillmentPolicyData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      updateFulfillmentPolicy({
        client: this.client,
        throwOnError: true,
        path: { fulfillmentPolicyId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async deleteFulfillmentPolicy(
    fulfillmentPolicyId: NonNullable<DeleteFulfillmentPolicyData["path"]>["fulfillmentPolicyId"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      deleteFulfillmentPolicy({
        client: this.client,
        throwOnError: true,
        path: { fulfillmentPolicyId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getFulfillmentPolicies(
    query: GetFulfillmentPoliciesData["query"],
    contentLanguage?: NonNullable<GetFulfillmentPoliciesData["headers"]>["Content-Language"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getFulfillmentPolicies({
        client: this.client,
        throwOnError: true,
        query,
        headers: { ...this.headers(accessToken, requestOptions), ...(contentLanguage === undefined ? {} : { "Content-Language": contentLanguage }) },
      })
    );
  }

  async getFulfillmentPolicyByName(
    query: GetFulfillmentPolicyByNameData["query"],
    contentLanguage?: NonNullable<GetFulfillmentPolicyByNameData["headers"]>["Content-Language"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getFulfillmentPolicyByName({
        client: this.client,
        throwOnError: true,
        query,
        headers: { ...this.headers(accessToken, requestOptions), ...(contentLanguage === undefined ? {} : { "Content-Language": contentLanguage }) },
      })
    );
  }

  async getPaymentPolicies(
    query: GetPaymentPoliciesData["query"],
    contentLanguage?: NonNullable<GetPaymentPoliciesData["headers"]>["Content-Language"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getPaymentPolicies({
        client: this.client,
        throwOnError: true,
        query,
        headers: { ...this.headers(accessToken, requestOptions), ...(contentLanguage === undefined ? {} : { "Content-Language": contentLanguage }) },
      })
    );
  }

  async createPaymentPolicy(
    body: CreatePaymentPolicyData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createPaymentPolicy({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getPaymentPolicy(
    paymentPolicyId: NonNullable<GetPaymentPolicyData["path"]>["payment_policy_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getPaymentPolicy({
        client: this.client,
        throwOnError: true,
        path: { payment_policy_id: paymentPolicyId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async updatePaymentPolicy(
    paymentPolicyId: NonNullable<UpdatePaymentPolicyData["path"]>["payment_policy_id"],
    body: UpdatePaymentPolicyData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      updatePaymentPolicy({
        client: this.client,
        throwOnError: true,
        path: { payment_policy_id: paymentPolicyId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async deletePaymentPolicy(
    paymentPolicyId: NonNullable<DeletePaymentPolicyData["path"]>["payment_policy_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      deletePaymentPolicy({
        client: this.client,
        throwOnError: true,
        path: { payment_policy_id: paymentPolicyId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getPaymentPolicyByName(
    query: GetPaymentPolicyByNameData["query"],
    contentLanguage?: NonNullable<GetPaymentPolicyByNameData["headers"]>["Content-Language"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getPaymentPolicyByName({
        client: this.client,
        throwOnError: true,
        query,
        headers: { ...this.headers(accessToken, requestOptions), ...(contentLanguage === undefined ? {} : { "Content-Language": contentLanguage }) },
      })
    );
  }

  async getPaymentsProgram(
    marketplaceId: NonNullable<GetPaymentsProgramData["path"]>["marketplace_id"],
    paymentsProgramType: NonNullable<GetPaymentsProgramData["path"]>["payments_program_type"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getPaymentsProgram({
        client: this.client,
        throwOnError: true,
        path: { marketplace_id: marketplaceId, payments_program_type: paymentsProgramType },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getPaymentsProgramOnboarding(
    marketplaceId: NonNullable<GetPaymentsProgramOnboardingData["path"]>["marketplace_id"],
    paymentsProgramType: NonNullable<GetPaymentsProgramOnboardingData["path"]>["payments_program_type"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getPaymentsProgramOnboarding({
        client: this.client,
        throwOnError: true,
        path: { marketplace_id: marketplaceId, payments_program_type: paymentsProgramType },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getPrivileges(
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getPrivileges({
        client: this.client,
        throwOnError: true,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getOptedInPrograms(
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getOptedInPrograms({
        client: this.client,
        throwOnError: true,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async optInToProgram(
    body: OptInToProgramData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      optInToProgram({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async optOutOfProgram(
    body: OptOutOfProgramData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      optOutOfProgram({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getRateTables(
    query?: GetRateTablesData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getRateTables({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getReturnPolicies(
    query: GetReturnPoliciesData["query"],
    contentLanguage?: NonNullable<GetReturnPoliciesData["headers"]>["Content-Language"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getReturnPolicies({
        client: this.client,
        throwOnError: true,
        query,
        headers: { ...this.headers(accessToken, requestOptions), ...(contentLanguage === undefined ? {} : { "Content-Language": contentLanguage }) },
      })
    );
  }

  async createReturnPolicy(
    body: CreateReturnPolicyData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createReturnPolicy({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getReturnPolicy(
    returnPolicyId: NonNullable<GetReturnPolicyData["path"]>["return_policy_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getReturnPolicy({
        client: this.client,
        throwOnError: true,
        path: { return_policy_id: returnPolicyId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async updateReturnPolicy(
    returnPolicyId: NonNullable<UpdateReturnPolicyData["path"]>["return_policy_id"],
    body: UpdateReturnPolicyData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      updateReturnPolicy({
        client: this.client,
        throwOnError: true,
        path: { return_policy_id: returnPolicyId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async deleteReturnPolicy(
    returnPolicyId: NonNullable<DeleteReturnPolicyData["path"]>["return_policy_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      deleteReturnPolicy({
        client: this.client,
        throwOnError: true,
        path: { return_policy_id: returnPolicyId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getReturnPolicyByName(
    query: GetReturnPolicyByNameData["query"],
    contentLanguage?: NonNullable<GetReturnPolicyByNameData["headers"]>["Content-Language"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getReturnPolicyByName({
        client: this.client,
        throwOnError: true,
        query,
        headers: { ...this.headers(accessToken, requestOptions), ...(contentLanguage === undefined ? {} : { "Content-Language": contentLanguage }) },
      })
    );
  }

  async bulkCreateOrReplaceSalesTax(
    body: BulkCreateOrReplaceSalesTaxData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      bulkCreateOrReplaceSalesTax({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getSalesTax(
    countryCode: NonNullable<GetSalesTaxData["path"]>["countryCode"],
    jurisdictionId: NonNullable<GetSalesTaxData["path"]>["jurisdictionId"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getSalesTax({
        client: this.client,
        throwOnError: true,
        path: { countryCode, jurisdictionId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async createOrReplaceSalesTax(
    countryCode: NonNullable<CreateOrReplaceSalesTaxData["path"]>["countryCode"],
    jurisdictionId: NonNullable<CreateOrReplaceSalesTaxData["path"]>["jurisdictionId"],
    body: CreateOrReplaceSalesTaxData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createOrReplaceSalesTax({
        client: this.client,
        throwOnError: true,
        path: { countryCode, jurisdictionId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async deleteSalesTax(
    countryCode: NonNullable<DeleteSalesTaxData["path"]>["countryCode"],
    jurisdictionId: NonNullable<DeleteSalesTaxData["path"]>["jurisdictionId"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      deleteSalesTax({
        client: this.client,
        throwOnError: true,
        path: { countryCode, jurisdictionId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getSalesTaxes(
    query: GetSalesTaxesData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getSalesTaxes({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getSubscription(
    query?: GetSubscriptionData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getSubscription({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getKYC(
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getKyc({
        client: this.client,
        throwOnError: true,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getAdvertisingEligibility(
    xEbayCMarketplaceId: NonNullable<GetAdvertisingEligibilityData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    query?: GetAdvertisingEligibilityData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getAdvertisingEligibility({
        client: this.client,
        throwOnError: true,
        query,
        headers: { ...this.headers(accessToken, requestOptions), "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId },
      })
    );
  }
}
