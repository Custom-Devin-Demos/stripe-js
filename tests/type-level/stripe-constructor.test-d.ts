import {expectTypeOf} from 'expect-type';

import {
  PaymentIntentResult,
  SetupIntentResult,
  Stripe,
  StripeConstructor,
  StripeConstructorOptions,
  StripeElementLocale,
} from '../../types';

declare const stripeConstructor: StripeConstructor;
declare const stripe: Stripe;

expectTypeOf(stripeConstructor).returns.toEqualTypeOf<Stripe>();
expectTypeOf(stripeConstructor).toBeCallableWith('pk_test_123');
expectTypeOf(stripeConstructor).toBeCallableWith('pk_test_123', {
  stripeAccount: 'acct_123',
  apiVersion: '2020-08-27',
  betas: ['a_beta'],
  locale: 'en-GB',
  developerTools: {assistant: {enabled: true}},
});

expectTypeOf(stripeConstructor).toBeCallableWith('pk_test_123', {
  // @ts-expect-error - `betas` is a list of strings
  betas: 'beta',
});

expectTypeOf<StripeConstructorOptions['locale']>().toMatchTypeOf<
  StripeElementLocale | undefined
>();
expectTypeOf<StripeConstructorOptions['stripeAccount']>().toEqualTypeOf<
  string | undefined
>();
expectTypeOf<StripeConstructorOptions['betas']>().toEqualTypeOf<
  string[] | undefined
>();

// Every constructor option is optional.
expectTypeOf<Required<StripeConstructorOptions>>().not.toEqualTypeOf<
  StripeConstructorOptions
>();
expectTypeOf<{}>().toMatchTypeOf<StripeConstructorOptions>();

// Confirmation results are discriminated unions: reading `paymentIntent`
// without narrowing must not be assumed to be defined.
expectTypeOf<PaymentIntentResult['paymentIntent']>().toMatchTypeOf<
  undefined | {id: string}
>();
expectTypeOf<SetupIntentResult['setupIntent']>().toMatchTypeOf<
  undefined | {id: string}
>();

declare const paymentIntentResult: PaymentIntentResult;
if (paymentIntentResult.error) {
  expectTypeOf(paymentIntentResult.paymentIntent).toEqualTypeOf<undefined>();
} else {
  expectTypeOf(paymentIntentResult.paymentIntent).not.toBeUndefined();
  expectTypeOf(paymentIntentResult.paymentIntent.status).toBeString();
}

expectTypeOf(stripe.confirmPayment).returns.resolves.toMatchTypeOf<
  PaymentIntentResult | {error: {message?: string}}
>();

expectTypeOf(stripe.createPaymentMethod).toBeFunction();
expectTypeOf(stripe.retrievePaymentIntent).returns.resolves.toEqualTypeOf<
  PaymentIntentResult
>();
expectTypeOf(stripe.retrieveSetupIntent).returns.resolves.toEqualTypeOf<
  SetupIntentResult
>();

// `registerAppInfo` and other methods stay strongly typed.
expectTypeOf(stripe.registerAppInfo).toBeCallableWith({name: 'my-app'});
// @ts-expect-error - `name` is required
expectTypeOf(stripe.registerAppInfo).toBeCallableWith({version: '1.0.0'});
