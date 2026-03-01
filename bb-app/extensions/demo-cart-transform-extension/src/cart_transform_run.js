// @ts-check

/**
 * @typedef {import("../generated/api").Input} Input
 * @typedef {import("../generated/api").CartTransformRunResult} CartTransformRunResult
 * @typedef {import("../generated/api").Operation} Operation
 */

/** @type {CartTransformRunResult} */
const NO_CHANGES = { operations: [] };

/**
 * @param {Input} input
 * @returns {CartTransformRunResult}
 */
export function cartTransformRun(input) {
  const operations = input.cart.lines.reduce(
    /** @param {Operation[]} acc */
    (acc, cartLine) => {
      const op = optionallyBuildUpdateOperation(cartLine);
      return op ? [...acc, { lineUpdate: op }] : acc;
    },
    []
  );

  return operations.length ? { operations } : NO_CHANGES;
}

/**
 * @param {Input["cart"]["lines"][number]} cartLine
 */
function optionallyBuildUpdateOperation(cartLine) {
  const unitAmountStr = cartLine.cost?.amountPerQuantity?.amount;
  const fakeQtyStr = cartLine.fake_qty?.value;

  const unitAmount = Number(unitAmountStr);
  const fakeQty = Number.parseInt(String(fakeQtyStr || "").trim(), 10);

  if (!Number.isFinite(unitAmount) || unitAmount < 0) return null;
  if (!Number.isFinite(fakeQty) || fakeQty <= 0) return null;

  // Example: unit $1.00 * fakeQty 100 = $100.00 (per unit)
  const newUnitPrice = unitAmount * fakeQty;

  // If your real cart quantity can be > 1 and you want the *total line* to be unitAmount*fakeQty,
  // then use: const newUnitPrice = (unitAmount * fakeQty) / cartLine.quantity;

  return {
    cartLineId: cartLine.id,
    price: {
      adjustment: {
        fixedPricePerUnit: {
          amount: newUnitPrice.toFixed(2),
        },
      },
    },
  };
}