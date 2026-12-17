<script>
  import { Toaster } from "svelte-sonner";
  import { onMount } from "svelte";
  import { user } from "./stores/userStore.js";
  import { fetchGet } from "./util/api.js";
  import { Router, Route } from "svelte-routing";
  import CardDetails from "./pages/CardDetails/CardDetails.svelte";
  import CommanderOfTheDay from "./pages/CommanderOfTheDay/CommanderOfTheDay.svelte";
  import Favorites from "./pages/Favorites/Favorites.svelte";
  import Home from "./pages/Home/Home.svelte";
  import Login from "./pages/Login/Login.svelte";
  import TopCards from "./pages/TopCards/TopCards.svelte";
  import TopCommanders from "./pages/TopCommanders/TopCommanders.svelte";
  import Header from "./components/Header/Header.svelte";
  import Footer from "./components/Footer/Footer.svelte";
  import PrivateRoute from "./components/PrivateRoute/PrivateRoute.svelte";
  import SignUp from "./pages/SignUp/SignUp.svelte";
  import Account from "./pages/Account/Account.svelte";
  import Privacy from "./pages/Privacy/Privacy.svelte";
  import NotFound from "./pages/NotFound/NotFound.svelte";

  onMount(async () => {
    try {
      const result = await fetchGet("/api/auth/me");
      user.set(result.data ?? null);
    } catch {
      // Without an answer from the server, the user is treated as logged out
      user.set(null);
    }
  });
</script>

<Toaster position="top-right" richColors />

<Router>
  <Header />
  <main>
    <Route path="/"><Home /></Route>
    <Route path="/login"><Login /></Route>
    <Route path="/signup"><SignUp /></Route>
    <Route path="/favorites"><PrivateRoute><Favorites /></PrivateRoute></Route>
    <Route path="/cards"><TopCards /></Route>
    <Route path="/cards/:slug" let:params><CardDetails slug={params.slug} /></Route>
    <Route path="/commanders"><TopCommanders /></Route>
    <Route path="/commander-of-the-day"><CommanderOfTheDay /></Route>
    <Route path="/account"><PrivateRoute><Account /></PrivateRoute></Route>
    <Route path="/privacy"><Privacy /></Route>
    <Route><NotFound /></Route>
  </main>
  <Footer />
</Router>
