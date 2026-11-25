<script lang="ts">
  import { copy, flagships, metaLine, SPEC_KEYS, specLabel } from '../lib/data'
  import Icon from '../lib/Icon.svelte'
  import Video from './Video.svelte'
</script>

<section id="work" class="wrap section first">
  <h2 class="h2">{copy.work.heading}</h2>

  <div class="list">
    {#each flagships as p, i}
      <article class="flag box" class:flip={i % 2 === 1} class:wide={!!p.embed}>
        {#if p.embed}
          <div class="shot-video"><Video {...p.embed} /></div>
        {:else}
          <a class="shot" href={p.repo} target="_blank" rel="noopener noreferrer" aria-label="{p.name} - {p.tagline}">
            <img src={p.hero} alt="" loading="lazy" decoding="async" />
          </a>
        {/if}

        <div class="text">
          <p class="meta">{metaLine(p)}</p>

          <h3>{p.name}</h3>
          <p class="tagline">{p.tagline}</p>

          <div class="body">
            {#each p.body ?? [] as para}<p>{para}</p>{/each}
          </div>
        </div>

        <dl class="specs">
          {#each SPEC_KEYS as k}
            <div>
              <dt>{specLabel(k)}</dt>
              <dd>{p.specs?.[k]}</dd>
            </div>
          {/each}
        </dl>

        <div class="ctas">
          <a class="btn solid" href={p.repo} target="_blank" rel="noopener noreferrer">
            <Icon name="github" size={16} />
            {copy.work.sourceLabel}
          </a>
          {#if p.video}
            <a class="btn" href={p.video} target="_blank" rel="noopener noreferrer">{copy.work.videoLabel}</a>
          {/if}
        </div>
      </article>
    {/each}
  </div>
</section>

<style>
  .first { padding-top: 3.5rem; }
  .list { display: grid; gap: 1.5rem; margin-top: 2.25rem; }
  @media (min-width: 640px) {
    .first { padding-top: 5rem; }
    .list { gap: 2rem; margin-top: 3.5rem; }
  }

  .flag {
    display: grid;
    align-items: start;
    gap: 1.5rem;
    padding: 0.85rem;
  }
  @media (min-width: 640px) {
    .flag { gap: 2rem; padding: 1.75rem; }
  }
  @media (min-width: 1024px) {
    .flag { grid-template-columns: 26rem minmax(0, 1fr); gap: 1.75rem 3rem; padding: 2rem; }
    .flag.wide .shot-video { margin-bottom: 1.25rem; }
    .flag.flip { grid-template-columns: minmax(0, 1fr) 26rem; }
    .flag.flip .shot { order: 2; }
    .flag.wide, .flag.wide.flip { grid-template-columns: minmax(0, 1fr); }
  }

  .shot {
    display: block;
    width: 100%;
    overflow: hidden;
    border: var(--line) solid var(--ink);
    border-radius: var(--radius-sm);
  }
  .shot:hover { border-style: dashed; }
  .shot img { width: 100%; aspect-ratio: 902 / 1058; object-fit: cover; }

  .text { padding: 0.25rem 0.25rem 0.5rem; }
  .meta { color: var(--faint); font-size: 0.9rem; }

  h3 { margin-top: 0.75rem; font-size: clamp(2.1rem, 5vw, 3.4rem); }
  .tagline { margin-top: 0.4rem; font-weight: 700; font-size: 1.2rem; line-height: 1.35; }
  .body { display: grid; gap: 1rem; max-width: 56ch; margin-top: 1.25rem; color: var(--muted); }

  .specs {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(7.5rem, 1fr));
    gap: 1rem;
    padding-top: 1.25rem;
    border-top: 2px dashed var(--ink);
  }
  dt { color: var(--faint); font-size: 0.85rem; }
  dd { margin-top: 0.15rem; font-weight: 700; font-size: 0.98rem; line-height: 1.3; }

  .ctas { display: flex; flex-wrap: wrap; gap: 0.6rem; }
  .specs,
  .ctas { grid-column: 1 / -1; order: 3; margin-inline: 0.25rem; }
</style>
