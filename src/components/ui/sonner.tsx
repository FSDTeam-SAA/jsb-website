"use client"

import { Toaster as Sonner, type ToasterProps } from "sonner"
import { CircleCheckIcon, InfoIcon, TriangleAlertIcon, OctagonXIcon, Loader2Icon } from "lucide-react"

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="light"
      position="top-right"
      offset={{ top: 88, right: 20 }}
      mobileOffset={{ top: 84, right: 16, left: 16 }}
      className="toaster group"
      icons={{
        success: (
          <CircleCheckIcon className="size-4 text-[#05976a]" />
        ),
        info: (
          <InfoIcon className="size-4 text-[#087ce7]" />
        ),
        warning: (
          <TriangleAlertIcon className="size-4 text-[#b7791f]" />
        ),
        error: (
          <OctagonXIcon className="size-4 text-[#d92d20]" />
        ),
        loading: (
          <Loader2Icon className="size-4 animate-spin text-[#087ce7]" />
        ),
      }}
      style={
        {
          "--normal-bg": "#ffffff",
          "--normal-text": "#0f1839",
          "--normal-border": "#d9e5f2",
          "--border-radius": "12px",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast:
            "cn-toast !bg-white !text-[#0f1839] !border !border-[#d9e5f2] !shadow-[0_12px_28px_rgba(16,65,112,0.16)] !rounded-xl",
          success: "!bg-[#f4fbf7] !border-[#a7dfc4] !text-[#0c3b28]",
          error: "!bg-[#fff7f7] !border-[#f3baba] !text-[#8c1d18]",
          warning: "!bg-[#fffaf0] !border-[#f3d9a4] !text-[#734300]",
          info: "!bg-[#f4f9ff] !border-[#bcd8f2] !text-[#104170]",
          title: "!text-[13px] !font-semibold",
          description: "!text-xs !text-[#475467]",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
