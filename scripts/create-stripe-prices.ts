import Stripe from 'stripe';
import { PACKAGES } from '../src/pages/investment/packages';
import * as dotenv from 'dotenv';

// Charger les variables d'environnement
dotenv.config();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
});

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

async function deleteAllPricesAndProducts() {
  console.log('Deleting all existing prices and products...\n');
  
  // First, delete all prices
  let hasMorePrices = true;
  let startingAfterPrice: string | undefined;
  
  while (hasMorePrices) {
    const prices = await stripe.prices.list({
      limit: 100,
      starting_after: startingAfterPrice,
      active: true,
    });
    
    hasMorePrices = prices.has_more;
    if (prices.data.length > 0) {
      startingAfterPrice = prices.data[prices.data.length - 1].id;
    }
    
    for (const price of prices.data) {
      console.log(`Deactivating price ${price.id}...`);
      await stripe.prices.update(price.id, { active: false });
    }
  }
  
  // Wait for Stripe to process the price updates
  console.log('\nWaiting for price updates to process...');
  await sleep(2000);
  
  // Then, delete all products
  let hasMoreProducts = true;
  let startingAfterProduct: string | undefined;
  
  while (hasMoreProducts) {
    const products = await stripe.products.list({
      limit: 100,
      starting_after: startingAfterProduct,
      active: true,
    });
    
    hasMoreProducts = products.has_more;
    if (products.data.length > 0) {
      startingAfterProduct = products.data[products.data.length - 1].id;
    }
    
    for (const product of products.data) {
      console.log(`Deleting product ${product.name} (${product.id})...`);
      try {
        await stripe.products.update(product.id, { active: false });
        await stripe.products.del(product.id);
      } catch (error) {
        console.error(`Failed to delete product ${product.id}:`, error);
      }
    }
  }
  
  console.log('\nAll prices and products deleted!\n');
}

async function createStripePrices() {
  // D'abord supprimer tous les produits et prix existants
  await deleteAllPricesAndProducts();

  console.log('Creating Stripe products and prices...\n');

  for (const pkg of PACKAGES) {
    try {
      // Create product
      console.log(`Creating product for ${pkg.name}...`);
      const product = await stripe.products.create({
        name: pkg.name,
        description: `${pkg.name} (${pkg.csr} CSR)`,
      });

      // Create price with standard fees (15%)
      console.log(`Creating standard price (15% fees) for ${pkg.name}...`);
      const standardPrice = await stripe.prices.create({
        product: product.id,
        unit_amount: Math.round(pkg.price * 1.15 * 100), // 15% fees, convert to cents
        currency: 'eur',
        metadata: {
          feeType: 'standard',
          basePrice: pkg.price.toString(),
          fees: '15',
        },
      });

      // Create price with reduced fees (10%)
      console.log(`Creating reduced price (10% fees) for ${pkg.name}...`);
      const reducedPrice = await stripe.prices.create({
        product: product.id,
        unit_amount: Math.round(pkg.price * 1.10 * 100), // 10% fees, convert to cents
        currency: 'eur',
        metadata: {
          feeType: 'reduced',
          basePrice: pkg.price.toString(),
          fees: '10',
        },
      });

      console.log(`✅ Created product and prices for ${pkg.name}:`);
      console.log(`   Product ID: ${product.id}`);
      console.log(`   Standard Price ID (15% fees): ${standardPrice.id}`);
      console.log(`   Reduced Price ID (10% fees): ${reducedPrice.id}\n`);
    } catch (error) {
      console.error(`❌ Error creating product/price for ${pkg.name}:`, error);
    }
  }

  console.log('Done!');
}

createStripePrices().catch(console.error);
