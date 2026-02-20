import React, { createContext, useContext } from 'react';

/**
 * Type for the gluestack primitives your app provides.
 * Add more components here as you wrap them.
 */
export interface GluestackComponentsMap {
  Button: React.ComponentType<any>;
  ButtonText: React.ComponentType<any>;
  ButtonSpinner?: React.ComponentType<any>;
  ButtonIcon?: React.ComponentType<any>;
  Box: React.ComponentType<any>;
  Checkbox: React.ComponentType<any>;
  CheckboxIndicator: React.ComponentType<any>;
  CheckboxIcon: React.ComponentType<any>;
  CheckboxLabel: React.ComponentType<any>;
  CheckboxGroup?: React.ComponentType<any>;
}

const GluestackComponentsContext = createContext<GluestackComponentsMap | null>(null);

export interface GluestackComponentsProviderProps {
  components: GluestackComponentsMap;
  children: React.ReactNode;
}

/**
 * Wrap your app with this and pass the gluestack components from your project
 * (e.g. from @/components/ui/button and @/components/ui/box).
 * Required when using this library as a published package.
 */
export function GluestackComponentsProvider({ components, children }: GluestackComponentsProviderProps) {
  return (
    <GluestackComponentsContext.Provider value={components}>
      {children}
    </GluestackComponentsContext.Provider>
  );
}

export function useGluestackComponents(): GluestackComponentsMap {
  const map = useContext(GluestackComponentsContext);
  if (!map) {
    throw new Error(
      'useGluestackComponents must be used within GluestackComponentsProvider. ' +
      'Wrap your app with <GluestackComponentsProvider components={...}> and pass your gluestack components.'
    );
  }
  return map;
}
