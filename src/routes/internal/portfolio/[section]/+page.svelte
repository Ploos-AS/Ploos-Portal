<script lang="ts">
  let { data } = $props();
  const titles: Record<string,string> = { repositories:'Repositories', strategic:'Strategic portfolio', graph:'Dependency graph', infrastructure:'Infrastructure', risk:'Risk & blockers', planning:'Development planning' };
</script>
<svelte:head><title>Ploos Portfolio</title></svelte:head>
<main>
  <h1>{titles[data.section] ?? 'Portfolio'}</h1>
  <p>Private portfolio data integration is not yet available.</p>
</main>
