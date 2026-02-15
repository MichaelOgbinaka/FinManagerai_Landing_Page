import { ReactNode } from 'react';

export interface SectionProps {
  id?: string;
  className?: string;
  children: ReactNode;
}

export interface RevealProps {
  children: ReactNode;
  width?: "fit-content" | "100%";
  delay?: number;
}

export interface FeatureCardProps {
  title: string;
  description: string;
  icon?: ReactNode;
  delay?: number;
}

export interface ProductProps {
  title: string;
  headline: string;
  problem: string;
  solution: string;
  target: string;
  cta: string;
  pricing?: string;
  isSecondary?: boolean;
}