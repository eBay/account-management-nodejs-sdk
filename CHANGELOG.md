# ChangeLog

## 0.2.0 (12/18/2026)

**Breaking changes**
- The following operations changed signature on `FinancesClient`:
| Operation | Previous signature | New signature |
| --- | --- | --- |
| `getPayout` | `getPayout(NonNullable<GetPayoutData["path"]>["payout_Id"] payoutId, NonNullable<GetPayoutData["headers"]>["X-EBAY-C-MARKETPLACE-ID"] xEbayCMarketplaceId, string accessToken, RequestOptions requestOptions)` | `getPayout(NonNullable<GetPayoutData["path"]>["payout_id"] payoutId, NonNullable<GetPayoutData["headers"]>["X-EBAY-C-MARKETPLACE-ID"] xEbayCMarketplaceId, string accessToken, RequestOptions requestOptions)` |
| `getTransfer` | `getTransfer(NonNullable<GetTransferData["path"]>["transfer_Id"] transferId, NonNullable<GetTransferData["headers"]>["X-EBAY-C-MARKETPLACE-ID"] xEbayCMarketplaceId, string accessToken, RequestOptions requestOptions)` | `getTransfer(NonNullable<GetTransferData["path"]>["transfer_id"] transferId, NonNullable<GetTransferData["headers"]>["X-EBAY-C-MARKETPLACE-ID"] xEbayCMarketplaceId, string accessToken, RequestOptions requestOptions)` |

## 0.1.0 (12/16/2026)

- Initial release.
