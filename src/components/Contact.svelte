<script lang="ts">
  import { copy } from '../lib/data'
  import Icon from '../lib/Icon.svelte'

  const profile = copy.profile
  const c = copy.contact
  let copied = $state(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      copied = true
      setTimeout(() => (copied = false), 1800)
    } catch {
    }
  }
</script>

<section id="contact" class="wrap section">
  <h2 class="h2">{c.heading}</h2>

  <div class="me box">
    <div class="who">
      <img src="/img/avatar.jpg" alt="" width="72" height="72" />
      <div>
        <p class="name">@{profile.handle}</p>
        <p class="handle">{c.handleNote}</p>
      </div>
    </div>

    <div class="mail">
      <a class="btn solid" href="mailto:{profile.email}"><span class="lbl"><Icon name="mail" size={16} /><span class="trunc">{profile.email}</span></span></a>
      <button type="button" class="btn" onclick={copyEmail} aria-live="polite">
        {copied ? c.copiedLabel : c.copyLabel}
      </button>
    </div>

    <a class="btn row" href={profile.slack} target="_blank" rel="noopener noreferrer">
      <span class="lbl"><Icon name="slack" size={16} /> {c.slackLabel}</span>
      <Icon name="up-right" size={15} />
    </a>
    <a class="btn row" href="https://github.com/{profile.github}" target="_blank" rel="noopener noreferrer">
      <span class="lbl"><Icon name="github" size={16} /> {c.githubLabel}</span>
      <Icon name="up-right" size={15} />
    </a>

    {#if c.availability}<p class="avail">{c.availability}</p>{/if}
  </div>
</section>

<style>
  .me { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.6rem; max-width: 30rem; margin-top: 2.25rem; padding: 1.1rem; }
  @media (min-width: 640px) {
    .me { padding: 2rem; }
  }
  .who { display: flex; align-items: center; gap: 1rem; margin-bottom: 0.6rem; }
  .who img {
    flex-shrink: 0;
    width: 72px;
    height: 72px;
    object-fit: cover;
    border: var(--line) solid var(--ink);
    border-radius: var(--radius-sm);
  }
  .name { font-weight: 800; font-size: 1.3rem; line-height: 1.1; }
  .handle { margin-top: 0.15rem; color: var(--faint); font-size: 0.9rem; }

  .mail { display: flex; flex-wrap: wrap; gap: 0.5rem; }
  .mail .solid { flex: 1 1 15rem; justify-content: flex-start; min-width: 0; }
  .mail button { flex: 1 0 auto; }
  @media (min-width: 640px) {
    .mail button { flex-grow: 0; }
  }
  @media (max-width: 639px) {
    .me .btn { padding-inline: 1.15rem; }
  }
  .trunc { overflow: hidden; text-overflow: ellipsis; }
  .row { justify-content: space-between; width: 100%; white-space: normal; text-align: left; }
  .lbl { display: flex; align-items: center; gap: 0.55rem; min-width: 0; }
  .lbl :global(svg),
  .row > :global(svg) { flex-shrink: 0; }

  .avail { margin-top: 0.6rem; color: var(--faint); font-size: 0.92rem; }
</style>
