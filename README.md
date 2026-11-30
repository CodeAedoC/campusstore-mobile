# CampusStore

A progressive React Native & Expo campus-essentials browsing app built for **Scaler School of Technology** students.

## Milestone Summary

### Milestone 1 — Foundation: CampusStore Home (`assignment-1`)
- Static CampusStore Home screen built with `SafeAreaView`, `ScrollView`, `View`, `Text`, `TextInput`, and `StyleSheet.create`.
- Header with app identity, tagline, campus location, and horizontal Flexbox layout.

### Milestone 2 — Interactive Home + Data-Driven Categories (`assignment-2`)
- Controlled search bar using `useState` with conditional Clear button and `"Searching for: ..."` preview.
- Typed category catalog in `src/data/categories.ts` (`Category` type + 6 campus categories).
- Reusable `CategoryCard` component in `src/components/CategoryCard.tsx` with `Pressable`, `Image`, and fallback initials.
- Responsive 2-column category grid using `categories.map` and `flexWrap: 'wrap'`, showing a selection `Alert` on tap.

## Screenshots (Milestone 2)

| Controlled Search & Grid | Category Selection Alert |
| --- | --- |
| ![Assignment 2 Screenshot 1](docs/screenshots/Assignment-2-1.jpeg) | ![Assignment 2 Screenshot 2](docs/screenshots/Assignment-2-2.jpeg) |

## Demo Videos

- All milestone demo videos (`Assignment-1` through `Assignment-5`): [Google Drive Demo Folder](https://drive.google.com/drive/folders/1eGplwYZv0L8aeE8p3CdZLpVzO4WExPwc?usp=drive_link)

## Running the App

```bash
npm install
npx expo start
```
