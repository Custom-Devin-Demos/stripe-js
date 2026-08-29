import {expectTypeOf} from 'expect-type';

import {
  PaymentIntentConfirmParams,
  PaymentMethod,
  PaymentRequest,
  RadarSessionPayload,
  StripeCardElement,
  StripeError,
  StripePaymentElement,
} from '../../types';

// Event handler return values are `unknown`, not `any`, so a handler's result
// can never silently leak `any` into consumer code.
type CardChangeHandler = Parameters<StripeCardElement['on']>[1];
expectTypeOf<ReturnType<CardChangeHandler>>().toBeUnknown();

type PaymentBlurHandler = Parameters<StripePaymentElement['on']>[1];
expectTypeOf<ReturnType<PaymentBlurHandler>>().toBeUnknown();

type PaymentRequestHandler = Parameters<PaymentRequest['on']>[1];
expectTypeOf<PaymentRequestHandler>().toBeFunction();
expectTypeOf<
  ReturnType<Extract<PaymentRequestHandler, (...args: never) => unknown>>
>().toBeUnknown();

// Loosely typed payloads are index signatures of `unknown`, not `any`.
expectTypeOf<
  Exclude<RadarSessionPayload['radarSession'], undefined>
>().toEqualTypeOf<Record<string, unknown>>();
expectTypeOf<
  Exclude<PaymentIntentConfirmParams['mandate_data'], undefined>
>().toEqualTypeOf<{[k: string]: unknown}>();
expectTypeOf<
  Exclude<PaymentMethod['card'], undefined>['wallet']
>().toEqualTypeOf<{[k: string]: unknown} | null>();

expectTypeOf<StripeError>().not.toBeAny();
expectTypeOf<PaymentMethod>().not.toBeAny();
expectTypeOf<StripeError['message']>().toEqualTypeOf<string | undefined>();
