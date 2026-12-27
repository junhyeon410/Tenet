import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { Icon, type IconName } from "@/components/icon"
import { cn } from "@/lib/utils"

// Figma "IconButton". 글자가 없어서 이름(label)이 꼭 필요하다
const iconButtonVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-md border border-transparent focus-visible:outline-2 focus-visible:outline-border-focus disabled:cursor-not-allowed disabled:text-icon-disabled aria-disabled:cursor-not-allowed",
  {
    variants: {
      variant: {
        secondary:
          "border-border-subtle bg-bg-control text-icon-primary hover:bg-bg-control-hover active:bg-bg-control-pressed disabled:bg-bg-disabled",
        invisible: "text-icon-secondary hover:bg-bg-hover active:bg-bg-pressed",
      },
      size: { small: "size-7", medium: "size-8" },
    },
    defaultVariants: { variant: "invisible", size: "medium" },
  }
)

export function IconButton({
  icon,
  label,
  variant,
  size,
  className,
  ...props
}: Omit<ButtonPrimitive.Props, "children"> &
  VariantProps<typeof iconButtonVariants> & { icon: IconName; label: string }) {
  return (
    <ButtonPrimitive
      aria-label={label}
      className={cn(iconButtonVariants({ variant, size }), className)}
      {...props}
    >
      <Icon name={icon} />
    </ButtonPrimitive>
  )
}
