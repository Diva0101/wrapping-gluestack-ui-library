import React from 'react';
import { useGluestackComponents } from '../../context/GluestackComponentsContext';

export interface AppButtonProps {
  children: React.ReactNode;
  variant?: 'solid' | 'outline' | 'link';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  action?: 'primary' | 'secondary' | 'positive' | 'negative';
  disabled?: boolean;
  loading?: boolean;
  onPress?: () => void;
  /** Additional props passed to the underlying gluestack Button */
  [key: string]: unknown;
}

/**
 * Reusable Button that wraps gluestack-ui Button.
 * Use GluestackComponentsProvider in the host app and pass Button + ButtonText (and optionally ButtonSpinner).
 */
export function AppButton({
  children,
  variant = 'solid',
  size = 'md',
  action = 'primary',
  disabled = false,
  loading = false,
  onPress,
  ...rest
}: AppButtonProps) {
  const { Button: GluestackButton, ButtonText, ButtonSpinner } = useGluestackComponents();

  return (
    <GluestackButton
      variant={variant}
      size={size}
      action={action}
      isDisabled={disabled}
      onPress={onPress}
      {...rest}
    >
      {loading && ButtonSpinner ? <ButtonSpinner /> : null}
      <ButtonText>{children}</ButtonText>
    </GluestackButton>
  );
}
