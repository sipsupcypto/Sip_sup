# Sip Sup Security Specification

## 1. Data Invariants
1. **Default-Deny Baseline**: Every unspecified Firestore path denies all reads and writes.
2. **Owner RBAC**: Only verified `syednaqeeb78601@gmail.com` (`email_verified == true`) or a verified UID present in `/admins/{uid}` holds admin privileges (`isAdmin()`).
3. **Catalog Purity & Authority**: `/products/{productId}` and `/storeSettings/{settingId}` are publicly readable, but only `isAdmin()` may create, update, or delete them.
4. **PII Isolation**: Customer shipping details (full name, phone number, email, street address) live exclusively in `/orders/{orderId}`. Guests cannot `get` or `list` `/orders`. Public lookup occurs strictly via exact-ID `get` on `/orderTracking/{orderId}`, which contains zero PII and disallows `list`.
5. **Atomic Order Creation**: Creating `/orderTracking/{orderId}` requires `existsAfter(/databases/$(database)/documents/orders/$(orderId))` in the same batch and locks `stage == 'confirmed'`.
6. **Review Integrity**: Reviews require verified authentication (`email_verified == true`), matching `authorUid == request.auth.uid`, valid rating (`1..5`), and `createdAt == request.time`. Only `isAdmin()` may delete reviews.
7. **ID & Boundary Hardening**: All document IDs match `^[a-zA-Z0-9_\-]+$` (`<= 128` chars), and every string and list field enforces strict size/count bounds.

## 2. The "Dirty Dozen" Attack Payloads
1. **Email Spoofing**: `auth = { email: 'syednaqeeb78601@gmail.com', email_verified: false }` attempts `DELETE /products/shoe-essential-court` -> `PERMISSION_DENIED`.
2. **Self-Assigned Admin**: Authenticated non-owner writes `admins/{uid}` with `{ role: 'owner' }` -> `PERMISSION_DENIED`.
3. **Shadow Field on Product**: Admin writes `/products/p1` with extra field `isFree: true` -> `PERMISSION_DENIED`.
4. **Invalid Category**: Admin writes `/products/p2` with `category: 'bags'` -> `PERMISSION_DENIED`.
5. **Negative Price**: Admin updates `/products/shoe-essential-court` with `price: -500` -> `PERMISSION_DENIED`.
6. **PII Scrape Attempt**: Unauthenticated or non-owner user runs `LIST /orders` -> `PERMISSION_DENIED`.
7. **Foreign Order Read**: Non-owner user runs `GET /orders/SS-1042` -> `PERMISSION_DENIED`.
8. **Order Stage Jump on Create**: Buyer creates `/orders/SS-9001` with `stage: 'delivered'` -> `PERMISSION_DENIED`.
9. **Orphaned Tracking Doc**: Client creates `/orderTracking/SS-9999` without matching `/orders/SS-9999` batch write -> `PERMISSION_DENIED`.
10. **Tracking Enumeration**: Unauthenticated user runs `LIST /orderTracking` -> `PERMISSION_DENIED`.
11. **Review Author Spoofing**: User A creates `/reviews/r1` with `authorUid: 'userB'` -> `PERMISSION_DENIED`.
12. **Timestamp Forgery / ID Poisoning**: Client writes `/reviews/'a'.repeat(300)` or sets `createdAt` to a past client timestamp -> `PERMISSION_DENIED`.
