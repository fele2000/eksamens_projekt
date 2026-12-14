<script>
  import { onMount } from "svelte";
  import { toast } from "svelte-sonner";
  import { fetchGet } from "../../util/api.js";
  import CardTile from "../../components/CardTile/CardTile.svelte";

  let cards = $state([]);

  onMount(async () => {
    const result = await fetchGet("/api/cards");

    if (result.errorMessage) {
      toast.error(result.errorMessage);
      return;
    }

    cards = result.data;
  });
</script>

<h1>Top 10 Trending Cards</h1>

<div class="card-grid">
  {#each cards as card (card.slug)}
    <CardTile {card} />
  {/each}
</div>
