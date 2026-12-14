<script>
  import { onMount } from "svelte";
  import { toast } from "svelte-sonner";
  import { fetchGet } from "../../util/api.js";
  import CardInfo from "../../components/CardInfo/CardInfo.svelte";
  import Chat from "../../components/Chat/Chat.svelte";

  let commander = $state(null);

  onMount(async () => {
    const result = await fetchGet("/api/commanders/today");

    if (result.errorMessage) {
      toast.error(result.errorMessage);
      return;
    }

    commander = result.data;
  });
</script>

<h1>Commander of the Day</h1>

{#if commander}
  <CardInfo card={commander} />
{/if}

<Chat />
