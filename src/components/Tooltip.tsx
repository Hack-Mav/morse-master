import * as React from 'react';
import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import { useSettingsStore } from '../stores/settingsStore';

const TooltipProvider = TooltipPrimitive.Provider;
const Tooltip = TooltipPrimitive.Root;
const TooltipTrigger = TooltipPrimitive.Trigger;
const TooltipContent = TooltipPrimitive.Content;

export function CustomTooltip({ children, content, side = 'top' }: { children: React.ReactNode; content: string; side?: 'top' | 'bottom' | 'left' | 'right' }) {
  const { darkMode } = useSettingsStore();

  return (
    <TooltipProvider>
      <Tooltip delayDuration={200}>
        <TooltipTrigger asChild>
          {children}
        </TooltipTrigger>
        <TooltipContent
          side={side}
          sideOffset={16}
          className={`px-2 py-1 text-xs rounded-md shadow-lg ${
            darkMode 
              ? 'bg-dark-surface border border-dark-border text-dark-text' 
              : 'bg-light-surface border border-light-border text-light-text'
          }`}
        >
          {content}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
