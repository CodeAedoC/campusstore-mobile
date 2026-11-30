# CampusStore

A React Native & Expo campus-essentials browsing app for **Scaler School of Technology** students, built progressively across five milestones (`assignment-1` through `assignment-5`).

## Navigation Flow

```text
Root Stack (src/app/_layout.tsx)
├── (tabs) (src/app/(tabs)/_layout.tsx)
│   ├── Home (src/app/(tabs)/index.tsx)
│   │   └── Tap CategoryCard ──▶ router.push('/category/[id]')
│   └── Explore (src/app/(tabs)/explore.tsx)
│       └── Tap Category Chip ─▶ router.push('/category/[id]')
└── category/[id] (src/app/category/[id].tsx)
    ├── Valid ID + Products ────▶ 2-column FlatList + ProductCard
    ├── Valid ID + 0 Products ──▶ FlatList ListEmptyComponent
    └── Unknown ID (e.g. 999) ──▶ "Category not found" + Back to Home
```

## Folder Tree

```text
src/
  app/
    _layout.tsx
    (tabs)/
      _layout.tsx
      index.tsx
      explore.tsx
    category/
      [id].tsx
  components/
    CategoryCard.tsx
    ProductCard.tsx
    app-tabs.tsx
    app-tabs.web.tsx
  constants/
    theme.ts
  data/
    categories.ts
    products.ts
docs/
  screenshots/
    Assignment-1-1.jpeg  Assignment-1-2.jpeg
    Assignment-2-1.jpeg  Assignment-2-2.jpeg
    Assignment-3-1.jpeg  Assignment-3-2.jpeg
    Assignment-4-1.jpeg  Assignment-4-2.jpeg
    Assignment-5-1.jpeg  Assignment-5-2.jpeg
```

## TypeScript Models

```ts
// src/data/categories.ts
export type Category = {
  id: string;
  name: string;
  image: string;
};

// src/data/products.ts
export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};
```

## Milestone Change Summary

1. **Assignment 1 (`assignment-1`) — Foundation: CampusStore Home**
   - Static Home screen with `SafeAreaView`, `ScrollView`, `StyleSheet.create`, header row (`flexDirection: 'row'`), Scaler School of Technology location badge, uncontrolled search `TextInput`, and `"Shop by Category"` introduction.

2. **Assignment 2 (`assignment-2`) — Interactive Home + Data-Driven Categories**
   - Controlled search input (`useState`) with conditional `Clear` button and `"Searching for: ..."` preview.
   - Added `src/data/categories.ts` (6 campus categories) and reusable `src/components/CategoryCard.tsx` rendered in a 2-column `flexWrap` grid with selection `Alert`.

3. **Assignment 3 (`assignment-3`) — Category Navigation**
   - Added root `Stack` in `src/app/_layout.tsx`, moved tabs into `src/app/(tabs)/`, and built dynamic `src/app/category/[id].tsx` using `useLocalSearchParams`, `categories.find`, `Stack.Screen` title fallback, and `"Category not found"` view.

4. **Assignment 4 (`assignment-4`) — Product Data and Reusable Cards**
   - Added `src/data/products.ts` (14 products, `>= 2` per category) and `src/components/ProductCard.tsx` with `₹` pricing, 2-line title, pack size, image fallback, and product-specific `ADD` placeholder `Alert`.

5. **Assignment 5 (`assignment-5`) — Complete CampusStore Browsing Experience**
   - Upgraded category inventory from `ScrollView` + `map` to a 2-column `FlatList` (`numColumns={2}`, `columnWrapperStyle`, `keyExtractor`, `ListHeaderComponent`, `ListEmptyComponent`) with distinct empty-category and unknown-category states.

## Screenshots (Milestone 5)

| Two-Column FlatList Catalog | FlatList with ADD Alert |
| --- | --- |
| ![Assignment 5 Screenshot 1](docs/screenshots/Assignment-5-1.jpeg) | ![Assignment 5 Screenshot 2](docs/screenshots/Assignment-5-2.jpeg) |

## Demo Videos

- All milestone demo videos (`Assignment-1` through `Assignment-5`): [Google Drive Demo Folder](https://drive.google.com/drive/folders/1eGplwYZv0L8aeE8p3CdZLpVzO4WExPwc?usp=drive_link)

## Test Scenarios

| Scenario | Steps | Expected Outcome |
| --- | --- | --- |
| Home search preview | Type `"notebook"` in search bar | Clear button appears; `"Searching for: notebook"` preview renders |
| Clear search | Tap `Clear` | Input resets; Clear button and preview disappear |
| Category navigation | Tap `"Stationery & Notes"` card | Navigates to `/category/stationery` with 4 filtered products |
| Product ADD action | Tap `ADD` on any `ProductCard` | Alert shows the specific product name and price |
| Valid empty category | Category with zero products | `ListEmptyComponent` renders `"No products in this category yet"` |
| Invalid category route | Navigate to `/category/999` | Shows `"Category not found"` with `Back to Home` button |
| Tab & back navigation | Switch tabs, open a category, press Back | Both tabs work; Back returns cleanly |

## Running Locally

```bash
npm install
npx expo start
```
