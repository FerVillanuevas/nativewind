import { ViewProps as RnViewProps, View as VwRn } from "react-native";

import { cn } from "@/lib/utils";
import { cva, VariantProps } from "class-variance-authority";

const ViewVariants = cva("", {
  variants: {
    items: {
      center: "items-center",
      end: "items-end",
    },
    justify: {
      center: "justify-center",
      end: "justify-end",
    },
    gap: {
      sm: "gap-2",
      md: "gap-4",
    },
    padding: {
      sm: "p-2",
      md: "p-4",
    },
    safe: {
      true: "pb-safe",
    },
    flex: {
      true: "flex flex-1",
    },
    horizontal: {
      true: "flex-row",
    },
    debug: {
      true: "border border-red-500",
    },
  },
});

export type ViewProps = RnViewProps & VariantProps<typeof ViewVariants>;

export default function View({
  className,
  items,
  gap,
  justify,
  padding,
  safe,
  horizontal,
  flex,
  debug,
  ...props
}: ViewProps) {
  return (
    <VwRn
      className={cn(
        ViewVariants({
          items,
          gap,
          justify,
          padding,
          safe,
          horizontal,
          flex,
          debug,
        }),
        className
      )}
      {...props}
    />
  );
}
