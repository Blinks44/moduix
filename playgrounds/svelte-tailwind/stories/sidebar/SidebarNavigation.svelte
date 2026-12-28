<script lang="ts">
  import {
    Collapsible,
    CollapsibleContent,
    CollapsibleIndicator,
    CollapsibleTrigger,
  } from '@/components/collapsible';
  import {
    Menu,
    MenuContent,
    MenuItem,
    MenuPositioner,
    MenuTrigger,
    MenuViewport,
  } from '@/components/menu';
  import {
    SidebarCollapsedContent,
    SidebarContent,
    SidebarExpandedContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupAction,
    SidebarGroupHeader,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarInput,
    SidebarLabel,
    SidebarNavigationBadge,
    SidebarNavigationButton,
    SidebarNavigationItem,
    SidebarNavigationList,
    SidebarNavigationSubButton,
    SidebarNavigationSubItem,
    SidebarNavigationSubList,
    SidebarSeparator,
    SidebarTooltip,
  } from '@/components/sidebar';
  import { UiIcon } from '@/lib/moduix/icons/ui';
  import AccountMenu from './AccountMenu.svelte';
  import { classes } from './classes';
  import WorkspaceSelect from './WorkspaceSelect.svelte';

  let { accentClass }: { accentClass?: string } = $props();
</script>

<SidebarHeader>
  <div class={classes.headerStack}>
    <div class={classes.brand}>
      <span class={classes.brandMark} data-sidebar-icon>M</span>
      <SidebarLabel>moduix</SidebarLabel>
    </div>
    <SidebarInput aria-label="Search workspace" placeholder="Search" size="sm" />
  </div>
</SidebarHeader>
<SidebarContent>
  <SidebarGroup>
    <SidebarGroupHeader>
      <SidebarGroupLabel>Workspace</SidebarGroupLabel>
      <SidebarGroupAction
        aria-label="Create workspace item"
        title="Create workspace item"
        class={accentClass}
      >
        <UiIcon icon="plus" />
      </SidebarGroupAction>
    </SidebarGroupHeader>
    <SidebarNavigationList>
      <SidebarNavigationItem>
        <SidebarTooltip content="Overview">
          {#snippet children(tooltipProps)}
            <SidebarNavigationButton {...tooltipProps()} active class={accentClass}>
              {#snippet asChild(buttonProps)}
                <a {...buttonProps()} href="#overview">
                  <UiIcon icon="folder" /><SidebarLabel>Overview</SidebarLabel>
                </a>
              {/snippet}
            </SidebarNavigationButton>
          {/snippet}
        </SidebarTooltip>
        <SidebarNavigationBadge>12</SidebarNavigationBadge>
      </SidebarNavigationItem>
      <SidebarNavigationItem>
        <SidebarExpandedContent>
          <Collapsible defaultOpen class={classes.collapsible}>
            <SidebarTooltip content="Projects">
              {#snippet children(tooltipProps)}
                <CollapsibleTrigger>
                  {#snippet asChild(triggerProps)}
                    <SidebarNavigationButton {...tooltipProps(triggerProps())} class={accentClass}>
                      <UiIcon icon="folder" /><SidebarLabel>
                        Projects
                      </SidebarLabel><CollapsibleIndicator />
                    </SidebarNavigationButton>
                  {/snippet}
                </CollapsibleTrigger>
              {/snippet}
            </SidebarTooltip>
            <CollapsibleContent>
              <SidebarNavigationSubList>
                <SidebarNavigationSubItem>
                  <SidebarNavigationSubButton href="#website" class={accentClass}>
                    <SidebarLabel>Website</SidebarLabel>
                  </SidebarNavigationSubButton>
                  <SidebarNavigationBadge>3</SidebarNavigationBadge>
                </SidebarNavigationSubItem>
                <SidebarNavigationSubItem>
                  <SidebarNavigationSubButton href="#mobile" class={accentClass}>
                    <SidebarLabel>Mobile app</SidebarLabel>
                  </SidebarNavigationSubButton>
                </SidebarNavigationSubItem>
              </SidebarNavigationSubList>
            </CollapsibleContent>
          </Collapsible>
        </SidebarExpandedContent>
        <SidebarCollapsedContent>
          <Menu positioning={{ placement: 'right-start', gutter: 8, flip: false }}>
            <MenuTrigger>
              {#snippet asChild(triggerProps)}
                <SidebarNavigationButton
                  {...triggerProps()}
                  aria-label="Open projects"
                  title="Projects"
                  class={accentClass}
                >
                  <UiIcon icon="folder" />
                </SidebarNavigationButton>
              {/snippet}
            </MenuTrigger>
            <MenuPositioner>
              <MenuContent>
                <MenuViewport>
                  <MenuItem value="website">
                    {#snippet asChild(itemProps)}
                      <a {...itemProps()} href="#website">Website</a>
                    {/snippet}
                  </MenuItem>
                  <MenuItem value="mobile">
                    {#snippet asChild(itemProps)}
                      <a {...itemProps()} href="#mobile">Mobile app</a>
                    {/snippet}
                  </MenuItem>
                </MenuViewport>
              </MenuContent>
            </MenuPositioner>
          </Menu>
        </SidebarCollapsedContent>
      </SidebarNavigationItem>
      <SidebarNavigationItem>
        <SidebarTooltip content="Documents">
          {#snippet children(tooltipProps)}
            <SidebarNavigationButton {...tooltipProps()} class={accentClass}>
              {#snippet asChild(buttonProps)}
                <a {...buttonProps()} href="#documents">
                  <UiIcon icon="file" /><SidebarLabel>Documents</SidebarLabel>
                </a>
              {/snippet}
            </SidebarNavigationButton>
          {/snippet}
        </SidebarTooltip>
      </SidebarNavigationItem>
    </SidebarNavigationList>
  </SidebarGroup>
</SidebarContent>
<SidebarFooter class={classes.footerStack}>
  <SidebarSeparator />
  <SidebarNavigationList>
    <SidebarNavigationItem><WorkspaceSelect {accentClass} /></SidebarNavigationItem>
    <SidebarNavigationItem><AccountMenu {accentClass} /></SidebarNavigationItem>
  </SidebarNavigationList>
</SidebarFooter>