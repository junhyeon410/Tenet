import type { ComponentProps, ReactNode } from "react"
import { cn } from "@/lib/utils"

/** 입력칸이 같이 쓰는 모양. Figma "TextInput" · "Textarea" · "Select" · "DateField" */
export const fieldClassName =
  "w-full rounded-md border border-border-field bg-bg-control px-3 text-body-md text-text-primary placeholder:text-text-tertiary hover:bg-bg-control-hover"
/** 포커스 테두리는 입력칸 바깥 2px에 그린다 */
export const fieldFocusClassName = "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-border-focus"

// Figma "FormControl". 이름을 누르면 안의 입력칸으로 간다
export function FormControl({ label, htmlFor, children }: { label: string; htmlFor: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-1.5">
      <label id={`${htmlFor}-label`} htmlFor={htmlFor} className="text-label-md text-text-secondary">
        {label}
      </label>
      {children}
    </div>
  )
}

export function TextInput({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(fieldClassName, fieldFocusClassName, "h-8", className)} {...props} />
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea className={cn(fieldClassName, fieldFocusClassName, "block h-22 resize-none py-2", className)} {...props} />
  )
}
