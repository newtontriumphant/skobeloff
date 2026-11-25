<script lang="ts">
  import { bySlug, copy } from '../lib/data'
  import Icon from '../lib/Icon.svelte'

  const t = copy.hero
  const photoHref = bySlug(t.photo.project)?.repo
</script>

<section id="top" class="wrap hero">
  <div class="words">
    <h1>{t.name.join(' ')}</h1>

    <div class="lines">
      {#each t.lines as l}
        <p><strong>{l.k}:</strong> {l.v}</p>
      {/each}
    </div>

    <div class="ctas">
      <a href="#contact" class="btn solid">
        {t.cta}
        <Icon name="arrow" size={18} />
      </a>
    </div>
  </div>

  <a class="photo box hover" href={photoHref} target="_blank" rel="noopener noreferrer" aria-label={t.photo.label}>
    <img src={t.photo.src} alt={t.photo.alt} width={t.photo.width} height={t.photo.height} loading="lazy" fetchpriority="high" />
  </a>
</section>

<style>
  .hero {
    display: grid;
    gap: 3rem;
    align-items: start;
    padding-top: 9rem;
  }
  @media (min-width: 1024px) {
    .hero { grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); gap: 3.5rem; padding-top: 8rem; }
  }

  h1 {
    font-size: clamp(3.75rem, 11vw, 7rem);
    line-height: 0.92;
    letter-spacing: -0.045em;
  }
  .lines {
    display: grid;
    gap: 0.25rem;
    margin-top: 1.75rem;
    font-size: clamp(1.15rem, 2vw, 1.3rem);
  }
  .ctas { display: flex; flex-wrap: wrap; gap: 0.6rem; margin-top: 2.25rem; }

  .photo { display: none; width: 100%; overflow: hidden; }
  .photo img { width: 100%; height: auto; }
  @media (min-width: 1024px) {
    .photo { display: block; }
  }
</style>
