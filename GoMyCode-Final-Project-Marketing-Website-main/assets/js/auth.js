(function () {
  const USERS_KEY = "marvelUsers";
  const AUTH_LOCAL_KEY = "marvelAuthUserPersistent";
  const AUTH_SESSION_KEY = "marvelAuthUserSession";
  const SAVED_EMAIL_KEY = "savedEmail";

  function normalizeEmail(email) {
    return (email || "").trim().toLowerCase();
  }

  function readJson(storage, key, fallback) {
    try {
      const raw = storage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_err) {
      return fallback;
    }
  }

  function writeJson(storage, key, value) {
    storage.setItem(key, JSON.stringify(value));
  }

  function getUsers() {
    const users = readJson(localStorage, USERS_KEY, []);
    return Array.isArray(users) ? users : [];
  }

  function saveUsers(users) {
    writeJson(localStorage, USERS_KEY, users);
  }

  function defaultProfile(name, email) {
    return {
      displayName: name || "",
      email: email || "",
      phone: "",
      country: "",
      city: "",
      language: "English",
      timezone: "UTC",
      travelStyle: "Luxury",
      seatPreference: "Window",
      dietaryNotes: "",
      bio: "",
      emergencyContactName: "",
      emergencyContactPhone: "",
      notifications: {
        bookingEmail: true,
        promotions: true,
        smsUpdates: false,
        securityAlerts: true,
      },
    };
  }

  function createSession(user) {
    return {
      email: user.email,
      name: user.name,
      loggedInAt: new Date().toISOString(),
    };
  }

  function findUserByEmail(email) {
    const users = getUsers();
    const normalized = normalizeEmail(email);
    return users.find((u) => u.email === normalized);
  }

  function getCurrentSession() {
    const sessionUser = readJson(sessionStorage, AUTH_SESSION_KEY, null);
    if (sessionUser) {
      return { source: "session", ...sessionUser };
    }

    const localUser = readJson(localStorage, AUTH_LOCAL_KEY, null);
    if (localUser) {
      return { source: "local", ...localUser };
    }

    return null;
  }

  function setCurrentSession(session, rememberMe) {
    if (rememberMe) {
      writeJson(localStorage, AUTH_LOCAL_KEY, session);
      sessionStorage.removeItem(AUTH_SESSION_KEY);
      return;
    }

    // Non-remembered sessions should survive navigation, but not browser refresh.
    sessionStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session));
    localStorage.removeItem(AUTH_LOCAL_KEY);
  }

  function clearTransientSessionOnReload() {
    const hasSession = Boolean(sessionStorage.getItem(AUTH_SESSION_KEY));
    if (!hasSession) {
      return;
    }

    const navEntry = performance.getEntriesByType("navigation")[0];
    if (navEntry && navEntry.type === "reload") {
      sessionStorage.removeItem(AUTH_SESSION_KEY);
    }
  }

  function getCurrentUser() {
    const session = getCurrentSession();
    if (!session || !session.email) {
      return null;
    }
    return findUserByEmail(session.email) || null;
  }

  function isAuthenticated() {
    return Boolean(getCurrentUser());
  }

  function signupAccount({ name, email, password }) {
    const normalized = normalizeEmail(email);
    if (!name || !normalized || !password) {
      return { ok: false, error: "Name, email, and password are required." };
    }

    const users = getUsers();
    if (users.some((u) => u.email === normalized)) {
      return { ok: false, error: "An account already exists for this email." };
    }

    const user = {
      id: `user_${Date.now()}`,
      name: name.trim(),
      email: normalized,
      password,
      createdAt: new Date().toISOString(),
      profile: defaultProfile(name.trim(), normalized),
    };

    users.push(user);
    saveUsers(users);
    return { ok: true, user };
  }

  function loginAccount({ email, password, rememberMe }) {
    const user = findUserByEmail(email);
    if (!user || user.password !== password) {
      return { ok: false, error: "Invalid email or password." };
    }

    const session = createSession(user);
    setCurrentSession(session, Boolean(rememberMe));
    return { ok: true, user, session };
  }

  function logoutAccount() {
    localStorage.removeItem(AUTH_LOCAL_KEY);
    sessionStorage.removeItem(AUTH_SESSION_KEY);
  }

  function updateUser(updater) {
    const current = getCurrentUser();
    if (!current) {
      return { ok: false, error: "No active user." };
    }

    const users = getUsers();
    const idx = users.findIndex((u) => u.email === current.email);
    if (idx === -1) {
      return { ok: false, error: "User account not found." };
    }

    const updated = updater(users[idx]);
    users[idx] = updated;
    saveUsers(users);

    const session = getCurrentSession();
    if (session) {
      const nextSession = { ...session, name: updated.name, email: updated.email };
      if (session.source === "local") {
        writeJson(localStorage, AUTH_LOCAL_KEY, nextSession);
      } else {
        sessionStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(nextSession));
      }
    }

    return { ok: true, user: updated };
  }

  function updateProfile(profilePatch) {
    return updateUser((user) => ({
      ...user,
      name: profilePatch.displayName || user.name,
      profile: {
        ...user.profile,
        ...profilePatch,
        notifications: {
          ...user.profile.notifications,
          ...(profilePatch.notifications || {}),
        },
      },
    }));
  }

  function updatePassword(currentPassword, newPassword) {
    return updateUser((user) => {
      if (user.password !== currentPassword) {
        throw new Error("Current password is incorrect.");
      }
      return { ...user, password: newPassword };
    });
  }

  function setupPasswordToggle(toggleId, inputId) {
    const toggle = document.querySelector(toggleId);
    const input = document.querySelector(inputId);

    if (toggle && input) {
      toggle.addEventListener("click", function () {
        const type = input.getAttribute("type") === "password" ? "text" : "password";
        input.setAttribute("type", type);

        const icon = this.querySelector("i");
        if (icon) {
          icon.classList.toggle("fa-eye");
          icon.classList.toggle("fa-eye-slash");
        }
      });
    }
  }

  function setupFloatingLabels() {
    const inputs = document.querySelectorAll(".floating-label-input");
    inputs.forEach((input) => {
      input.addEventListener("focus", () => {
        input.parentElement.classList.add("focused");
      });
      input.addEventListener("blur", () => {
        if (!input.value) {
          input.parentElement.classList.remove("focused");
        }
      });
      if (input.value) {
        input.parentElement.classList.add("focused");
      }
    });
  }

  function prefillSavedEmail() {
    const savedEmail = localStorage.getItem(SAVED_EMAIL_KEY);
    const emailInput = document.querySelector('input[type="email"]');
    const rememberMe = document.querySelector("#rememberMe");

    if (savedEmail && emailInput) {
      emailInput.value = savedEmail;
      if (rememberMe) {
        rememberMe.checked = true;
      }
      emailInput.parentElement.classList.add("focused");
    }
  }

  function setupBackButton(selector, fallbackUrl) {
    const backButton = document.querySelector(selector);
    if (!backButton) {
      return;
    }

    backButton.addEventListener("click", (e) => {
      e.preventDefault();
      const fallback = backButton.getAttribute("data-fallback") || fallbackUrl;
      const forceFallback = backButton.getAttribute("data-force-fallback") === "true";
      if (forceFallback) {
        window.location.href = fallback;
        return;
      }
      if (window.history.length > 1) {
        window.history.back();
      } else {
        window.location.href = fallback;
      }
    });
  }

  function showAuthFormMessage(form, message, type = "error") {
    if (!form) {
      return;
    }

    let box = form.querySelector(".auth-form-message");
    if (!box) {
      box = document.createElement("div");
      box.className = "auth-form-message hidden";
      form.prepend(box);
    }

    box.classList.remove(
      "hidden",
      "auth-form-message-success",
      "auth-form-message-error",
    );
    box.classList.add(
      type === "success" ? "auth-form-message-success" : "auth-form-message-error",
    );
    box.textContent = message;
  }

  function setupLoginForm() {
    const form = document.querySelector("#loginForm");
    if (!form) {
      return;
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const email = form.querySelector("#email")?.value || "";
      const password = form.querySelector("#password")?.value || "";
      const rememberMe = Boolean(form.querySelector("#rememberMe")?.checked);

      const result = loginAccount({ email, password, rememberMe });
      if (!result.ok) {
        showAuthFormMessage(form, result.error, "error");
        return;
      }

      if (rememberMe) {
        localStorage.setItem(SAVED_EMAIL_KEY, normalizeEmail(email));
      } else {
        localStorage.removeItem(SAVED_EMAIL_KEY);
      }

      showAuthFormMessage(form, "Welcome back to your adventure!", "success");
      setTimeout(() => {
        window.location.href = "../../index.html";
      }, 1000);
    });
  }

  function setupSignupForm() {
    const form = document.querySelector("#signupForm");
    if (!form) {
      return;
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = form.querySelector("#name")?.value || "";
      const email = form.querySelector("#email")?.value || "";
      const password = form.querySelector("#password")?.value || "";
      const confirm = form.querySelector("#confirm_password")?.value || "";

      if (password !== confirm) {
        showAuthFormMessage(form, "Passwords do not match!", "error");
        return;
      }

      const result = signupAccount({ name, email, password });
      if (!result.ok) {
        showAuthFormMessage(form, result.error, "error");
        return;
      }

      showAuthFormMessage(form, "Account created successfully. Redirecting to sign in...", "success");
      setTimeout(() => {
        window.location.href = "login.html";
      }, 1200);
    });
  }

  function handleGenericFormSubmit(formId, successMessage, redirectUrl, validateFn) {
    const form = document.querySelector(formId);
    if (!form) {
      return;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      if (validateFn && !validateFn()) {
        return;
      }

      const btn = this.querySelector('button[type="submit"]');
      const originalText = btn ? btn.innerHTML : "";
      if (btn) {
        btn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Processing...';
        btn.disabled = true;
      }

      setTimeout(() => {
        alert(successMessage);
        window.location.href = redirectUrl;
      }, 600);

      if (btn) {
        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.disabled = false;
        }, 650);
      }
    });
  }

  function setupProfileSettingsPage() {
    const form = document.querySelector("#profileSettingsForm");
    if (!form) {
      return;
    }

    const user = getCurrentUser();
    if (!user) {
      window.location.href = "../auth/login.html";
      return;
    }

    const profile = {
      ...defaultProfile(user.name, user.email),
      ...(user.profile || {}),
      notifications: {
        ...defaultProfile(user.name, user.email).notifications,
        ...(user.profile?.notifications || {}),
      },
    };

    const set = (id, val) => {
      const input = document.querySelector(`#${id}`);
      if (!input) {
        return;
      }
      if (input.type === "checkbox") {
        input.checked = Boolean(val);
      } else {
        input.value = val || "";
      }
    };

    set("displayName", profile.displayName);
    set("profileEmail", user.email);
    set("phone", profile.phone);
    set("country", profile.country);
    set("city", profile.city);
    set("language", profile.language);
    set("timezone", profile.timezone);
    set("travelStyle", profile.travelStyle);
    set("seatPreference", profile.seatPreference);
    set("dietaryNotes", profile.dietaryNotes);
    set("bio", profile.bio);
    set("emergencyContactName", profile.emergencyContactName);
    set("emergencyContactPhone", profile.emergencyContactPhone);
    set("notifBooking", profile.notifications.bookingEmail);
    set("notifPromotions", profile.notifications.promotions);
    set("notifSms", profile.notifications.smsUpdates);
    set("notifSecurity", profile.notifications.securityAlerts);

    const saveBtn = document.querySelector("#saveProfileBtn");
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const profilePatch = {
        displayName: document.querySelector("#displayName")?.value.trim(),
        phone: document.querySelector("#phone")?.value.trim(),
        country: document.querySelector("#country")?.value.trim(),
        city: document.querySelector("#city")?.value.trim(),
        language: document.querySelector("#language")?.value,
        timezone: document.querySelector("#timezone")?.value,
        travelStyle: document.querySelector("#travelStyle")?.value,
        seatPreference: document.querySelector("#seatPreference")?.value,
        dietaryNotes: document.querySelector("#dietaryNotes")?.value.trim(),
        bio: document.querySelector("#bio")?.value.trim(),
        emergencyContactName: document.querySelector("#emergencyContactName")?.value.trim(),
        emergencyContactPhone: document.querySelector("#emergencyContactPhone")?.value.trim(),
        notifications: {
          bookingEmail: Boolean(document.querySelector("#notifBooking")?.checked),
          promotions: Boolean(document.querySelector("#notifPromotions")?.checked),
          smsUpdates: Boolean(document.querySelector("#notifSms")?.checked),
          securityAlerts: Boolean(document.querySelector("#notifSecurity")?.checked),
        },
      };

      const result = updateProfile(profilePatch);
      if (!result.ok) {
        alert(result.error);
        return;
      }

      if (saveBtn) {
        const original = saveBtn.innerHTML;
        saveBtn.innerHTML = '<i class="fas fa-check mr-2"></i>Saved';
        setTimeout(() => {
          saveBtn.innerHTML = original;
        }, 1200);
      }
    });

    const passwordForm = document.querySelector("#passwordSettingsForm");
    if (passwordForm) {
      passwordForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const currentPassword = document.querySelector("#currentPassword")?.value || "";
        const newPassword = document.querySelector("#newPassword")?.value || "";
        const confirmPassword = document.querySelector("#confirmNewPassword")?.value || "";

        if (newPassword.length < 6) {
          alert("New password must be at least 6 characters.");
          return;
        }

        if (newPassword !== confirmPassword) {
          alert("New passwords do not match.");
          return;
        }

        try {
          const result = updatePassword(currentPassword, newPassword);
          if (!result.ok) {
            alert(result.error);
            return;
          }
          alert("Password updated successfully.");
          passwordForm.reset();
        } catch (err) {
          alert(err.message || "Unable to update password.");
        }
      });
    }
  }

  window.MarvelAuth = {
    getUsers,
    getCurrentSession,
    getCurrentUser,
    isAuthenticated,
    signupAccount,
    loginAccount,
    logoutAccount,
    updateProfile,
  };

  window.setupPasswordToggle = setupPasswordToggle;
  window.setupFloatingLabels = setupFloatingLabels;
  window.handleFormSubmit = handleGenericFormSubmit;

  document.addEventListener("DOMContentLoaded", () => {
    clearTransientSessionOnReload();
    setupFloatingLabels();
    prefillSavedEmail();
    setupLoginForm();
    setupSignupForm();
    setupProfileSettingsPage();
    setupBackButton("#backButton", "../../index.html");
  });
})();
