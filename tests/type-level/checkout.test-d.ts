import {expectTypeOf} from 'expect-type';

import {
  Stripe,
  StripeCheckout,
  StripeCheckoutConfirmResult,
  StripeCheckoutOptions,
  StripeCheckoutSession,
  StripeEmbeddedCheckout,
  StripeEmbeddedCheckoutOptions,
  StripePaymentElement,
} from '../../types';

declare const stripe: Stripe;
declare const checkout: StripeCheckout;

expectTypeOf(stripe.initCheckout).returns.resolves.toEqualTypeOf<
  StripeCheckout
>();
expectTypeOf<StripeCheckoutOptions['fetchClientSecret']>().toEqualTypeOf<
  () => Promise<string>
>();
expectTypeOf(stripe.initCheckout).toBeCallableWith({
  fetchClientSecret: () => Promise.resolve('cs_test_123_secret'),
});
// @ts-expect-error - `fetchClientSecret` must return a promise of a string
stripe.initCheckout({fetchClientSecret: () => 'cs_test_123_secret'});
// @ts-expect-error - `fetchClientSecret` is required
stripe.initCheckout({});

expectTypeOf(checkout.session).returns.toEqualTypeOf<StripeCheckoutSession>();
expectTypeOf<StripeCheckoutSession['lineItems']>().toBeArray();
expectTypeOf<StripeCheckoutSession['email']>().toEqualTypeOf<string | null>();
expectTypeOf<StripeCheckoutSession['livemode']>().toBeBoolean();

// Mutation results are discriminated on `type`.
declare const confirmResult: StripeCheckoutConfirmResult;
if (confirmResult.type === 'success') {
  expectTypeOf(confirmResult.session).toEqualTypeOf<StripeCheckoutSession>();
} else {
  expectTypeOf(confirmResult.error.message).toBeString();
}

expectTypeOf(checkout.confirm).returns.resolves.toEqualTypeOf<
  StripeCheckoutConfirmResult
>();
expectTypeOf(checkout.confirm).toBeCallableWith();
expectTypeOf(checkout.confirm).toBeCallableWith({redirect: 'if_required'});
// @ts-expect-error - `redirect` only accepts known behaviors
checkout.confirm({redirect: 'maybe'});

expectTypeOf(checkout.updateEmail)
  .parameter(0)
  .toBeString();
expectTypeOf(checkout.updateLineItemQuantity)
  .parameter(0)
  .toEqualTypeOf<{lineItem: string; quantity: number}>();
// @ts-expect-error - `quantity` is a number
checkout.updateLineItemQuantity({lineItem: 'li_123', quantity: '2'});

expectTypeOf(
  checkout.getPaymentElement()
).toEqualTypeOf<StripePaymentElement | null>();
expectTypeOf(checkout.createPaymentElement()).toEqualTypeOf<
  StripePaymentElement
>();

checkout.on('change', (session) => {
  expectTypeOf(session).toEqualTypeOf<StripeCheckoutSession>();
});
// @ts-expect-error - `change` is the only supported event
checkout.on('update', () => undefined);

// Embedded Checkout
expectTypeOf(stripe.initEmbeddedCheckout).returns.resolves.toEqualTypeOf<
  StripeEmbeddedCheckout
>();
expectTypeOf<StripeEmbeddedCheckoutOptions['onComplete']>().toMatchTypeOf<
  (() => void) | undefined
>();
