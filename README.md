
# 🖼️ Shopify Custom Frame Builder & Cart Quantity Multiplier

---

# 🖼️ Shopify Section: Custom Frame Builder  
### Shopify Theme Section – Frame Customizer

## 📌 Overview

The **Custom Frame Builder** is a Shopify theme section that provides a complete build-your-frame experience on a single page.

This section allows customers to:

- Upload artwork  
- Select a frame style (solid color or texture image)  
- Adjust width and height  
- Set matte padding  
- View a live preview  
- See dynamic price updates  

Pricing is calculated using **square inches**:

```

price = (width × height) × ratePerSqIn

```

It also generates a preview image that can be included with the order.

---

## 🛒 What Gets Added to Cart

The section adds one Shopify product (your **“Custom Frame”** product) to the cart with custom line item properties.

| Property       | Example     | Purpose                        |
|---------------|------------|--------------------------------|
| Frame Style   | Black      | Selected frame option          |
| Dimensions    | 12" × 18"  | Chosen size                    |
| Matte         | 1.5"       | Padding around artwork         |
| Preview Image | CDN URL    | Generated framed preview image |

> Property keys may differ depending on your implementation.

---

## 🚀 Installation & Setup

### 1️⃣ Create a New Section

In Shopify Admin:

```

Online Store → Themes → Actions → Edit code

```

Under **Sections**, click **Add a new section** and name it:

```

frame-customizer

```

---

### 2️⃣ Paste the Provided Code

Paste the provided **HTML, CSS, Liquid, and JavaScript** into the new file.

This section includes:

- UI layout  
- Preview generation logic  
- Price calculation logic  

Code reference:

```

[https://codeshare.io/5Qqom7](https://codeshare.io/5Qqom7)

```

---

### 3️⃣ Create Your Framing Product

Create a Shopify product (example: **Custom Frame**).

Set the product price to be treated as:

- Price per square inch  
**OR**
- A fixed base price (depending on your pricing model)

---

### 4️⃣ Add the Section in the Theme Editor

Go to:

```

Customize → Add Section → Frame Customizer

```

Configure blocks for each frame style.

> ⚠️ Make sure the product:
> - Is available on the Online Store channel  
> - Has at least one active variant  

---

## ⚙️ Section Configuration

In the Theme Editor, add one **Frame Style** block per frame option.

Examples:

- Oak  
- Black  
- White  

Each block includes:

- **Product** – Select the “Custom Frame” product  
- **Frame Name** – Display label (e.g., Black)  
- **Thickness** – Frame thickness in pixels (for preview overlay)  
- **Color/Image** – Choose a solid color or upload a texture image  

💡 Tip: Use texture images for premium frames and solid colors for standard finishes.

---

## 💰 Pricing Logic

The builder calculates pricing based on area:

```

Square Inches = Width × Height
Price = Square Inches × Rate Per Sq In

```

If using the product price as the rate:

```

ratePerSqIn = product.price
total = (width * height) * ratePerSqIn

```

If additional charges apply (e.g., matte or premium frame fees), add them on top of the calculated total.

---

---

# 🛒 Cart Quantity Multiplier – Shopify Cart Transform App  
### Shopify Functions – Cart Transform

## 📌 Overview

This app dynamically updates the **cart line unit price** using a custom line item property:

```

__quantity

```

It does **not** change the real cart quantity — only the price per unit.

### Example

If:

- Product price = **$1**
- `__quantity` = **100**
- Cart quantity = **1**

Then:

```

New Unit Price = 1 × 100 = $100

````

The cart still shows quantity **1**, but the price becomes **$100**.

---

## 🧾 How It Works

### 1️⃣ Product Is Added to Cart

The product is added with a custom property:

```json
{
  "id": 1234567890,
  "quantity": 1,
  "properties": {
    "__quantity": "100"
  }
}
````

The real cart quantity remains **1**.

---

### 2️⃣ Cart Transform Reads the Data

The function retrieves:

* Cart line ID
* Real quantity
* `__quantity` attribute
* Current unit price

```graphql
query CartTransformRunInput {
  cart {
    lines {
      id
      quantity
      fake_qty: attribute(key: "__quantity") { value }
      cost { amountPerQuantity { amount } }
    }
  }
}
```

---

### 3️⃣ Price Calculation

```
New Unit Price = Original Unit Price × __quantity
```

| Original Price | __quantity | New Price |
| -------------- | ---------- | --------- |
| $1.00          | 100        | $100.00   |
| $12.50         | 3          | $37.50    |

---

### 4️⃣ Price Override Is Applied

```javascript
return {
  cartLineId: cartLine.id,
  price: {
    adjustment: {
      fixedPricePerUnit: {
        amount: newUnitPrice.toFixed(2)
      }
    }
  }
};
```

If `__quantity` is missing or invalid, no price change is applied.

---

## ⚠️ Important Notes

### ✅ Best Practice

Keep the real cart quantity as **1**.

### ⚠️ Be Careful

If the real cart quantity is greater than 1, the pricing logic may need adjustment to avoid double calculation.

### 🔢 Property Format

The property value must be numeric:

```
"100"   ✔ Valid
"abc"   ✖ Invalid
```

---

## 💡 Common Use Cases

* Area-based pricing (Width × Height)
* Custom product builders
* Measurement-based pricing
* Bulk multipliers
* Print or framing calculators
* Fabric, sheet, or weight-based pricing

---

## 📄 License

Private implementation.
Use within your Shopify projects.

