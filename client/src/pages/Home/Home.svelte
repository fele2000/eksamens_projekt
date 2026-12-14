<script>
  import { Link } from "svelte-routing";
  import { user } from "../../stores/userStore.js";
</script>

<h1>Welcome to My MTG Favorites</h1>

<p>
  My MTG Favorites helps you keep up with what is popular in Magic: The
  Gathering's Commander format. See which cards and commanders people are
  playing right now, and save the ones you like.
</p>

<h2>What you can do</h2>
<ul>
  <li>
    <Link to="/cards">Top Cards</Link>: the 10 cards trending in Commander this week.
  </li>
  <li>
    <Link to="/commanders">Top Commanders</Link>: the 10 most popular commanders
    this week.
  </li>
  <li>
    <Link to="/commander-of-the-day">Commander of the Day</Link>: a new commander
    every day, with a live chat where you can discuss it with other players.
  </li>
  <li>Click any card to see its details, rules text and price.</li>
  <li>
    Save cards to your <Link to="/favorites">favorites</Link> and find them again
    later.
  </li>
</ul>

{#if !$user}
  <p>
    <Link to="/signup">Create an account</Link> or <Link to="/login">log in</Link>
    to save favorites and join the chat.
  </p>
{/if}

<p>
  <small>
    Card data comes from EDHREC and Scryfall. This is a fan made site and is not
    affiliated with Wizards of the Coast.
  </small>
</p>
