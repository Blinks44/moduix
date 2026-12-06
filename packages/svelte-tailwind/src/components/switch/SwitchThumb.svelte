<script lang="ts">
  import { SwitchThumb, type SwitchThumbProps } from '@ark-ui/svelte/switch';
  import { cn } from '@/lib/moduix/cn';

  let { class: className, ref = $bindable(null), ...props }: SwitchThumbProps = $props();
</script>

<SwitchThumb
  {...props}
  bind:ref
  class={cn(
    'absolute inset-y-0 start-0.5 my-auto inline-flex aspect-square h-[calc(100%-var(--moduix-spacing-0-5)*2)] [transform:translateX(0cqi)_translateX(0%)] items-center justify-center rounded-full bg-white text-muted-foreground shadow-sm transition-[transform,background-color,color] duration-normal ease-in-out data-[state=checked]:[transform:translateX(100cqi)_translateX(-100%)] data-[state=checked]:bg-primary-foreground data-[state=checked]:text-primary [&>svg]:size-[65%] data-[state=checked]:[&[dir=rtl]]:[transform:translateX(-100cqi)_translateX(100%)]',
    className,
  )}
  data-slot="switch-thumb"
/>