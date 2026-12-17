/**
 * Explicit column lists for cook listing reads — never select("*") on
 * public or list endpoints. Keep in sync with CookListing / MenuItem.
 */
export const COOK_LISTING_SELECT =
  "id,name,bio,city,cuisine_specialty,photo_url,is_published," +
  "menu_items(id,cook_listing_id,name,description,price_cents,fasting_friendly,is_available)";

/** Upper bound for the public marketplace until real pagination is needed. */
export const PUBLIC_LISTING_LIMIT = 50;
export const ADMIN_LISTING_LIMIT = 200;
