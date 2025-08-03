import {loadStripe} from '@stripe/stripe-js';

import './styles.css';

(async () => {
  // setup DOM
  const rootNode = document.getElementById('root');
  const form = document.createElement('form');
  const cardWrapper = document.createElement('div');
  const button = document.createElement('button');
  button.innerText = 'Pay';
  form.appendChild(cardWrapper);
  form.appendChild(button);
  rootNode.appendChild(form);

  // setup Stripe.js and Elements with accessibility configuration
  const stripe = await loadStripe('pk_test_TYooMQauvdEDq54NiTphI7jx');
  const elements = stripe.elements({
    appearance: {
      labels: 'above', // Ensures labels appear above form fields for accessibility
      theme: 'stripe',
    },
  });

  // setup card Element
  const cardElement = elements.create('card', {});
  cardElement.mount(cardWrapper);

  // handle form submit
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const payload = await stripe.createPaymentMethod({
      type: 'card',
      card: cardElement,
    });
    console.log('[PaymentMethod]', payload);
  });
})();
