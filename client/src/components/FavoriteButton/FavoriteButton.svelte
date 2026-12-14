<script>
  import { onMount } from "svelte";
  import { toast } from "svelte-sonner";
  import { fetchDelete, fetchGet, fetchPost } from "../../util/api.js";

  let { slug } = $props();
  let isFavorite = $state(false);

  onMount(async () => {
    const result = await fetchGet(`/api/favorites/${slug}`);
    isFavorite = result.data;
  });

  async function toggleFavorite() {
    const result = isFavorite
      ? await fetchDelete(`/api/favorites/${slug}`)
      : await fetchPost("/api/favorites", { slug });

    if (result.errorMessage) {
      toast.error(result.errorMessage);
      return;
    }

    isFavorite = !isFavorite;
    toast.success(result.data);
  }
</script>

<button onclick={toggleFavorite}>
  {isFavorite ? "Remove from favorites" : "Add to favorites"}
</button>
