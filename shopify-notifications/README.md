# Senso — Shopify notification templates

Branded customer emails for the Senso storefront: a black announcement bar, the SENSO wordmark, uppercase tracked Montserrat headings, square black buttons, thin `#e7e7e7` rules and the brand footer. They use table-based, inline-styled HTML and Shopify notification Liquid only. There are no snippets, because notifications can't include them.

## Where each file goes

Shopify admin → **Settings → Notifications → Customer notifications** → pick the notification → **Edit code** → replace the whole body → **Save**.

| File | Admin notification | Subject line |
|---|---|---|
| `order-confirmation.liquid` | Order processing → **Order confirmation** | `Thank you for your order {{ order_name }}` |
| `shipping-confirmation.liquid` | Shipping → **Shipping confirmation** | `Your Senso order {{ order_name }} is on its way` |
| `abandoned-checkout.liquid` | Order processing → **Abandoned checkout** | `Your Senso bag is waiting` |
| `order-cancelled.liquid` | Order exceptions → **Order canceled** | `Order {{ order_name }} has been cancelled` |
| `refund-notification.liquid` | Order exceptions → **Refund** | `Your refund for order {{ order_name }}` |
| `customer-account-welcome.liquid` | Customer accounts → **Customer account welcome** (also works for **Customer account invite**) | `Welcome to Senso` (invite: `Activate your Senso account`) |
| `contact-form-received.liquid` | Not a built-in Shopify notification (see below) | `Thanks for contacting Senso` |

**Contact form auto-reply:** Shopify only emails the store when the contact form is submitted. It has no customer-facing auto-reply. Use this template in whatever sends your auto-reply, such as a helpdesk app (Gorgias, Zendesk, Shopify Inbox), a Klaviyo or Flow-triggered email, or a forms app. It only uses `shop.*` and an optional `customer.first_name`. If the first name is missing, the greeting falls back to "Thank you". Map those two fields to that tool's own merge tags if needed.

## Logo

Upload the logo under **Settings → Notifications → Customize email templates**. The templates use `shop.email_logo_url` and `shop.email_logo_width`. When no logo is set, they show a text **SENSO** wordmark in a Didone serif stack ('Bodoni 72', Didot, 'Playfair Display', Georgia).

## Data the templates expect

- **Variant titles:** variants should read `Colour / Size / Available`, for example `Ebony / 38 / Now` or `Chestnut / 39 / 11/2026`. The email shows `Colour / Size`. When **Available** is anything other than `Now`, it adds *"Pre-order — estimated dispatch &lt;value&gt;"*. A line-item property named `Available` overrides this. A two-option variant ending in `Now` is also handled.
- **Pickup:** when `delivery_method == 'pick-up'`, the order confirmation swaps the delivery address for a Paddington Boutique block with the address, phone, opening hours and a reminder to bring the order number and photo ID.
- **Delivery estimates:** AU metro (VIC, NSW, ACT, QLD) shows 1–3 business days, the rest of AU shows 5–10, and international shows 3–10. These are based on `shipping_address.country_code` / `province_code` and come from the clone's shipping policy.
- **Returns summary:** shown in the order and shipping emails. It covers full-priced, sale and sample-sale items, plus the 7-day email instruction to enquiries@senso.com.au.
- **Links:** they match the Senso Shopify theme's page handles (`/pages/shipping-and-returns`, `/pages/contact`, `/pages/sydney-boutique`) and collection handles (`/collections/<handle>`). Adjust them if your store uses different handles.

## Previewing

1. **In Shopify:** after saving, click **Preview** on the notification page, or **Send test email**. Shopify fills in sample order data.
2. **Static renders:** `preview/` has every template rendered with hand-written sample data. The sample items are Xila I – Ebony / 38, Maria – Chestnut / 39, and Ace I – Blackcurrant / 37 as a pre-order. Prices are in AUD. Open the files directly in a browser. Product images load from `../../public/img/`, so keep the folder where it is.
   - `order-confirmation.html`: shipped order with one pre-order line
   - `order-confirmation-pickup.html`: same template with `delivery_method = 'pick-up'`
   - `shipping-confirmation.html`, `abandoned-checkout.html`, `order-cancelled.html`, `refund-notification.html`, `customer-account-welcome.html`, `contact-form-received.html`

   For portfolio screenshots, use a 600px-wide window for the desktop layout or 390px for mobile. The layout stacks below 600px.

## Email-client notes

- Layout uses tables at a 600px fixed width, with inline styles on every element. The `<style>` block is only for the mobile breakpoint and dark-mode guards.
- Montserrat and Playfair Display load from Google Fonts where the client allows it. Otherwise the text falls back to Helvetica/Arial and Georgia.
- Dark mode: the templates declare `color-scheme: light only` and add `prefers-color-scheme` and Outlook `[data-ogsc]/[data-ogsb]` overrides. This keeps the white page, black bar and black buttons as designed.
- Each email has hidden preview text (preheader) for the inbox snippet.
