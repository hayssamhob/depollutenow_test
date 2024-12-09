declare module '@radix-ui/react-tabs' {
    import * as React from 'react';
  
    export interface TabsProps {
      defaultIndex?: number;
      orientation?: 'horizontal' | 'vertical';
      activationMode?: 'automatic' | 'manual';
      children: React.ReactNode;
    }
  
    export interface TabProps {
      value: string;
      disabled?: boolean;
      children: React.ReactNode;
    }
  
    export interface TabListProps {
      children: React.ReactNode;
    }
  
    export interface TabTriggerProps {
      children: React.ReactNode;
    }
  
    export interface TabContentProps {
      children: React.ReactNode;
    }
  
    export const Tabs: React.FC<TabsProps>;
    export const Tab: React.FC<TabProps>;
    export const TabList: React.FC<TabListProps>;
    export const TabTrigger: React.FC<TabTriggerProps>;
    export const TabContent: React.FC<TabContentProps>;
  }