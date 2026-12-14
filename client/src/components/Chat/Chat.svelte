<script>
  import { onMount } from "svelte";
  import io from "socket.io-client";
  import { user } from "../../stores/userStore.js";

  let socket;
  let messages = $state([]);
  let message = $state("");

  onMount(() => {
    socket = io();

    socket.on("server-sent-message", (data) => {
      messages.push(data);
    });

    // Closes the connection when the user leaves the page
    return () => socket.disconnect();
  });

  function sendMessage(event) {
    event.preventDefault();
    socket.emit("client-sent-message", { message });
    message = "";
  }
</script>

<h2>Chat</h2>

<div class="messages">
  {#each messages as chatMessage, index (index)}
    <p><b>{chatMessage.username}:</b> {chatMessage.message}</p>
  {:else}
    <p>No messages yet.</p>
  {/each}
</div>

{#if $user}
  <form onsubmit={sendMessage}>
    <input placeholder="Write a message..." bind:value={message} />
    <button type="submit">Send</button>
  </form>
{:else}
  <p>Log in to join the chat.</p>
{/if}

<style>
  .messages {
    height: 250px;
    overflow-y: auto;
    padding: 0.5rem 1rem;
    border: 1px solid var(--border);
    border-radius: 6px;
    background: var(--background);
  }

  .messages p {
    margin: 0.25rem 0;
  }

  form {
    display: flex;
    gap: 0.5rem;
    margin-top: 0.5rem;
  }

  input {
    flex: 1;
  }
</style>
