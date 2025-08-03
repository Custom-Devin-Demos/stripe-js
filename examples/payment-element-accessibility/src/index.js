import {loadStripe} from '@stripe/stripe-js';

(async () => {
  // setup DOM
  const rootNode = document.getElementById('root');
  const form = document.createElement('form');
  const paymentWrapper = document.createElement('div');
  const button = document.createElement('button');
  button.innerText = 'Pay';
  form.appendChild(paymentWrapper);
  form.appendChild(button);
  rootNode.appendChild(form);

  const stripe = await loadStripe('pk_test_TYooMQauvdEDq54NiTphI7jx');

  const elements = stripe.elements({
    mode: 'payment',
    currency: 'usd',
    amount: 1099,
    appearance: {
      labels: 'above', // Ensures labels appear above form fields for accessibility
      theme: 'stripe',
      variables: {
        colorPrimary: '#0570de',
        colorBackground: '#ffffff',
        colorText: '#30313d',
        colorDanger: '#df1b41',
        fontFamily: 'Ideal Sans, system-ui, sans-serif',
        spacingUnit: '2px',
        borderRadius: '4px',
      },
    },
  });

  const paymentElement = elements.create('payment', {
    fields: {
      billingDetails: {
        name: 'always', // Always show name field for accessibility
        email: 'always', // Always show email field for accessibility
        phone: 'auto', // Show phone when required
        address: 'auto', // Show address when required
      },
    },
    terms: {
      card: 'auto',
    },
  });

  paymentElement.mount(paymentWrapper);

  // handle form submit
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const {error, paymentIntent} = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: window.location.origin + '/success',
      },
    });

    if (error) {
      console.error('[Payment Error]', error);
    } else {
      console.log('[PaymentIntent]', paymentIntent);
    }
  });
})();
