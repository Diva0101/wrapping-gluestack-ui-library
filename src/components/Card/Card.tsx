import React from 'react';
import { useGluestackComponents } from '../../context/GluestackComponentsContext';

export interface CardProps {
  children: React.ReactNode;
  /** Optional className / style for the container (gluestack Box supports className) */
  className?: string;
  /** Additional props passed to the underlying gluestack Box */
  [key: string]: unknown;
}

/**
 * Reusable Card that wraps gluestack-ui Box.
 * Use GluestackComponentsProvider in the host app and pass Box.
 */
export function Card({ children, className, ...rest }: CardProps) {
  const { Box } = useGluestackComponents();

  return (
    <Box
      className={className}
      {...rest}
    >
      {children}
    </Box>
  );
}
