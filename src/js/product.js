import {
  addItemToCartList,
  calculateDiscount,
  getCartItems,
  saveCartItems,
  updateCartCount,
} from './utils.mjs';
import ProductData from './ProductData.mjs';

const dataSource = new ProductData('tents');

function showAddedFeedback(button, quantity) {
  const container = button.parentElement;
  if (!container) return;

  let feedback = container.querySelector('.cart-feedback');
  if (!feedback) {
    feedback = document.createElement('p');
    feedback.className = 'cart-feedback';
    feedback.setAttribute('role', 'status');
    feedback.setAttribute('aria-live', 'polite');
    container.appendChild(feedback);
  }

  feedback.textContent =
    quantity > 1
      ? `Updated cart quantity to ${quantity}.`
      : 'Added to cart (Qty: 1).';
}

function addProductToCart(product) {
  const updatedCart = addItemToCartList(getCartItems(), product);
  saveCartItems(updatedCart);
  const savedItem = updatedCart.find((item) => item.Id === product.Id);
  return savedItem ? savedItem.quantity : 1;
}

export function renderProductDiscount(product) {
  if (!product) return;
  const discount = calculateDiscount(
    product.SuggestedRetailPrice,
    product.FinalPrice ?? product.ListPrice,
  );
  if (!discount.hasDiscount) return;

  const detailSection = document.querySelector('.product-detail');
  if (!detailSection) return;

  if (!detailSection.querySelector('.discount-badge')) {
    const badge = document.createElement('span');
    badge.className = 'discount-badge discount-badge--detail';
    badge.setAttribute(
      'aria-label',
      `${discount.discountPercent} percent discount`,
    );
    badge.textContent = `Save ${discount.discountPercent}%`;

    const img = detailSection.querySelector('img');
    if (img) {
      img.insertAdjacentElement('beforebegin', badge);
    }
  }

  const existingPriceBox = detailSection.querySelector(
    '.product-detail__price-box',
  );
  if (!existingPriceBox) {
    const priceEl = detailSection.querySelector('.product-card__price');
    if (priceEl) {
      const priceBox = document.createElement('div');
      priceBox.className = 'product-detail__price-box';
      priceBox.innerHTML = `
        <p class="product-detail__retail">Suggested Retail: <del class="product-price__original">$${discount.suggestedPrice.toFixed(2)}</del></p>
        <p class="product-card__price product-detail__sale-price">$${discount.finalPrice.toFixed(2)}</p>
        <p class="product-detail__savings">You save: <strong class="savings-amount">$${discount.discountAmount.toFixed(2)}</strong> (${discount.discountPercent}% off!)</p>
      `;
      priceEl.replaceWith(priceBox);
    }
  }
}

async function addToCartHandler(e) {
  const button = e.currentTarget;
  const product = await dataSource.findProductById(button.dataset.id);
  if (product) {
    const quantity = addProductToCart(product);
    showAddedFeedback(button, quantity);
  }
}

async function initProductPage() {
  updateCartCount();

  const addToCartBtn = document.getElementById('addToCart');
  if (addToCartBtn) {
    addToCartBtn.addEventListener('click', addToCartHandler);
    const productId = addToCartBtn.dataset.id;
    if (productId) {
      try {
        const product = await dataSource.findProductById(productId);
        if (product) {
          renderProductDiscount(product);
        }
      } catch {
        // Fallback gracefully if running in isolated or static mode
      }
    }
  }
}

initProductPage();
