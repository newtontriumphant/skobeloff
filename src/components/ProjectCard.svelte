<script lang="ts">
  import { kindLabel, type Project } from '../lib/data'
  import Icon from '../lib/Icon.svelte'

  let { project: p, ratio = '4 / 3', meta = true }: { project: Project; ratio?: string; meta?: boolean } = $props()
</script>

<a class="pc box hover" href={p.repo} target="_blank" rel="noopener noreferrer" aria-label="{p.name} - {p.tagline}">
  <img src={p.hero} alt="" loading="lazy" decoding="async" style="aspect-ratio:{ratio}" />
  <span class="txt">
    {#if meta}<span class="meta">{kindLabel(p.kind)} / {p.year}</span>{/if}
    <span class="name">{p.name}</span>
    <span class="tl">{p.tagline}</span>
    <span class="foot">
      <span class="stack">{(p.stack ?? []).slice(0, 3).join(' / ')}</span>
      <Icon name="up-right" size={18} />
    </span>
  </span>
</a>

<style>
  .pc { display: flex; flex-direction: column; width: 100%; overflow: hidden; text-align: left; }
  img {
    width: 100%;
    object-fit: cover;
    object-position: top left;
    border-bottom: var(--line) solid var(--ink);
  }
  .txt { display: flex; flex: 1; flex-direction: column; padding: 1rem 1.1rem 1.1rem; }
  @media (min-width: 640px) {
    .txt { padding: 1.25rem 1.4rem 1.4rem; }
  }
  .meta { margin-bottom: 0.3rem; color: var(--faint); font-size: 0.85rem; }
  .name { font-weight: 800; font-size: 1.5rem; line-height: 1.1; letter-spacing: -0.02em; }
  .tl { margin-top: 0.4rem; color: var(--muted); font-size: 0.97rem; line-height: 1.45; }
  .foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    margin-top: auto;
    padding-top: 1.25rem;
  }
  .stack { overflow: hidden; color: var(--faint); font-family: var(--mono); font-size: 0.78rem; text-overflow: ellipsis; white-space: nowrap; }
</style>
