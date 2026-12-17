<script>
  import { onMount } from "svelte";
  import { fetchGet } from "../../util/api.js";
  import CardInfo from "../../components/CardInfo/CardInfo.svelte";

  let { slug } = $props();
  let card = $state(null);
  let errorMessage = $state("");

  onMount(async () => {
    const result = await fetchGet(`/api/cards/${slug}`);

    if (result.errorMessage) {
      errorMessage = result.errorMessage;
      return;
    }

    card = result.data;
  });
</script>

<h1>Card Details</h1>

{#if card}
  <CardInfo {card} />
{:else if errorMessage}
  <p>{errorMessage}</p>
{/if}
