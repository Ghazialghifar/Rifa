import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
const variants=cva("inline-flex min-h-12 items-center justify-center gap-2 rounded-[2px] px-5 text-sm font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50",{variants:{variant:{primary:"bg-plum text-white hover:bg-[#4f1425] hover:gap-3",secondary:"min-h-0 rounded-none border-b border-plum px-0 py-2 text-plum hover:italic",text:"underline underline-offset-4",danger:"bg-danger text-white"}},defaultVariants:{variant:"primary"}});
export function Button({className,variant,...props}:ButtonHTMLAttributes<HTMLButtonElement>&VariantProps<typeof variants>){return <button className={cn(variants({variant}),className)} {...props}/>}
