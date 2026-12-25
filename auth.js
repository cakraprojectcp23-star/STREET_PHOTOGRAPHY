const supabaseClient = window.supabase.createClient(
  "https://aywwjaapwjmrtnktikwr.supabase.co",
  "sb_publishable_AiaFW0mRV2x95jrX030N2g_YboafRMI"
);

// LOGIN EMAIL
async function loginEmail(email, password) {
  const { data, error } =
    await supabaseClient.auth.signInWithPassword({
      email,
      password
    });

  if (error) {
    alert(error.message);
    return;
  }

  location.href = "index.html";
}

// DAFTAR AKUN
async function registerEmail(email, password) {
  const { data, error } =
    await supabaseClient.auth.signUp({
      email,
      password
    });

  if (error) {
    alert(error.message);
    return;
  }

  alert("Pendaftaran berhasil. Silakan periksa email untuk verifikasi.");
}

// LOGIN GITHUB
async function loginGithub() {
  const { error } = await supabaseClient.auth.signInWithOAuth({
    provider: "github",
    options: {
      redirectTo: "https://cakraprojectcp23-star.github.io/STREET_PHOTOGRAPHY/dashboard.html"
    }
  });

  if (error) alert(error.message);
}

// LOGOUT
async function logout() {
  await supabaseClient.auth.signOut();
  location.href = "dashboard.html";
}
