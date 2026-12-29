/**
 * Security Rules Verification Spec for Sip Sup ("Dirty Dozen" Payloads)
 *
 * Run against the Firestore emulator with @firebase/rules-unit-testing to verify
 * every negative test returns PERMISSION_DENIED.
 */

export const DIRTY_DOZEN_TESTS = [
  {
    id: 1,
    name: 'Email spoofing without email_verified',
    auth: { uid: 'spoof-1', email: 'syednaqeeb78601@gmail.com', email_verified: false },
    op: 'DELETE /products/shoe-essential-court',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Self-assigned owner role in /admins',
    auth: { uid: 'attacker', email: 'attacker@example.com', email_verified: true },
    op: 'CREATE /admins/attacker { email, role: "owner" }',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Shadow field on product create',
    auth: { uid: 'owner', email: 'syednaqeeb78601@gmail.com', email_verified: true },
    op: 'CREATE /products/test-1 { ...validProduct, isFree: true }',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Disallowed category outside shoes|watches',
    auth: { uid: 'owner', email: 'syednaqeeb78601@gmail.com', email_verified: true },
    op: 'CREATE /products/test-bag { ...validProduct, category: "bags" }',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Negative product price',
    auth: { uid: 'owner', email: 'syednaqeeb78601@gmail.com', email_verified: true },
    op: 'UPDATE /products/shoe-essential-court { price: -500 }',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Anonymous scrape of customer orders',
    auth: null,
    op: 'LIST /orders',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Non-owner reading another customer order PII',
    auth: { uid: 'other-user', email: 'other@example.com', email_verified: true },
    op: 'GET /orders/SS-1042',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Order stage jump to delivered on create',
    auth: null,
    op: 'CREATE /orders/SS-9001 { ...validOrder, stage: "delivered" }',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Orphaned orderTracking record without atomic order',
    auth: null,
    op: 'CREATE /orderTracking/SS-9999 { ...validTracking }',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Enumeration of orderTracking collection',
    auth: null,
    op: 'LIST /orderTracking',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Review authorUid spoofing',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    op: 'CREATE /reviews/r1 { ...validReview, authorUid: "userB" }',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Oversized document ID poisoning (>128 chars)',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    op: 'CREATE /reviews/' + 'a'.repeat(200),
    expected: 'PERMISSION_DENIED',
  },
];
