<script>
  import { onMount } from "svelte";
  import { toast } from "svelte-sonner";
  import { fetchDelete, fetchGet } from "../../util/api.js";
  import CardTile from "../../components/CardTile/CardTile.svelte";

  let favorites = $state([]);

  onMount(async () => {
    const result = await fetchGet("/api/favorites");

    if (result.errorMessage) {
      toast.error(result.errorMessage);
      return;
    }

    favorites = result.data;
  });

  async function removeFavorite(slug) {
    const result = await fetchDelete(`/api/favorites/${slug}`);

    if (result.errorMessage) {
      toast.error(result.errorMessage);
      return;
    }

    favorites = favorites.filter((card) => card.slug !== slug);
    toast.success(result.data);
  }
</script>

<h1>Favorites</h1>

<div class="card-grid">
  {#each favorites as card (card.slug)}
    <div class="favorite">
      <CardTile {card} />
      <button onclick={() => removeFavorite(card.slug)}>Remove</button>
    </div>
  {:else}
    <p>You have no favorites yet.</p>
  {/each}
</div>

<style>
  .favorite {
    text-align: center;
  }
</style>
