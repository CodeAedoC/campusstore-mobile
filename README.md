# CampusStore

A progressive React Native & Expo campus-essentials browsing app built for **Scaler School of Technology** students.

## Milestone Summary

### Milestone 1 — Foundation: CampusStore Home (`assignment-1`)
- Static CampusStore Home screen built with `SafeAreaView`, `ScrollView`, `View`, `Text`, `TextInput`, and `StyleSheet.create`.
- Header with app identity, tagline, campus location, and horizontal Flexbox layout.

### Milestone 2 — Interactive Home + Data-Driven Categories (`assignment-2`)
- Controlled search bar using `useState` with conditional Clear button and `"Searching for: ..."` preview.
- Typed category catalog in `src/data/categories.ts` (`Category` type + 6 campus categories).
- Reusable `CategoryCard` component in `src/components/CategoryCard.tsx`.

### Milestone 3 — Category Navigation (`assignment-3`)
- Root `src/app/_layout.tsx` using Expo Router `Stack` and `src/app/(tabs)/_layout.tsx` preserving Home & Explore native tabs.
- Dynamic route `src/app/category/[id].tsx` reading typed `useLocalSearchParams`, finding the category via `categories.find`, and handling unknown IDs gracefully.

### Milestone 4 — Product Data and Reusable Cards (`assignment-4`)
- Typed product catalog in `src/data/products.ts` (`Product` type + 14 campus products across 6 categories, `>= 2` per category).
- Reusable `ProductCard` component in `src/components/ProductCard.tsx` showing product image (with fallback), 2-line name, pack quantity, `₹` price, and `ADD` button.
- Filtered category inventory via `products.filter` rendered in `ScrollView` with `map`, triggering a product-specific placeholder `Alert` on `ADD`.

## Screenshots (Milestone 4)

| Products in Category | ADD Alert |
| --- | --- |
| ![Assignment 4 Screenshot 1](docs/screenshots/Assignment-4-1.jpeg) | ![Assignment 4 Screenshot 2](docs/screenshots/Assignment-4-2.jpeg) |

## Demo Videos

- All milestone demo videos (`Assignment-1` through `Assignment-5`): [Google Drive Demo Folder](https://drive.google.com/drive/folders/1eGplwYZv0L8aeE8p3CdZLpVzO4WExPwc?usp=drive_link)

## Running the App

```bash
npm install
npx expo start
```
