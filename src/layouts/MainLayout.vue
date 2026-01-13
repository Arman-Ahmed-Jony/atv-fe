<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated>
      <q-toolbar>
        <q-btn flat dense round icon="menu" aria-label="Menu" @click="toggleLeftDrawer" />

        <q-toolbar-title> Video Control App </q-toolbar-title>

        <q-space />

        <div v-if="authStore.isAuthenticated && authStore.user" class="q-mr-md">
          <q-chip color="primary" text-color="white" icon="person">
            {{ authStore.user.name }}
          </q-chip>
        </div>

        <q-btn
          v-if="authStore.isAuthenticated"
          flat
          dense
          round
          icon="logout"
          aria-label="Logout"
          @click="handleLogout"
        />
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered>
      <q-list>
        <q-item-label header> Navigation </q-item-label>

        <q-item
          v-if="authStore.isAuthenticated"
          clickable
          v-ripple
          to="/"
          exact
        >
          <q-item-section avatar>
            <q-icon name="home" />
          </q-item-section>
          <q-item-section>
            <q-item-label>Home</q-item-label>
          </q-item-section>
        </q-item>

        <q-item
          v-if="authStore.isAuthenticated"
          clickable
          v-ripple
          to="/videos"
        >
          <q-item-section avatar>
            <q-icon name="video_library" />
          </q-item-section>
          <q-item-section>
            <q-item-label>Videos</q-item-label>
          </q-item-section>
        </q-item>

        <q-item
          v-if="authStore.isAuthenticated"
          clickable
          v-ripple
          to="/profile"
        >
          <q-item-section avatar>
            <q-icon name="person" />
          </q-item-section>
          <q-item-section>
            <q-item-label>Profile</q-item-label>
          </q-item-section>
        </q-item>

        <q-item
          v-if="!authStore.isAuthenticated"
          clickable
          v-ripple
          to="/login"
        >
          <q-item-section avatar>
            <q-icon name="login" />
          </q-item-section>
          <q-item-section>
            <q-item-label>Login</q-item-label>
          </q-item-section>
        </q-item>

        <q-item
          v-if="!authStore.isAuthenticated"
          clickable
          v-ripple
          to="/register"
        >
          <q-item-section avatar>
            <q-icon name="person_add" />
          </q-item-section>
          <q-item-section>
            <q-item-label>Register</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from 'stores/auth';
import { useQuasar } from 'quasar';

const router = useRouter();
const authStore = useAuthStore();
const $q = useQuasar();

const leftDrawerOpen = ref(false);

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value;
}

async function handleLogout() {
  try {
    await authStore.logout();
    $q.notify({
      type: 'positive',
      message: 'Logged out successfully',
      position: 'top',
    });
    void router.push({ name: 'auth.login' });
  } catch {
    $q.notify({
      type: 'negative',
      message: 'Logout failed',
      position: 'top',
    });
  }
}
</script>
