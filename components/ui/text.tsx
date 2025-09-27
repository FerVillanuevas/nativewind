import { cn } from "@/lib/utils";
import { cva, VariantProps } from "class-variance-authority";
import { Text as RnText, TextProps as RnTextProps } from "react-native";

const TextVariants = cva("text-base text-foreground", {
  variants: {
    size: {
      sm: "text-sm",
      md: "text-base",
      lg: "text-lg",
      "2xl": "text-2xl",
      "3xl": "text-3xl",
      "5xl": "text-5xl",
    },
    capitalize: {
      true: "capitalize",
    },
    bold: {
      true: "font-bold",
    },
    muted: {
      true: "text-muted-foreground",
    },
  },
});

type TextProps = VariantProps<typeof TextVariants> &
  RnTextProps & { truncate?: boolean };

export default function Text({
  className,
  size,
  capitalize,
  bold,
  muted,
  truncate,
  ...props
}: TextProps) {
  return (
    <RnText
      numberOfLines={truncate ? 1 : undefined}
      className={cn(TextVariants({ size, capitalize, bold, muted }), className)}
      {...props}
    />
  );
}
