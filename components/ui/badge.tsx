import Text from "@/components/ui/text";
import View, { ViewProps } from "@/components/ui/view";
import { cn } from "@/lib/utils";
import { cva, VariantProps } from "class-variance-authority";
import { createContext, useContext } from "react";
import { TextProps } from "react-native";

const BadgeVariants = cva("p-1 px-2 rounded-full", {
  variants: {
    variant: {
      secondary: "bg-secondary",
      destructive: "bg-destructive/5",
      ghost: "",
    },
  },
});

const TextVariants = cva("text-sm capitalize", {
  variants: {
    variant: {
      secondary: "text-secondary-foreground",
      destructive: "text-white",
      ghost: "",
    },
  },
});

type BadgeVariantsType = VariantProps<typeof BadgeVariants>;
type TextVariantsType = VariantProps<typeof TextVariants>;

const TextCtx = createContext<TextVariantsType>({
  variant: undefined,
});

function Badge({
  variant,
  className,
  ...props
}: BadgeVariantsType & ViewProps) {
  return (
    <TextCtx.Provider value={{ variant }}>
      <View className={cn(BadgeVariants({ variant }), className)} {...props} />
    </TextCtx.Provider>
  );
}

function BadgeText({ className, ...props }: TextVariantsType & TextProps) {
  const { variant } = useContext(TextCtx);

  return (
    <Text className={cn(TextVariants({ variant }), className)} {...props} />
  );
}

export { Badge, BadgeText };
