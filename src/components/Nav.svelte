<script lang="ts">
  import { copy } from '../lib/data'
  import Icon from '../lib/Icon.svelte'

  const SECTIONS = copy.nav.sections
  let active = $state('top')
  let open = $state(false)

  $effect(() => {
    const ids = ['top', ...SECTIONS.map((s) => s.id)]
    const update = () => {
      const line = innerHeight * 0.35
      let current = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) current = ids[ids.length - 1]
      active = current
    }
    update()
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    return () => {
      removeEventListener('scroll', update)
      removeEventListener('resize', update)
    }
  })
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && (open = false)} />

<header>
  <a href="#top" class="home" aria-label={copy.nav.homeLabel}>{copy.nav.brand}</a>

  <nav class="desk" aria-label={copy.nav.sectionsLabel}>
    {#each SECTIONS as s}
      <a class="btn sm" class:solid={active === s.id} href="#{s.id}" aria-current={active === s.id ? 'true' : undefined}>
        {s.label}
      </a>
    {/each}
    <a class="btn sm round" href="https://github.com/{copy.profile.github}" target="_blank" rel="noopener noreferrer" aria-label={copy.nav.githubLabel}>
      <Icon name="github" size={17} />
    </a>
  </nav>

  <button
    type="button"
    class="burger"
    aria-expanded={open}
    aria-controls="mobile-nav"
    aria-label={copy.nav.menuLabel}
    onclick={() => (open = !open)}
  >
    <Icon name="menu" size={20} />
  </button>
</header>

<div id="mobile-nav" class="drawer" class:open aria-hidden={!open} inert={!open}>
  <div class="dtop">
    <button type="button" class="burger" aria-label={copy.nav.closeMenuLabel} onclick={() => (open = false)}>
      <Icon name="close" size={20} />
    </button>
  </div>
  <nav aria-label={copy.nav.sectionsLabel}>
    {#each SECTIONS as s}
      <a class="btn" class:solid={active === s.id} href="#{s.id}" onclick={() => (open = false)}>{s.label}</a>
    {/each}
    <a class="btn" href="https://github.com/{copy.profile.github}" target="_blank" rel="noopener noreferrer">
      <Icon name="github" size={17} />
      {copy.nav.githubLabel}
    </a>
  </nav>
</div>
{#if open}
  <button type="button" class="scrim" aria-label={copy.nav.closeMenuLabel} tabindex="-1" onclick={() => (open = false)}></button>
{/if}

<style>
  header {
    position: fixed;
    inset: 0 0 auto;
    z-index: 50;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.85rem 1.5rem;
    background: var(--paper);
  }
  @media (min-width: 768px) {
    header { padding: 1rem 3rem; }
  }
  .home {
    font-weight: 800;
    font-size: 1.35rem;
    letter-spacing: -0.03em;
    white-space: nowrap;
  }

  .desk { display: none; align-items: center; gap: 0.5rem; }

  .burger {
    display: grid;
    place-items: center;
    width: 2.6rem;
    height: 2.6rem;
    border: var(--line) solid var(--ink);
    border-radius: 0.6rem;
  }
  .burger:hover { border-style: dashed; }
  @media (min-width: 820px) {
    .desk { display: flex; }
    header > .burger { display: none; }
  }

  .drawer {
    position: fixed;
    inset: 0 0 0 auto;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 18rem;
    border-left: var(--line) solid var(--ink);
    background: var(--paper);
    translate: 100% 0;
    transition: translate 0.3s ease-in-out;
  }
  .drawer.open { translate: 0 0; }
  .dtop { display: flex; justify-content: flex-end; padding: 1rem; }
  .drawer nav { display: flex; flex-direction: column; gap: 0.5rem; padding: 0 1rem 1rem; }
  .drawer .btn { justify-content: flex-start; }

  .scrim { position: fixed; inset: 0; z-index: 55; background: rgb(0 0 0 / 0.15); cursor: default; }
</style>
