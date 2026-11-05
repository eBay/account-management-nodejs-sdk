# Account Management Node.js SDK

TypeScript client for the eBay Sell Account and Finances APIs, including GraphQL operations used by the account pilot.

## Requirements

- Node.js 18 or later
- An eBay user access token for the APIs you call

## Installation

From a checkout of this repository:

```bash
npm install
npm run build
```

## Usage

```typescript
import { AccountManagementClient } from "@ebay/account-management-nodejs-sdk";

const client = new AccountManagementClient({
  accessToken: process.env.EBAY_ACCESS_TOKEN,
});
```

The facade exposes `client.accountV1`, `client.accountV2`, `client.finances`, `client.graphql`. Pass the token at runtime. Do not commit it.

## Support

Questions and defects can be reported through this repository's issue tracker.

## License

This project is licensed under the Apache License, Version 2.0. See [LICENSE](LICENSE).
