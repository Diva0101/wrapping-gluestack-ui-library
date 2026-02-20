# UI Component Library

Reusable UI components built on [gluestack-ui](https://gluestack.io/ui): **AppButton**, **Card**, **AppCheckbox**.

---

## Install in your app

1. **Add gluestack-ui** (in your React/Next.js/Expo app):
   ```bash
   npx gluestack-ui init
   npx gluestack-ui add button
   npx gluestack-ui add box
   npx gluestack-ui add checkbox
   ```

2. **Install this library** (local or from npm/GitHub):
   ```bash
   npm install @your-scope/ui-library
   ```
   Or use a local path: `"@your-scope/ui-library": "file:../ui_library"` in your app’s `package.json`.

3. **Wrap your app** with both providers and pass gluestack components:
   ```tsx
   import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
   import { Button, ButtonText, ButtonSpinner } from '@/components/ui/button';
   import { Box } from '@/components/ui/box';
   import { Checkbox, CheckboxIndicator, CheckboxIcon, CheckboxLabel } from '@/components/ui/checkbox';
   import { GluestackComponentsProvider } from '@your-scope/ui-library';

   export default function RootLayout({ children }) {
     return (
       <GluestackUIProvider>
         <GluestackComponentsProvider
           components={{
             Button, ButtonText, ButtonSpinner,
             Box,
             Checkbox, CheckboxIndicator, CheckboxIcon, CheckboxLabel,
           }}
         >
           {children}
         </GluestackComponentsProvider>
       </GluestackUIProvider>
     );
   }
   ```

4. **Use the components**:
   ```tsx
   import { AppButton, Card, AppCheckbox } from '@your-scope/ui-library';

   <Card className="p-4 rounded-lg border">
     <AppButton variant="solid" action="primary" onPress={() => {}}>Click me</AppButton>
     <AppCheckbox label="Accept terms" checked={accepted} onChange={setAccepted} />
   </Card>
   ```

---

## Build this library

```bash
npm install
npm run build
```

---

## Add more components

1. In your app: `npx gluestack-ui add <component>` (e.g. `input`).
2. In this repo: add the primitive to `GluestackComponentsMap` in `src/context/GluestackComponentsContext.tsx`, create a wrapper in `src/components/<Name>/`, then export from `src/components/index.ts` and `src/index.ts`.
