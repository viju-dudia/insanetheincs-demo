// Only a Supabase publishable key belongs here.
const projectURL = "",
  publishableKey = "";
const db =
  projectURL && publishableKey
    ? supabase.createClient(projectURL, publishableKey, {
        auth: { storageKey: "insani-auth", flowType: "pkce" },
      })
    : null;
let owner = "",
  busy = false,
  pending,
  notice = "",
  conflict = null;
function statusText(message) {
  notice = message;
  if ($("#sync")) $("#sync").textContent = message;
  if ($("#panelSync")) $("#panelSync").textContent = message;
}
function persist() {
  if (!owner) {
    localStorage.setItem("insani1", JSON.stringify(state));
    return;
  }
  state.dirty = true;
  localStorage.setItem("insani:" + owner, JSON.stringify(state));
  statusText("Saved on device");
  clearTimeout(pending);
  pending = setTimeout(syncNow, 700);
}
function account() {
  if (!db)
    return "<small>Guest mode · Saved in this browser. Cloud sign-in is not configured.</small>";
  if (owner)
    return `<p id=panelSync>${esc(notice)}</p><div class="line wrap">${btn("Sync now", "syncNow()")}${btn("Sign out", "logout()")}</div>${conflict ? btn("Review conflict", "resolveSync()", "full") : ""}`;
  return (
    btn("Sign in or create account", "authForm()", "full") +
    "<small>Guest data stays separate from your account.</small>"
  );
}
function authForm() {
  show(
    topBar("Training account") +
      `<form onsubmit="event.preventDefault();authenticate(event.submitter.value)">
 <label>Email<input type=email id=email autocomplete=email required></label>
 <label>Password<input type=password id=password autocomplete=current-password minlength=8 required></label>
 <p id=message role=status></p><button class=primary value=signInWithPassword>Sign in</button>
 <button class=full value=signUp>Create account</button></form>`,
  );
}
async function authenticate(method) {
  const message = $("#message");
  message.textContent = "Connecting…";
  try {
    const { data, error } = await db.auth[method]({
      email: $("#email").value.trim(),
      password: $("#password").value,
      options: { emailRedirectTo: new URL("./", location.href).href },
    });
    if (error) throw error;
    if (!data.session)
      message.textContent =
        "Check your email to confirm your account, then sign in.";
    else location.reload();
  } catch (e) {
    message.textContent = e.message;
  }
}
async function logout() {
  if (busy) return statusText("Syncing. Try again in a moment.");
  if (
    state.dirty &&
    !confirm(
      "Unsynced changes will remain in this browser until you sign in again. Sign out?",
    )
  )
    return;
  clearTimeout(pending);
  const { error } = await db.auth.signOut({ scope: "local" });
  if (error) return statusText("Sign out failed. Reconnect and retry.");
  if (!state.dirty) localStorage.removeItem("insani:" + owner);
  location.reload();
}
function resolveSync() {
  show(
    topBar("Two versions") +
      "<p>Both devices changed since the last sync. Choose which complete training history to keep. This replaces the other version.</p>" +
      btn(
        "Keep device · " + state.logs.length + " sessions",
        "chooseVersion(true)",
        "full",
      ) +
      btn(
        "Use cloud · " + conflict.payload.logs.length + " sessions",
        "chooseVersion(false)",
        "full",
      ),
  );
}
function chooseVersion(local) {
  if (!confirm("Replace the other version?")) return;
  if (local) {
    state.rev = conflict.revision;
    state.dirty = true;
  } else state = { ...conflict.payload, rev: conflict.revision, dirty: false };
  conflict = null;
  localStorage.setItem("insani:" + owner, JSON.stringify(state));
  closeBox();
  syncNow();
}
async function syncNow() {
  if (!owner || busy || conflict) return;
  if (!navigator.onLine) return statusText("Offline · saved on device");
  busy = true;
  try {
    statusText("Syncing…");
    const table = () => db.from("training_profiles");
    const { data: remote, error } = await table()
      .select("revision,payload")
      .eq("id", owner)
      .maybeSingle();
    if (error) throw error;
    const rev = remote?.revision || 0;
    if (rev !== (state.rev || 0)) {
      if (!remote) throw Error("Missing profile");
      if (state.dirty) {
        conflict = remote;
        statusText("Sync conflict · open Profile to review");
        if (!modal.open) resolveSync();
        return;
      }
      if (modal.open) {
        statusText("New data available · close panel to refresh");
        return;
      }
      state = { ...remote.payload, rev, dirty: false };
      localStorage.setItem("insani:" + owner, JSON.stringify(state));
      render();
    }
    if (state.dirty || !remote) {
      const snapshot = JSON.stringify(state);
      const payload = JSON.parse(snapshot);
      delete payload.dirty;
      delete payload.rev;
      let values = { revision: rev + 1, payload };
      const result = await (
        remote
          ? table().update(values).eq("id", owner).eq("revision", rev)
          : table().insert({ id: owner, ...values })
      )
        .select("revision")
        .single();
      if (result.error) throw result.error;
      state.dirty = snapshot !== JSON.stringify(state);
      state.rev = rev + 1;
      localStorage.setItem("insani:" + owner, JSON.stringify(state));
      if (state.dirty) {
        pending = setTimeout(syncNow, 500);
        return;
      }
    }
    statusText("Synced");
  } catch {
    statusText("Sync paused · check connection or sign in again");
  } finally {
    busy = false;
  }
}
async function boot() {
  if ("serviceWorker" in navigator)
    navigator.serviceWorker
      .register("./sw.js")
      .catch(() => statusText("Offline cache unavailable"));
  if (db) {
    const { data } = await db.auth.getSession();
    owner = data.session?.user.id || "";
    if (owner) {
      state = JSON.parse(localStorage.getItem("insani:" + owner) || "null") || {
        name: "Athlete",
        goal: 5,
        rest: 60,
        levels: [0, 0, 0],
        logs: [],
        weights: [],
      };
      addEventListener("online", syncNow);
      addEventListener("focus", syncNow);
      setInterval(() => {
        if (!document.hidden && !modal.open) syncNow();
      }, 60000);
      db.auth.onAuthStateChange((event, session) => {
        if ((session?.user.id || "") !== owner) location.reload();
      });
      await syncNow();
    }
  }
  render();
}
