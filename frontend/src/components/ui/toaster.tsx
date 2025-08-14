"use client"

import { Toast, ToastProvider, ToastViewport } from "@/components/ui/toast"
import { useToast } from "@/hooks/use-toast"

export function Toaster() {
  const { toasts, dismiss } = useToast()

  return (
    <ToastProvider>
      <ToastViewport>
        {toasts.map(function ({ id, title, description, variant, ...props }) {
          return (
            <Toast
              key={id}
              title={title}
              description={description}
              variant={variant}
              onClose={() => dismiss(id)}
              {...props}
            />
          )
        })}
      </ToastViewport>
    </ToastProvider>
  )
}