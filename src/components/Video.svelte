<script lang="ts">
  import { copy } from '../lib/data'

  let { id, start = 0, end, title }: { id: string; start?: number; end?: number; title: string } = $props()

  let playing = $state(false)

  const src = $derived(
    `https://www.youtube-nocookie.com/embed/${id}?start=${start}${end ? `&end=${end}` : ''}&autoplay=1&playsinline=1&rel=0`,
  )
  const poster = $derived(`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`)
  const at = $derived(`${Math.floor(start / 60)}:${String(start % 60).padStart(2, '0')}`)
</script>

<div class="video">
  {#if playing}
    <iframe
      {src}
      {title}
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      allowfullscreen
      referrerpolicy="strict-origin-when-cross-origin"
    ></iframe>
  {:else}
    <button type="button" class="poster" onclick={() => (playing = true)} aria-label="{copy.video.playLabel}: {title}, {copy.video.fromLabel} {at}">
      <img src={poster} alt="" loading="lazy" decoding="async" />
      <span class="play" aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M9 6.5v11l9-5.5z" fill="currentColor" stroke="currentColor" stroke-width="3" stroke-linejoin="round" /></svg>
      </span>
      <span class="label">{title} <span class="at">{copy.video.fromLabel} {at}</span></span>
    </button>
  {/if}
</div>

<style>
  .video {
    overflow: hidden;
    border: var(--line) solid var(--ink);
    border-radius: var(--radius-sm);
    background: var(--ink);
  }
  iframe,
  .poster { display: block; width: 100%; aspect-ratio: 16 / 9; border: 0; }

  .poster { position: relative; cursor: pointer; }
  .poster img { width: 100%; height: 100%; object-fit: cover; }
  .poster::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgb(0 0 0 / 0.65), transparent 45%);
  }

  .play {
    position: absolute;
    top: 50%;
    left: 50%;
    z-index: 1;
    display: grid;
    place-items: center;
    width: 5.5rem;
    height: 5.5rem;
    translate: -50% -50%;
    border: var(--line) solid var(--paper);
    border-radius: 50%;
    background: var(--ink);
    color: var(--paper);
    box-shadow: 0 0 0 var(--line) var(--ink), 0 0.75rem 2rem rgb(0 0 0 / 0.4);
    transition: scale 0.2s var(--ease);
  }
  .play svg { width: 50%; height: 50%; }
  .poster:hover .play,
  .poster:focus-visible .play { border-style: dashed; scale: 1.08; }

  .label {
    position: absolute;
    left: 1.25rem;
    right: 1.25rem;
    bottom: 1rem;
    z-index: 1;
    color: #fff;
    font-weight: 700;
    font-size: 1rem;
    text-align: left;
  }
  .at { font-weight: 400; opacity: 0.8; }

  @media (max-width: 639px) {
    .play { top: 42%; width: 4rem; height: 4rem; border-width: 3px; box-shadow: 0 0 0 3px var(--ink), 0 0.5rem 1.25rem rgb(0 0 0 / 0.4); }
    .poster::after { background: linear-gradient(to top, rgb(0 0 0 / 0.85), rgb(0 0 0 / 0.35) 55%, transparent 80%); }
    .label { left: 0.85rem; right: 0.85rem; bottom: 0.65rem; font-size: 0.85rem; line-height: 1.3; }
  }
</style>
