<script lang="ts">
  import { copy, others } from '../lib/data'
  import ProjectCard from './ProjectCard.svelte'
</script>

<section class="wrap more">
  <h2>{copy.work.moreHeading}</h2>
  <ul class="cards">
    {#each others as p}
      <li><ProjectCard project={p} /></li>
    {/each}
  </ul>
</section>

<style>
  .more { padding-top: 5rem; }
  h2 { font-size: clamp(1.75rem, 3.2vw, 2.25rem); }

  .cards { margin-top: 2rem; }
</style>
