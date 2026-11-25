<script lang="ts">
  import { copy } from './lib/data'
  import Nav from './components/Nav.svelte'
  import Hero from './components/Hero.svelte'
  import Flagships from './components/Flagships.svelte'
  import Work from './components/Work.svelte'
  import Violin from './components/Violin.svelte'
  import Toolbelt from './components/Toolbelt.svelte'
  import Events from './components/Events.svelte'
  import Contact from './components/Contact.svelte'
  import Footer from './components/Footer.svelte'
</script>

<a class="skip btn solid sm" href="#work">{copy.nav.skipLink}</a>

<Nav />
<main>
  <Hero />
  <Flagships />
  <Work />
  <Violin />
  <Toolbelt />
  <Events />
  <Contact />
</main>
<Footer />

<style>
  .skip { position: fixed; top: -100px; left: 12px; z-index: 100; }
  .skip:focus { top: 12px; }
</style>
