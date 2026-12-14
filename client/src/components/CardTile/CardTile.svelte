<script>
  import { Link } from "svelte-routing";

  let { card } = $props();
</script>

<div class="card-tile">
  <Link to={`/cards/${card.slug}`}>
    <img src={card.imageUrl} alt={card.name} />
    <p>{card.name}</p>
  </Link>
</div>

<style>
  .card-tile {
    text-align: center;
  }

  img {
    border-radius: 4.75% / 3.5%;
    transition: transform 0.2s;
  }

  img:hover {
    transform: scale(1.05);
  }

  p {
    margin: 0.5rem 0;
  }
</style>
