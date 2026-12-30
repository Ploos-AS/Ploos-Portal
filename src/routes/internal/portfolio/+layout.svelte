<script lang="ts">
  import { page } from '$app/state';
  let { data, children } = $props();
  let language = $state<'nb' | 'en'>('nb');
</script>
<div class="portfolio" lang={language}>
  <aside>
    <h2>Ploos Portfolio</h2>
    <button onclick={() => language = language === 'nb' ? 'en' : 'nb'}>{language === 'nb' ? 'English' : 'Norsk'}</button>
    <nav aria-label={language === 'nb' ? 'Intern administrasjon' : 'Internal administration'}>
      {#each data.links as link}
        <a href={link.path} aria-current={page.url.pathname === link.path ? 'page' : undefined}>{link[language]}</a>
      {/each}
    </nav>
  </aside>
  <section>{@render children()}</section>
</div>
<style>
  .portfolio { display:grid; grid-template-columns: 15rem minmax(0,1fr); gap:1rem; padding:1rem; }
  nav { display:grid; gap:.5rem; }
  nav a { padding:.6rem; }
  a[aria-current="page"] { font-weight:bold; }
  @media(max-width:700px) { .portfolio { grid-template-columns:1fr; } }
</style>
