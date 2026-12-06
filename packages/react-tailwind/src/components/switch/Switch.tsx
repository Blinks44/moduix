'use client';

import { Switch as SwitchPrimitive, useSwitch, useSwitchContext } from '@ark-ui/react/switch';
import type { ComponentProps, ComponentRef, ReactNode } from 'react';
import { forwardRef } from 'react';
import { cn } from '@/lib/moduix/cn';

type SwitchSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
type SwitchRootProps = ComponentProps<typeof SwitchPrimitive.Root> & {
  hiddenInput?: boolean;
  hiddenInputProps?: ComponentProps<typeof SwitchPrimitive.HiddenInput>;
  label?: ReactNode;
  size?: SwitchSize;
};
type SwitchRootProviderProps = ComponentProps<typeof SwitchPrimitive.RootProvider> & {
  size?: SwitchSize;
};

const Switch = forwardRef<ComponentRef<typeof SwitchPrimitive.Root>, SwitchRootProps>(
  function Switch(
    { asChild, children, className, hiddenInput, hiddenInputProps, label, size = 'md', ...props },
    ref,
  ) {
    const content = asChild ? (
      children
    ) : children === undefined ? (
      <>
        <SwitchControl />
        {label != null ? <SwitchLabel>{label}</SwitchLabel> : null}
        {hiddenInput !== false ? <SwitchHiddenInput {...hiddenInputProps} /> : null}
      </>
    ) : (
      <>
        {children}
        {hiddenInput ? <SwitchHiddenInput {...hiddenInputProps} /> : null}
      </>
    );

    return (
      <SwitchPrimitive.Root
        ref={ref}
        asChild={asChild}
        className={cn(
          'group/switch inline-flex w-fit cursor-pointer items-center gap-2 align-middle text-foreground data-disabled:cursor-default data-disabled:opacity-disabled data-readonly:cursor-default',
          className,
        )}
        {...props}
        data-size={size}
        data-slot="switch-root"
      >
        {content}
      </SwitchPrimitive.Root>
    );
  },
);

const SwitchRootProvider = forwardRef<
  ComponentRef<typeof SwitchPrimitive.RootProvider>,
  SwitchRootProviderProps
>(function SwitchRootProvider({ className, size = 'md', ...props }, ref) {
  return (
    <SwitchPrimitive.RootProvider
      ref={ref}
      className={cn(
        'group/switch inline-flex w-fit cursor-pointer items-center gap-2 align-middle text-foreground data-disabled:cursor-default data-disabled:opacity-disabled data-readonly:cursor-default',
        className,
      )}
      {...props}
      data-size={size}
      data-slot="switch-root-provider"
    />
  );
});

const SwitchControl = forwardRef<
  ComponentRef<typeof SwitchPrimitive.Control>,
  ComponentProps<typeof SwitchPrimitive.Control>
>(function SwitchControl({ className, children, ...props }, ref) {
  return (
    <SwitchPrimitive.Control
      ref={ref}
      className={cn(
        '@container relative inline-flex h-control-xs w-11 shrink-0 rounded-full border border-transparent bg-[color-mix(in_oklab,var(--color-input)_40%,var(--color-background))] p-0.5 transition-[background-color,border-color] duration-normal ease-in-out select-none group-data-[size=lg]/switch:h-[1.75rem] group-data-[size=lg]/switch:w-13 group-data-[size=sm]/switch:h-[1.25rem] group-data-[size=sm]/switch:w-9 group-data-[size=xl]/switch:h-control-sm group-data-[size=xl]/switch:w-15 group-data-[size=xs]/switch:h-[1rem] group-data-[size=xs]/switch:w-7 data-focus-visible:outline-focus-inset data-focus-visible:outline-offset-1 data-focus-visible:outline-ring data-invalid:border-destructive data-invalid:data-focus-visible:outline-destructive data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:data-invalid:border-destructive not-data-disabled:not-data-readonly:data-[state=unchecked]:data-hover:bg-[color-mix(in_oklab,var(--color-input)_55%,var(--color-background))]',
        className,
      )}
      {...props}
      data-slot="switch-control"
    >
      {children ?? <SwitchThumb />}
    </SwitchPrimitive.Control>
  );
});

const SwitchThumb = forwardRef<
  ComponentRef<typeof SwitchPrimitive.Thumb>,
  ComponentProps<typeof SwitchPrimitive.Thumb>
>(function SwitchThumb({ className, ...props }, ref) {
  return (
    <SwitchPrimitive.Thumb
      ref={ref}
      className={cn(
        'absolute inset-y-0 start-0.5 my-auto inline-flex aspect-square h-[calc(100%-var(--moduix-spacing-0-5)*2)] [transform:translateX(0cqi)_translateX(0%)] items-center justify-center rounded-full bg-white text-muted-foreground shadow-sm transition-[transform,background-color,color] duration-normal ease-in-out data-[state=checked]:[transform:translateX(100cqi)_translateX(-100%)] data-[state=checked]:bg-primary-foreground data-[state=checked]:text-primary [&>svg]:size-[65%] data-[state=checked]:[&[dir=rtl]]:[transform:translateX(-100cqi)_translateX(100%)]',
        className,
      )}
      {...props}
      data-slot="switch-thumb"
    />
  );
});

const SwitchLabel = forwardRef<
  ComponentRef<typeof SwitchPrimitive.Label>,
  ComponentProps<typeof SwitchPrimitive.Label>
>(function SwitchLabel({ className, ...props }, ref) {
  return (
    <SwitchPrimitive.Label
      ref={ref}
      className={cn('text-sm leading-5 font-medium select-none', className)}
      {...props}
      data-slot="switch-label"
    />
  );
});

const SwitchContext = SwitchPrimitive.Context;
const SwitchHiddenInput = SwitchPrimitive.HiddenInput;

export {
  Switch,
  SwitchContext,
  SwitchControl,
  SwitchHiddenInput,
  SwitchLabel,
  SwitchRootProvider,
  SwitchThumb,
  useSwitch,
  useSwitchContext,
};
export type {
  SwitchCheckedChangeDetails,
  SwitchContextProps,
  SwitchControlProps,
  SwitchHiddenInputProps,
  SwitchLabelProps,
  SwitchThumbProps,
  UseSwitchContext,
  UseSwitchProps,
  UseSwitchReturn,
} from '@ark-ui/react/switch';
export type { SwitchRootProps, SwitchRootProviderProps, SwitchSize };