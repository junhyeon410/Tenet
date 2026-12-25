import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

// Figma "Button". 동작은 shadcn(Base UI) 그대로 두고 모양만 Figma에 맞췄다.
// aria-disabled는 아직 기능이 없는 버튼용: 모양은 그대로 두고 누를 수 없게만 한다
const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-md border border-transparent whitespace-nowrap select-none focus-visible:outline-2 focus-visible:outline-border-focus disabled:cursor-not-allowed disabled:bg-bg-disabled disabled:text-text-disabled aria-disabled:cursor-not-allowed",
  {
    variants: {
      variant: {
        primary:
          "bg-bg-brand text-text-on-brand hover:bg-bg-brand-hover active:bg-bg-brand-pressed",
        secondary:
          "border-border-subtle bg-bg-control text-text-primary hover:bg-bg-control-hover active:bg-bg-control-pressed",
        invisible: "text-text-primary hover:bg-bg-hover active:bg-bg-pressed",
        danger:
          "border-border-subtle bg-bg-control text-text-danger hover:border-transparent hover:bg-bg-danger hover:text-text-on-brand active:bg-bg-danger-subtle active:text-text-danger",
      },
      size: {
        small: "h-7 gap-1 px-2 text-label-sm",
        medium: "h-8 gap-2 px-3 text-label-md",
        large: "h-9 gap-2 px-4 text-label-md",
        xlarge: "h-11 gap-2 px-6 text-label-md",
      },
    },
    defaultVariants: { variant: "secondary", size: "medium" },
  }
)

function Button({
  className,
  variant,
  size,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Button, buttonVariants }
