export const money = (n: number) => `₹${n.toLocaleString('en-IN')}`
// A fixed budget shows as one amount; otherwise as a range.
export const budget = (min: number, max: number) => (min === max ? money(min) : `${money(min)} – ${money(max)}`)
