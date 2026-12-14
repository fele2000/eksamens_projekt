<script>
  import { onMount } from "svelte";
  import { toast } from "svelte-sonner";
  import { fetchGet } from "../../util/api.js";
  import CardTile from "../../components/CardTile/CardTile.svelte";

  let commanders = $state([]);

  onMount(async () => {
    const result = await fetchGet("/api/commanders");

    if (result.errorMessage) {
      toast.error(result.errorMessage);
      return;
    }

    commanders = result.data;
  });
</script>

<h1>Top 10 Weekly Commanders</h1>

<div class="card-grid">
  {#each commanders as commander (commander.slug)}
    <CardTile card={commander} />
  {/each}
</div>
