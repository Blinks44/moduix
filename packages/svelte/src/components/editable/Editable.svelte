<script lang="ts">
  import { EditableRoot, type EditableRootProps } from '@ark-ui/svelte/editable';
  import { clsx } from 'clsx';
  import styles from './Editable.module.css';

  let {
    activationMode = 'dblclick',
    class: className,
    edit = $bindable(),
    ref = $bindable(null),
    value = $bindable(),
    ...props
  }: EditableRootProps = $props();
</script>

<EditableRoot
  {...props}
  bind:ref
  bind:value
  bind:edit
  {activationMode}
  class={clsx(styles.root, className)}
  data-slot="editable-root"
/>