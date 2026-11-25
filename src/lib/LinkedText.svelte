<script lang="ts">
  let { text, link }: { text: string; link: { text: string; href: string } } = $props()
  const i = $derived(text.lastIndexOf(link.text))
</script>

{#if i < 0}{text}{:else}{text.slice(0, i)}<a href={link.href} target="_blank" rel="noreferrer">{link.text}</a>{text.slice(i + link.text.length)}{/if}

<style>
  a { text-decoration: underline; text-underline-offset: 0.2em; }
</style>
