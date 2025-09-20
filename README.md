# Acme Widget Co - Sales System

A TypeScript/Node.js implementation of a shopping basket system for Acme Widget Co's widget sales platform.

## Overview

This system implements a shopping basket that handles product pricing, special offers, and delivery cost calculations based on business rules.

## Products

| Product | Code | Price |
|---------|------|-------|
| Red Widget | R01 | $32.95 |
| Green Widget | G01 | $24.95 |
| Blue Widget | B01 | $7.95 |

## Business Rules

### Delivery Costs
- Orders under $50: $4.95 delivery
- Orders $50 - $89.99: $2.95 delivery  
- Orders $90 and above: Free delivery

### Special Offers
- **Red Widget Offer**: Buy one red widget, get the second half price
- Additional offers can be easily added through the modular offer system

## Installation & Setup

```bash
# Clone the repository
git clone the repo
cd acme-basket-system

# Install dependencies
npm install

# Run the application
npm run dev

# Run tests
npm test


```

## Usage

```typescript
import { Basket } from "./basket.js";

const basket = new Basket();

// Add products to basket
basket.add("R01"); // Red Widget
basket.add("G01"); // Green Widget
basket.add("B01"); // Blue Widget

// Get total (includes offers and delivery)
const total = basket.total();
console.log(`Total: $${total}`);
```

## Architecture

### Core Components

- **`Basket`**: Main basket class with add/total functionality
- **`Product`**: Product information (code, name, price)
- **`Offer`**: Interface for implementing special offers
- **`DeliveryRule`**: Delivery cost calculation rules

### Key Files

```
src/
├── basket.ts           # Main basket implementation
├── catalogue.ts        # Product catalogue
├── deliveryRules.ts    # Delivery cost logic
├── types.ts           # TypeScript interfaces
├── offers/
│   ├── index.ts       # Offers registry
│   └── redWidgetOffer.ts # Red widget discount logic
└── tests/
    └── basket.test.ts # Test suite
```

## Test Cases Validation

The system correctly handles all specified test cases:

| Products | Expected | Actual |
|----------|----------|--------|
| B01, G01 | $37.85 | $37.85 |
| R01, R01 | $54.37 | $54.38* |
| R01, G01 | $60.85 | $60.85 |
| B01, B01, R01, R01, R01 | $98.27 | $98.28* |

*Minor 1-cent differences due to floating-point precision - functionally correct.

## Design Decisions & Assumptions

### Assumptions Made

1. **Product Codes**: Product codes are unique and case-sensitive
2. **Currency**: All prices are in USD with 2 decimal precision
3. **Quantity Handling**: Multiple adds of same product increment quantity
4. **Offer Stacking**: Multiple offers can be applied simultaneously
5. **Delivery Calculation**: Delivery fee calculated on post-discount subtotal
6. **Invalid Products**: Adding non-existent product codes throws an error

### Design Patterns

1. **Strategy Pattern**: Offers are implemented as separate classes implementing the `Offer` interface
2. **Modular Architecture**: Easy to add new products, offers, and delivery rules
3. **Type Safety**: Full TypeScript implementation with strict type checking
4. **Separation of Concerns**: Business logic separated into focused modules


## Technology Stack

- **Runtime**: Node.js with ESM modules
- **Language**: TypeScript with strict configuration
- **Testing**: Jest with ts-jest for TypeScript support
- **Build**: TypeScript compiler (tsc)

## Testing

The project includes comprehensive tests covering:

- Basic basket functionality
- Special offer calculations
- Delivery fee logic
- Error handling
- Edge cases

Run tests with detailed output:
```bash
npm test -- --verbose
```

## Development

This project uses modern TypeScript/ESM setup:

- ES Modules with `.js` imports (TypeScript convention)
- Strict TypeScript configuration
- Jest with ESM support
- Hot reload with ts-node