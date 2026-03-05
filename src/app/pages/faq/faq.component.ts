import { Component } from '@angular/core';

interface FAQ { q: string; a: string; open: boolean; }

@Component({
  selector: 'app-faq',
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.scss']
})
export class FaqComponent {
  sections = [
    {
      title: 'Orders & Shipping', faqs: [
        { q: 'How long does delivery take?', a: 'Standard shipping takes 5–7 business days. Express (2–3 days) and overnight options are available at checkout.', open: false },
        { q: 'Do you offer free shipping?', a: 'Yes! All orders over $75 qualify for free standard shipping to US addresses.', open: false },
        { q: 'Can I track my order?', a: 'Yes. Once your order ships, you\'ll receive an email with a tracking number and carrier link.', open: false },
        { q: 'Do you ship internationally?', a: 'We currently ship to 12 countries including US, CA, GB, AU, DE, and FR. International delivery takes 7–14 days.', open: false }
      ] as FAQ[]
    },
    {
      title: 'Returns & Exchanges', faqs: [
        { q: 'What is your return policy?', a: 'We accept free returns within 30 days of delivery. Items must be unworn, unwashed, and have original tags attached.', open: false },
        { q: 'How do I start a return?', a: 'Visit your order confirmation page or email us at returns@shopwave.com with your order number.', open: false },
        { q: 'How long does a refund take?', a: 'Once we receive your return, refunds are processed within 5–7 business days to your original payment method.', open: false },
        { q: 'Can I exchange for a different size?', a: 'Yes! Request an exchange in your return portal and we\'ll ship the new size as soon as your return is received.', open: false }
      ] as FAQ[]
    },
    {
      title: 'Products & Sizing', faqs: [
        { q: 'How do I find my size?', a: 'Every product page has a size guide link. Our guides include measurements in both inches and centimetres.', open: false },
        { q: 'Are your products true to size?', a: 'Most products run true to size. Read the reviews on each product page — customers often note fit details.', open: false },
        { q: 'What materials do you use?', a: 'We primarily use organic cotton, linen, TENCEL™ lyocell, and recycled polyester. Full details are on each product page.', open: false }
      ] as FAQ[]
    },
    {
      title: 'Payments & Coupons', faqs: [
        { q: 'What payment methods do you accept?', a: 'We accept Visa, Mastercard, American Express, PayPal, Apple Pay, and Google Pay.', open: false },
        { q: 'How do I use a coupon code?', a: 'Enter your coupon code in the "Coupon code" field on the Cart page and click Apply.', open: false },
        { q: 'Is my payment information secure?', a: 'Yes. We use SSL encryption and never store your full card details. Payments are processed by Stripe.', open: false }
      ] as FAQ[]
    }
  ];

  toggle(faq: FAQ): void { faq.open = !faq.open; }
}
