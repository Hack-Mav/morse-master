import * as React from 'react';
import * as AlertDialogPrimitive from '@radix-ui/react-alert-dialog';
import { useSettingsStore } from '../stores/settingsStore';

const AlertDialog = AlertDialogPrimitive.Root;
const AlertDialogTrigger = AlertDialogPrimitive.Trigger;
const AlertDialogPortal = AlertDialogPrimitive.Portal;
const AlertDialogOverlay = AlertDialogPrimitive.Overlay;
const AlertDialogContent = AlertDialogPrimitive.Content;
const AlertDialogTitle = AlertDialogPrimitive.Title;
const AlertDialogDescription = AlertDialogPrimitive.Description;
const AlertDialogAction = AlertDialogPrimitive.Action;
const AlertDialogCancel = AlertDialogPrimitive.Cancel;

export function ConfirmDialog({ 
  children, 
  title, 
  description, 
  onConfirm,
  confirmText = "Confirm",
  cancelText = "Cancel"
}: { 
  children: React.ReactNode;
  title: string;
  description: string;
  onConfirm: () => void;
  confirmText?: string;
  cancelText?: string;
}) {
  const { darkMode } = useSettingsStore();

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        {children}
      </AlertDialogTrigger>
      <AlertDialogPortal>
        <AlertDialogOverlay className={`fixed inset-0 z-50 bg-black/50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0`} />
        <AlertDialogContent className={`fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg ${
          darkMode 
            ? 'bg-dark-surface border-dark-border text-dark-text' 
            : 'bg-light-surface border-light-border text-light-text'
        }`}>
          <AlertDialogTitle className="text-lg font-semibold">
            {title}
          </AlertDialogTitle>
          <AlertDialogDescription className={`text-sm ${
            darkMode ? 'text-dark-textMuted' : 'text-light-textMuted'
          }`}>
            {description}
          </AlertDialogDescription>
          <div className="flex justify-end space-x-2">
            <AlertDialogCancel className={`px-4 py-2 rounded-md transition-colors ${
              darkMode 
                ? 'bg-dark-bg text-dark-text hover:bg-dark-bg/80' 
                : 'bg-light-bg text-light-text hover:bg-light-bg/80'
            }`}>
              {cancelText}
            </AlertDialogCancel>
            <AlertDialogAction 
              onClick={onConfirm}
              className={`px-4 py-2 rounded-md transition-colors ${
                darkMode 
                  ? 'bg-dark-error text-white hover:bg-dark-error/80' 
                  : 'bg-light-error text-white hover:bg-light-error/80'
              }`}
            >
              {confirmText}
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialogPortal>
    </AlertDialog>
  );
}
