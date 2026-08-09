import { Injectable, inject } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

declare var fbq: any;
declare var dataLayer: any[];

@Injectable({
  providedIn: 'root'
})
export class SeoService {
  private titleService = inject(Title);
  private metaService = inject(Meta);

  setPageSeo(title: string, description: string, image?: string) {
    const fullTitle = `${title} | Alpine Luxury Timepieces`;
    this.titleService.setTitle(fullTitle);

    this.metaService.updateTag({ name: 'description', content: description });
    this.metaService.updateTag({ property: 'og:title', content: fullTitle });
    this.metaService.updateTag({ property: 'og:description', content: description });
    this.metaService.updateTag({ property: 'twitter:title', content: fullTitle });
    this.metaService.updateTag({ property: 'twitter:description', content: description });

    if (image) {
      this.metaService.updateTag({ property: 'og:image', content: image });
      this.metaService.updateTag({ property: 'twitter:image', content: image });
    }
  }

  // --- MEDIA BUYER TRACKING EVENTS ---
  trackViewProduct(product: { id: any; name: string; price: number }) {
    if (typeof fbq === 'function') {
      fbq('track', 'ViewContent', {
        content_name: product.name,
        content_ids: [String(product.id)],
        content_type: 'product',
        value: product.price,
        currency: 'EGP'
      });
    }
    if (typeof dataLayer !== 'undefined') {
      dataLayer.push({
        event: 'view_item',
        ecommerce: {
          items: [{ item_id: String(product.id), item_name: product.name, price: product.price }]
        }
      });
    }
  }

  trackAddToCart(product: { id: any; name: string; price: number }, quantity: number = 1) {
    if (typeof fbq === 'function') {
      fbq('track', 'AddToCart', {
        content_name: product.name,
        content_ids: [String(product.id)],
        content_type: 'product',
        value: product.price * quantity,
        currency: 'EGP'
      });
    }
    if (typeof dataLayer !== 'undefined') {
      dataLayer.push({
        event: 'add_to_cart',
        ecommerce: {
          items: [{ item_id: String(product.id), item_name: product.name, price: product.price, quantity }]
        }
      });
    }
  }

  trackInitiateCheckout(totalValue: number, itemsCount: number) {
    if (typeof fbq === 'function') {
      fbq('track', 'InitiateCheckout', {
        value: totalValue,
        currency: 'EGP',
        num_items: itemsCount
      });
    }
    if (typeof dataLayer !== 'undefined') {
      dataLayer.push({
        event: 'begin_checkout',
        ecommerce: { value: totalValue, currency: 'EGP' }
      });
    }
  }

  trackPurchase(orderId: string, totalValue: number) {
    if (typeof fbq === 'function') {
      fbq('track', 'Purchase', {
        value: totalValue,
        currency: 'EGP',
        order_id: orderId
      });
    }
    if (typeof dataLayer !== 'undefined') {
      dataLayer.push({
        event: 'purchase',
        ecommerce: { transaction_id: orderId, value: totalValue, currency: 'EGP' }
      });
    }
  }
}
