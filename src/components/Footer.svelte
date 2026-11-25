<script lang="ts">
  import { copy } from '../lib/data'
  import Icon from '../lib/Icon.svelte'
  import LinkedText from '../lib/LinkedText.svelte'
</script>

<footer class="wrap">
  <div class="row">
    <p><LinkedText text={copy.footer.signoff} link={copy.footer.link} /></p>
    <a class="btn sm" href="#top">
      {copy.footer.backToTop}
      <Icon name="up" size={15} />
    </a>
  </div>
</footer>

<style>
  footer { margin-top: 4.5rem; padding-bottom: 3rem; }
  @media (min-width: 768px) {
    footer { margin-top: 7rem; }
  }
  .row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 1rem;
    padding-top: 2rem;
    border-top: 2px dashed var(--ink);
  }
  p { flex: 1 1 16rem; color: var(--faint); font-size: 0.92rem; }
</style>
