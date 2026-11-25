<script lang="ts">
  import { copy, events, reviewStats } from '../lib/data'
  import Icon from '../lib/Icon.svelte'

  const e = copy.events
  const WHITE_LOGOS = new Set(['haven'])
</script>

<section id="events" class="wrap section">
  <h2 class="h2">{e.heading}</h2>

  <ul class="evs">
    {#each events as ev, i}
      <li>
        <a class="ev box hover" href={ev.href} target="_blank" rel="noopener noreferrer">
          <span class="dates">{ev.dates}</span>
          <span class="logo">
            {#if ev.logo}<img src={ev.logo} alt="" loading="lazy" class:ink={WHITE_LOGOS.has(ev.brand)} />{/if}
          </span>
          <h3>{ev.name}</h3>
          <p class="role">{ev.role}</p>
          <p class="detail">{ev.detail}</p>
          <dl class="stats">
            {#each ev.stats as s}
              <div><dt>{s.v}</dt><dd>{s.k}</dd></div>
            {/each}
          </dl>
          <p class="where">
            <span>{ev.venue} / {ev.city}</span>
            <Icon name="up-right" size={16} />
          </p>
        </a>
      </li>
    {/each}
  </ul>

  <div class="reviews">
    <h3 class="rh">{e.reviewsHeading}</h3>
    <dl class="big">
      {#each reviewStats as s}
        <div>
          <dt class="sr-only">{s.label}</dt>
          <dd>
            <span class="n">{s.value}</span>
            <span class="lbl">{s.label}</span>
            {#if s.note}<span class="note">{s.note}</span>{/if}
          </dd>
        </div>
      {/each}
    </dl>

    <dl class="roles">
      {#each e.roles as r, i}
        <div class="rc box hover">
          <dt>{r.title}</dt>
          <dd class="prog">{r.program}</dd>
          <dd class="rd">{r.detail}</dd>
        </div>
      {/each}
    </dl>
  </div>
</section>

<style>
  .evs {
    display: grid;
    gap: 1.25rem;
    margin-top: 2.75rem;
  }
  @media (min-width: 1024px) {
    .evs { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  }
  .evs > li {
    display: grid;
    grid-row: span 7;
    grid-template-rows: subgrid;
    row-gap: 0;
    min-width: 0;
  }
  .ev {
    display: grid;
    grid-row: span 7;
    grid-template-rows: subgrid;
    row-gap: 0;
    padding: 1.5rem;
  }

  .dates { color: var(--faint); font-family: var(--mono); font-size: 0.78rem; font-weight: 700; }
  .logo { display: flex; align-items: center; height: 2.5rem; margin-top: 1.25rem; }
  .logo img { max-width: 70%; max-height: 100%; object-fit: contain; object-position: left; }
  .logo img.ink { filter: brightness(0); }
  h3 { margin-top: 1rem; font-size: 1.6rem; }
  .role { margin-top: 0.2rem; font-weight: 700; }
  .detail { margin-top: 0.9rem; color: var(--muted); font-size: 0.95rem; }
  .stats {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 1.75rem;
    margin-top: 1.4rem;
    padding-top: 1rem;
    border-top: 2px dashed var(--ink);
  }
  .stats dt { font-weight: 800; font-size: 1.5rem; line-height: 1; letter-spacing: -0.02em; }
  .stats dd { margin-top: 0.25rem; color: var(--faint); font-size: 0.8rem; }
  .where {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 0.5rem;
    margin-top: 1.1rem;
    color: var(--faint);
    font-size: 0.82rem;
  }

  .reviews { margin-top: 5.5rem; }
  .rh { font-size: clamp(1.75rem, 3.2vw, 2.25rem); }
  .big { display: grid; gap: 2rem; margin-top: 1.75rem; }
  @media (min-width: 640px) {
    .big { grid-template-columns: 1fr 1fr; }
  }
  .n {
    display: block;
    font-weight: 800;
    font-size: clamp(3.4rem, 8vw, 5rem);
    line-height: 1;
    letter-spacing: -0.045em;
    font-variant-numeric: tabular-nums;
  }
  .lbl { display: block; margin-top: 0.5rem; font-weight: 700; font-size: 1.1rem; }
  .note { display: block; color: var(--faint); font-size: 0.92rem; }

  .roles { display: grid; gap: 1rem; margin-top: 3rem; }
  @media (min-width: 640px) {
    .roles { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  .rc { padding: 1.5rem; }
  .rc dt { font-weight: 700; font-size: 1.15rem; line-height: 1.25; }
  .prog { margin-top: 0.3rem; color: var(--faint); font-family: var(--mono); font-size: 0.78rem; font-weight: 700; }
  .rd { margin-top: 0.6rem; color: var(--muted); font-size: 0.97rem; }
</style>
