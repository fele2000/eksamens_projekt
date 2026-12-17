<script>
  import { Link, navigate } from "svelte-routing";
  import { toast } from "svelte-sonner";
  import { fetchPost } from "../../util/api.js";

  let email = $state("");
  let password = $state("");
  let acceptedPrivacy = $state(false);

  async function signup(event) {
    event.preventDefault();
    const result = await fetchPost("/api/auth/signup", {
      email,
      password,
      acceptedPrivacy,
    });

    if (result.errorMessage) {
      toast.error(result.errorMessage);
      return;
    }

    toast.success("Account created, check your email!");
    navigate("/login");
  }
</script>

<h1>Sign up</h1>

<form onsubmit={signup}>
  <input type="email" placeholder="Email" bind:value={email} />
  <input
    type="password"
    placeholder="Password (at least 8 characters)"
    bind:value={password}
    minlength="8"
    required
  />
  <label>
    <input type="checkbox" bind:checked={acceptedPrivacy} required />
    I have read and accept the <Link to="/privacy">privacy policy</Link>
  </label>
  <button type="submit">Sign up</button>
</form>

<p>Already have an account? <Link to="/login">Log in</Link></p>

<style>
  label {
    display: block;
    margin-bottom: 1rem;
  }
</style>
