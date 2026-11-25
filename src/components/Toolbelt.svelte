<script lang="ts">
  import { copy, tools } from '../lib/data'
  import ProjectCard from './ProjectCard.svelte'
</script>

<section id="toolbelt" class="wrap section">
  <h2 class="h2">{copy.toolbelt.heading}</h2>
  <ul class="cards">
    {#each tools as p}
      <li><ProjectCard project={p} ratio="1400 / 830" meta={false} /></li>
    {/each}
  </ul>
</section>

