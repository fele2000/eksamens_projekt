<script>
  import { Link, navigate } from "svelte-routing";
  import { user } from "../../stores/userStore.js";
  import { fetchPost } from "../../util/api.js";
  import { toast } from "svelte-sonner";

  let email = $state("");
  let password = $state("");

  async function login(event) {
    // Prevents the browser from reloading the site
    event.preventDefault();
    const result = await fetchPost("/api/auth/login", { email, password });

    if (result.errorMessage) {
      toast.error(result.errorMessage);
      return;
    }

    user.set(result.data);
    toast.success("Logged in");
    navigate("/favorites");
  }
</script>

<h1>Login</h1>

<form onsubmit={login}>
  <input type="email" placeholder="Email" bind:value={email} />
  <input type="password" placeholder="Password" bind:value={password} />
  <button type="submit">Log in</button>
</form>

<p>Don't have an account? <Link to="/signup">Sign up</Link></p>
