import { Switch as SwitchPrimitive, useSwitch, useSwitchContext } from '@ark-ui/solid/switch';
import type { ComponentProps, JSX } from 'solid-js';
import { Show, children, splitProps } from 'solid-js';
import { cn } from '@/lib/moduix/cn';

type SwitchSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
type SwitchRootProps = ComponentProps<typeof SwitchPrimitive.Root> & {
  hiddenInput?: boolean;
  hiddenInputProps?: ComponentProps<typeof SwitchPrimitive.HiddenInput>;
  label?: JSX.Element;
  size?: SwitchSize;
};
type SwitchRootProviderProps = ComponentProps<typeof SwitchPrimitive.RootProvider> & {
  size?: SwitchSize;
};

function Switch(props: SwitchRootProps) {
  const [local, others] = splitProps(props, [
    'asChild',
    'children',
    'class',
    'hiddenInput',
    'hiddenInputProps',
    'label',
    'size',
  ]);
  const rootClass = () =>
    cn(
      'group/switch inline-flex w-fit cursor-pointer items-center gap-2 align-middle text-foreground data-disabled:cursor-default data-disabled:opacity-disabled data-readonly:cursor-default',
      local.class,
    );

  return (
    <Show
      when={local.asChild}
      fallback={
        <SwitchPrimitive.Root
          class={rootClass()}
          {...others}
          data-size={local.size ?? 'md'}
          data-slot="switch-root"
        >
          <Show
            when={local.children === undefined}
            fallback={
              <>
                {local.children}
                <Show when={local.hiddenInput}>
                  <SwitchHiddenInput {...local.hiddenInputProps} />
                </Show>
              </>
            }
          >
            <SwitchControl />
            <Show when={local.label != null}>
              <SwitchLabel>{local.label}</SwitchLabel>
            </Show>
            <Show when={local.hiddenInput !== false}>
              <SwitchHiddenInput {...local.hiddenInputProps} />
            </Show>
          </Show>
        </SwitchPrimitive.Root>
      }
    >
      <SwitchPrimitive.Root
        asChild={local.asChild}
        class={rootClass()}
        {...others}
        data-size={local.size ?? 'md'}
        data-slot="switch-root"
      >
        {local.children}
      </SwitchPrimitive.Root>
    </Show>
  );
}

function SwitchRootProvider(props: SwitchRootProviderProps) {
  const [local, others] = splitProps(props, ['children', 'class', 'size']);

  return (
    <SwitchPrimitive.RootProvider
      class={cn(
        'group/switch inline-flex w-fit cursor-pointer items-center gap-2 align-middle text-foreground data-disabled:cursor-default data-disabled:opacity-disabled data-readonly:cursor-default',
        local.class,
      )}
      {...others}
      data-size={local.size ?? 'md'}
      data-slot="switch-root-provider"
    >
      {local.children}
    </SwitchPrimitive.RootProvider>
  );
}

function SwitchControl(props: ComponentProps<typeof SwitchPrimitive.Control>) {
  const [local, others] = splitProps(props, ['children', 'class']);
  const resolvedChildren = children(() => local.children);

  return (
    <SwitchPrimitive.Control
      class={cn(
        '@container relative inline-flex h-control-xs w-11 shrink-0 rounded-full border border-transparent bg-[color-mix(in_oklab,var(--color-input)_40%,var(--color-background))] p-0.5 transition-[background-color,border-color] duration-normal ease-in-out select-none group-data-[size=lg]/switch:h-[1.75rem] group-data-[size=lg]/switch:w-13 group-data-[size=sm]/switch:h-[1.25rem] group-data-[size=sm]/switch:w-9 group-data-[size=xl]/switch:h-control-sm group-data-[size=xl]/switch:w-15 group-data-[size=xs]/switch:h-[1rem] group-data-[size=xs]/switch:w-7 data-focus-visible:outline-focus-inset data-focus-visible:outline-offset-1 data-focus-visible:outline-ring data-invalid:border-destructive data-invalid:data-focus-visible:outline-destructive data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:data-invalid:border-destructive not-data-disabled:not-data-readonly:data-[state=unchecked]:data-hover:bg-[color-mix(in_oklab,var(--color-input)_55%,var(--color-background))]',
        local.class,
      )}
      {...others}
      data-slot="switch-control"
    >
      {resolvedChildren() ?? <SwitchThumb />}
    </SwitchPrimitive.Control>
  );
}

function SwitchThumb(props: ComponentProps<typeof SwitchPrimitive.Thumb>) {
  const [local, others] = splitProps(props, ['class']);

  return (
    <SwitchPrimitive.Thumb
      class={cn(
        'absolute inset-y-0 start-0.5 my-auto inline-flex aspect-square h-[calc(100%-var(--moduix-spacing-0-5)*2)] [transform:translateX(0cqi)_translateX(0%)] items-center justify-center rounded-full bg-white text-muted-foreground shadow-sm transition-[transform,background-color,color] duration-normal ease-in-out data-[state=checked]:[transform:translateX(100cqi)_translateX(-100%)] data-[state=checked]:bg-primary-foreground data-[state=checked]:text-primary [&>svg]:size-[65%] data-[state=checked]:[&[dir=rtl]]:[transform:translateX(-100cqi)_translateX(100%)]',
        local.class,
      )}
      {...others}
      data-slot="switch-thumb"
    />
  );
}

function SwitchLabel(props: ComponentProps<typeof SwitchPrimitive.Label>) {
  const [local, others] = splitProps(props, ['class']);

  return (
    <SwitchPrimitive.Label
      class={cn('text-sm leading-5 font-medium select-none', local.class)}
      {...others}
      data-slot="switch-label"
    />
  );
}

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
} from '@ark-ui/solid/switch';
export type { SwitchRootProps, SwitchRootProviderProps, SwitchSize };