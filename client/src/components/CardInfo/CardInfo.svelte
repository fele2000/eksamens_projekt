<script>
  import { user } from "../../stores/userStore.js";
  import FavoriteButton from "../FavoriteButton/FavoriteButton.svelte";

  let { card } = $props();
</script>

<div class="card-info">
  <img src={card.imageUrl} alt={card.name} />

  <div class="details">
    <h2>{card.name}</h2>
    <p>{card.manaCost}</p>
    <p>{card.typeLine}</p>
    <p class="oracle-text">{card.oracleText}</p>
    <p>Price: {card.priceEur ? `€${card.priceEur}` : "Unknown"}</p>
    <a href={card.scryfallUrl} target="_blank" rel="noreferrer">See on Scryfall</a>

    {#if $user}
      <p><FavoriteButton slug={card.slug} /></p>
    {/if}
  </div>
</div>

<style>
  .card-info {
    display: flex;
    flex-wrap: wrap;
    gap: 2rem;
  }

  img {
    width: 300px;
    height: fit-content;
    border-radius: 4.75% / 3.5%;
  }

  .details {
    flex: 1;
    min-width: 250px;
  }

  /* Keeps the line breaks between the card's abilities */
  .oracle-text {
    white-space: pre-line;
  }
</style>
