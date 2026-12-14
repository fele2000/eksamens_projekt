<script>
  import { navigate } from "svelte-routing";
  import { toast } from "svelte-sonner";
  import { user } from "../../stores/userStore.js";
  import { fetchDelete } from "../../util/api.js";

  async function deleteAccount() {
    if (!confirm("Are you sure? Your account and favorites will be deleted.")) {
      return;
    }

    const result = await fetchDelete("/api/auth/me");

    if (result.errorMessage) {
      toast.error(result.errorMessage);
      return;
    }

    user.set(null);
    toast.success(result.data);
    navigate("/");
  }
</script>

<h1>Account</h1>

<p>Logged in as {$user.email}</p>

<h2>Delete account</h2>
<p>This permanently deletes your account and all your favorites.</p>
<button onclick={deleteAccount}>Delete my account</button>
