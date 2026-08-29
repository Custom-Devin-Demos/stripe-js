import {expectTypeOf} from 'expect-type';

import {
  Stripe,
  StripeAddressElement,
  StripeCardElement,
  StripeCardElementChangeEvent,
  StripeElements,
  StripeElementsOptionsClientSecret,
  StripeElementsOptionsMode,
  StripeError,
  StripeExpressCheckoutElement,
  StripePaymentElement,
} from '../../types';

declare const stripe: Stripe;
declare const elements: StripeElements;

expectTypeOf(stripe.elements).toBeCallableWith();
expectTypeOf(stripe.elements).returns.toEqualTypeOf<StripeElements>();

// An Elements group is created either from a client secret or in `mode`,
// never both.
expectTypeOf<StripeElementsOptionsClientSecret['mode']>().toEqualTypeOf<
  undefined
>();
expectTypeOf<StripeElementsOptionsMode['mode']>().toEqualTypeOf<
  'payment' | 'setup' | 'subscription' | undefined
>();
expectTypeOf(stripe.elements({clientSecret: 'pi_123_secret'})).toEqualTypeOf<
  StripeElements
>();
expectTypeOf(
  stripe.elements({mode: 'payment', currency: 'usd', amount: 1099})
).toEqualTypeOf<StripeElements>();
// @ts-expect-error - `mode` and `clientSecret` are mutually exclusive
stripe.elements({clientSecret: 'pi_123_secret', mode: 'payment'});
// @ts-expect-error - `amount` is a number
stripe.elements({mode: 'payment', amount: '1099'});

// `create` is discriminated on the element type.
expectTypeOf(elements.create('payment')).toEqualTypeOf<StripePaymentElement>();
expectTypeOf(elements.create('card')).toEqualTypeOf<StripeCardElement>();
expectTypeOf(elements.create('address', {mode: 'billing'})).toEqualTypeOf<
  StripeAddressElement
>();
expectTypeOf(elements.create('expressCheckout')).toEqualTypeOf<
  StripeExpressCheckoutElement
>();

// @ts-expect-error - `address` requires options
elements.create('address');
// @ts-expect-error - not a known element type
elements.create('notAnElement');
// @ts-expect-error - `hidePostalCode` is a boolean
elements.create('card', {hidePostalCode: 'yes'});

// `getElement` can always return `null`.
expectTypeOf(
  elements.getElement('payment')
).toEqualTypeOf<StripePaymentElement | null>();
expectTypeOf(
  elements.getElement('card')
).toEqualTypeOf<StripeCardElement | null>();

expectTypeOf(elements.submit).returns.resolves.toEqualTypeOf<
  | {error?: StripeError; selectedPaymentMethod?: undefined}
  | {selectedPaymentMethod: string; error?: undefined}
>();
expectTypeOf(elements.fetchUpdates).returns.resolves.toMatchTypeOf<{
  error?: {message: string};
}>();

// Element instances expose the shared lifecycle methods.
declare const cardElement: StripeCardElement;
expectTypeOf(cardElement.mount).toBeCallableWith('#card');
expectTypeOf(cardElement.mount).toBeCallableWith(document.body);
expectTypeOf(cardElement.destroy).returns.toBeVoid();
// @ts-expect-error - `mount` takes a selector or an element
cardElement.mount(1);

// Change events are precisely typed per element.
cardElement.on('change', (event) => {
  expectTypeOf(event).toEqualTypeOf<StripeCardElementChangeEvent>();
  expectTypeOf(event.elementType).toEqualTypeOf<'card'>();
  expectTypeOf(event.complete).toBeBoolean();
  expectTypeOf(event.error).toMatchTypeOf<undefined | {message: string}>();
});

// @ts-expect-error - `blur` events do not carry a `value`
cardElement.on('blur', (event: {value: string}) => event);
