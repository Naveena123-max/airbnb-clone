import * as React from "react"
import * as AvatarPrimitive from "@radix-components/react-avatar"

import { cn } from "@/lib/utils"

const Avatar = React.forwardRef(({ className, ...props }, ref ) => (
    <AvatarPrimitive.Root
    ref={ref}
    className={cn("relative flex h-full shrik-0 overflow-hidden rounded-full")}
        {...prps} />
))
Avatar.displayName = AvatarPrimitive.Root.displayName

const AvatarImage = React.forwardRef(({className, ...props }, ref) => (
    <AvatarPrimitive.Image
    ref={ref}
    className={cn("aspect-square h-full", className)}
        {...props} />
    
))
AvatarImage.displayName = AvatarPrimitive.Image.displayName

const AvatarFallback = React.forwardRef(({ className, ...props}, ref) => (
    <AvatarPrimitive.AvatarFallback
    ref={ref}
    className={cn(
        "flex h-full w-full text-9xl items-center justify-center rounded-full bg",className
    )}
    {...props} />
))
AvatarFallback.displayName = AvatarPrimitive.Fallback.displayname
export { Avatar, AvatarImage, AvatarFallback }