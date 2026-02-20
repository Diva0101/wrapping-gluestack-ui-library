import React from 'react';
import { useGluestackComponents } from '../../context/GluestackComponentsContext';

export interface AppCheckboxProps {
  /** Label text shown next to the checkbox */
  label: React.ReactNode;
  /** Controlled checked state */
  checked?: boolean;
  /** Uncontrolled default checked state */
  defaultChecked?: boolean;
  /** Called when checked state changes */
  onChange?: (checked: boolean) => void;
  /** Disable the checkbox */
  disabled?: boolean;
  /** Show invalid/error state */
  invalid?: boolean;
  /** Size: sm, md, lg */
  size?: 'sm' | 'md' | 'lg';
  /** Value for form submission (e.g. in CheckboxGroup) */
  value?: string;
  /** Additional props passed to the underlying gluestack Checkbox */
  [key: string]: unknown;
}

/**
 * Reusable Checkbox that wraps gluestack-ui Checkbox.
 * Use GluestackComponentsProvider and pass Checkbox, CheckboxIndicator, CheckboxIcon, CheckboxLabel.
 */
export function AppCheckbox({
  label,
  checked,
  defaultChecked,
  onChange,
  disabled = false,
  invalid = false,
  size = 'md',
  value,
  ...rest
}: AppCheckboxProps) {
  const {
    Checkbox: GluestackCheckbox,
    CheckboxIndicator,
    CheckboxIcon,
    CheckboxLabel,
  } = useGluestackComponents();

  return (
    <GluestackCheckbox
      value={value}
      isChecked={checked}
      defaultIsChecked={defaultChecked}
      isDisabled={disabled}
      isInvalid={invalid}
      size={size}
      onChange={onChange}
      {...rest}
    >
      <CheckboxIndicator>
        <CheckboxIcon />
      </CheckboxIndicator>
      <CheckboxLabel>{label}</CheckboxLabel>
    </GluestackCheckbox>
  );
}
