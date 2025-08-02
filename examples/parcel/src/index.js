import {loadStripe} from '@stripe/stripe-js';

import './styles.css';

(async () => {
  // setup DOM
  const rootNode = document.getElementById('root');
  const form = document.createElement('form');
  const paymentWrapper = document.getElementById('payment-element');
  const button = document.createElement('button');
  button.innerText = 'Pay';
  form.appendChild(button);
  rootNode.appendChild(form);

  // setup Stripe.js and Elements
  const stripe = await loadStripe('pk_test_TYooMQauvdEDq54NiTphI7jx');
  const elements = stripe.elements({
    appearance: {
      labels: 'above',
      theme: 'stripe',
    },
  });

  const paymentElement = elements.create('payment', {
    fields: {
      billingDetails: {
        name: 'auto',
        email: 'auto',
        phone: 'auto',
        address: {
          country: 'auto',
          postalCode: 'auto',
          line1: 'auto',
          line2: 'auto',
          city: 'auto',
          state: 'auto',
        },
      },
    },
  });
  paymentElement.mount(paymentWrapper);

  // handle form submit
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const {error} = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: window.location.href,
      },
    });
    if (error) {
      console.log('[Error]', error);
    } else {
      console.log('[PaymentIntent]', 'Payment succeeded');
    }
  });
})();
