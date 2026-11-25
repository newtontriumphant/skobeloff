<script lang="ts">
  type Name = 'github' | 'slack' | 'arrow' | 'up-right' | 'up' | 'menu' | 'close' | 'mail'
  let { name, size = 16 }: { name: Name; size?: number } = $props()
</script>

{#if name === 'github'}
  <svg width={size} height={size} viewBox="0 0 98 96" fill="currentColor" aria-hidden="true" focusable="false">
    <path
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-11.404-1.222-23.377-5.704-23.377-25.751 0-5.704 2.023-10.371 5.259-14.004-.405-1.06-2.267-6.437.485-13.397 0 0 4.287-1.304 13.912 5.378a48.32 48.32 0 0 1 12.68-1.712c4.287 0 8.655.571 12.68 1.712 9.626-6.682 13.913-5.378 13.913-5.378 2.752 6.96.89 12.337.485 13.397 3.316 3.633 5.26 8.3 5.26 14.004 0 20.047-11.974 24.447-23.458 25.751 1.94 1.548 3.6 4.482 3.6 9.126 0 6.519-.08 11.571-.08 13.212 0 1.304.89 2.853 3.316 2.362 19.412-6.519 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z"
    />
  </svg>
{:else if name === 'slack'}
  <svg width={size} height={size} viewBox="0 0 122 122" aria-hidden="true" focusable="false">
    <path d="M25.8 77a12.9 12.9 0 1 1-12.9-12.9h12.9V77z" fill="#E01E5A" />
    <path d="M32.3 77a12.9 12.9 0 0 1 25.8 0v32.3a12.9 12.9 0 0 1-25.8 0V77z" fill="#E01E5A" />
    <path d="M45.2 25.8a12.9 12.9 0 1 1 12.9-12.9v12.9H45.2z" fill="#36C5F0" />
    <path d="M45.2 32.3a12.9 12.9 0 0 1 0 25.8H12.9a12.9 12.9 0 0 1 0-25.8h32.3z" fill="#36C5F0" />
    <path d="M96.3 45.2a12.9 12.9 0 1 1 12.9 12.9H96.3V45.2z" fill="#2EB67D" />
    <path d="M89.8 45.2a12.9 12.9 0 0 1-25.8 0V12.9a12.9 12.9 0 0 1 25.8 0v32.3z" fill="#2EB67D" />
    <path d="M77 96.3a12.9 12.9 0 1 1-12.9 12.9V96.3H77z" fill="#ECB22E" />
    <path d="M77 89.8a12.9 12.9 0 0 1 0-25.8h32.3a12.9 12.9 0 0 1 0 25.8H77z" fill="#ECB22E" />
  </svg>
{:else}
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2.6"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    {#if name === 'arrow'}<path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
    {:else if name === 'up-right'}<path d="M7 17 17 7" /><path d="M8 7h9v9" />
    {:else if name === 'up'}<path d="M12 19V5" /><path d="m5 12 7-7 7 7" />
    {:else if name === 'menu'}<path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" />
    {:else if name === 'close'}<path d="M18 6 6 18" /><path d="m6 6 12 12" />
    {:else if name === 'mail'}<rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" />{/if}
  </svg>
{/if}
