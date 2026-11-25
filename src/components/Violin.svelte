<script lang="ts">
  import { copy } from '../lib/data'
  import LinkedText from '../lib/LinkedText.svelte'

  const v = copy.violin
</script>

<section class="wrap section" aria-labelledby="pivot">
  <div class="band">
    <h2 id="pivot" class="h2">{v.heading}</h2>
    {#each v.paragraphs as para}<p><LinkedText text={para} link={v.link} /></p>{/each}
  </div>
</section>

<style>
  .band {
    padding: 3rem 1.5rem;
    border-radius: var(--radius);
    background: var(--ink);
    color: var(--paper);
  }
  @media (min-width: 768px) {
    .band { padding: 4.5rem 3.5rem; }
  }
  h2 { max-width: 18ch; }
  p { max-width: 46ch; margin-top: 1.5rem; font-size: 1.2rem; color: rgb(255 255 255 / 0.75); }
</style>
