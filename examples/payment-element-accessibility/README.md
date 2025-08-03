# Stripe.js Payment Element - Accessibility Example

This example demonstrates how to configure Stripe Elements for optimal
accessibility, including visible labels and proper field configuration.

## Key Accessibility Features

### Visible Labels

- Uses `labels: 'above'` in appearance configuration to ensure form field labels
  are always visible
- Helps users with cognitive or reading impairments understand form fields

### Field Configuration

- Configures `fields.billingDetails` to ensure required fields are always
  visible
- Uses `'always'` for critical fields like name and email
- Uses `'auto'` for conditional fields like phone and address

### Semantic Structure

- Proper HTML structure with semantic elements
- Clear focus management and keyboard navigation support

## Running the Example

```bash
npm install
npm start
```

## Configuration Details

The key accessibility configuration is in the Elements appearance settings:

```javascript
const elements = stripe.elements({
  appearance: {
    labels: 'above', // Critical for accessibility
    // other appearance settings...
  },
});
```

## Field Configuration

Ensure critical billing details are always visible:

```javascript
const paymentElement = elements.create('payment', {
  fields: {
    billingDetails: {
      name: 'always', // Always show name field
      email: 'always', // Always show email field
      phone: 'auto', // Show when required
      address: 'auto', // Show when required
    },
  },
});
```
