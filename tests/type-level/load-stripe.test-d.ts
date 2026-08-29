import {expectTypeOf} from 'expect-type';

import {loadStripe} from '../../src/index';
import {loadStripe as loadStripePure} from '../../src/pure';
import {Stripe, StripeConstructorOptions} from '../../types';

expectTypeOf(loadStripe)
  .parameter(0)
  .toEqualTypeOf<string>();

expectTypeOf(loadStripe)
  .parameter(1)
  .toEqualTypeOf<StripeConstructorOptions | undefined>();

expectTypeOf(loadStripe).returns.toEqualTypeOf<Promise<Stripe | null>>();

// `loadStripe` resolves to `null` when called server side, so consumers must
// narrow before using the result.
expectTypeOf(loadStripe('pk_test_123')).resolves.toEqualTypeOf<Stripe | null>();
expectTypeOf(
  loadStripe('pk_test_123', {stripeAccount: 'acct_123'})
).resolves.not.toEqualTypeOf<Stripe>();

expectTypeOf(loadStripe).toBeCallableWith('pk_test_123');
expectTypeOf(loadStripe).toBeCallableWith('pk_test_123', {
  apiVersion: '2020-08-27',
  locale: 'de',
});

// The publishable key is required and must be a string.
// @ts-expect-error - the publishable key is required
expectTypeOf(loadStripe).toBeCallableWith();
// @ts-expect-error - the publishable key must be a string
expectTypeOf(loadStripe).toBeCallableWith(123);
// @ts-expect-error - unknown constructor options are rejected
expectTypeOf(loadStripe).toBeCallableWith('pk_test_123', {notAnOption: true});

// `pure` exposes the same loader plus `setLoadParameters`.
expectTypeOf(loadStripePure).toMatchTypeOf<typeof loadStripe>();
expectTypeOf(loadStripePure.setLoadParameters).toEqualTypeOf<
  (params: {advancedFraudSignals: boolean}) => void
>();
expectTypeOf(loadStripePure.setLoadParameters).toBeCallableWith({
  advancedFraudSignals: false,
});
// @ts-expect-error - `advancedFraudSignals` is required
expectTypeOf(loadStripePure.setLoadParameters).toBeCallableWith({});
expectTypeOf(loadStripePure.setLoadParameters).toBeCallableWith({
  // @ts-expect-error - `advancedFraudSignals` must be a boolean
  advancedFraudSignals: 'false',
});
