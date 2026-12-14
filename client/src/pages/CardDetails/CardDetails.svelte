<script>
  import { onMount } from "svelte";
  import { toast } from "svelte-sonner";
  import { fetchGet } from "../../util/api.js";
  import CardInfo from "../../components/CardInfo/CardInfo.svelte";

  let { slug } = $props();
  let card = $state(null);

  onMount(async () => {
    const result = await fetchGet(`/api/cards/${slug}`);

    if (result.errorMessage) {
      toast.error(result.errorMessage);
      return;
    }

    card = result.data;
  });
</script>

<h1>Card Details</h1>

{#if card}
  <CardInfo {card} />
{/if}
