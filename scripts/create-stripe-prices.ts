import Stripe from 'stripe';
import { PACKAGES } from '../src/pages/investment/packages';
import * as dotenv from 'dotenv';

// Charger les variables d'environnement
dotenv.config();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
});

async function createStripePrices() {
  console.log('Creating Stripe products and prices...\n');

  for (const pkg of PACKAGES) {
    try {
      // Create product
      console.log(`Creating product for ${pkg.name}...`);
      const product = await stripe.products.create({
        name: pkg.name,
        description: `${pkg.name} (${pkg.csr} CSR)`,
      });

      // Create price
      console.log(`Creating price for ${pkg.name}...`);
      const price = await stripe.prices.create({
        product: product.id,
        unit_amount: pkg.price * 100, // Convert to cents
        currency: 'eur',
      });

      console.log(`✅ Created product and price for ${pkg.name}:`);
      console.log(`   Product ID: ${product.id}`);
      console.log(`   Price ID: ${price.id}\n`);
    } catch (error) {
      console.error(`❌ Error creating product/price for ${pkg.name}:`, error);
    }
  }

  console.log('Done!');
}

createStripePrices().catch(console.error);
