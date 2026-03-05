'use client'

import { toast } from 'sonner'

function useToast() {
  return {
    toast: ({ title, description, variant }: { 
      title?: string
      description?: string
      variant?: 'default' | 'destructive'
    }) => {
      if (variant === 'destructive') {
        toast.error(title, { description })
      } else {
        toast(title, { description })
      }
    },
    dismiss: toast.dismiss,
  }
}

export { useToast, toast }