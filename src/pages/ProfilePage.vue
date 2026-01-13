<template>
  <q-page class="q-pa-md">
    <div class="row justify-center">
      <q-card class="col-12 col-md-6" style="max-width: 600px">
        <q-card-section>
          <div class="text-h5 q-mb-md">User Profile</div>
        </q-card-section>

        <q-card-section v-if="authStore.user">
          <q-list>
            <q-item>
              <q-item-section>
                <q-item-label>ID</q-item-label>
                <q-item-label caption>{{ authStore.user.id }}</q-item-label>
              </q-item-section>
            </q-item>

            <q-item>
              <q-item-section>
                <q-item-label>Name</q-item-label>
                <q-item-label caption>{{ authStore.user.name }}</q-item-label>
              </q-item-section>
            </q-item>

            <q-item>
              <q-item-section>
                <q-item-label>Email</q-item-label>
                <q-item-label caption>{{ authStore.user.email }}</q-item-label>
              </q-item-section>
            </q-item>

            <q-item>
              <q-item-section>
                <q-item-label>Email Verified</q-item-label>
                <q-item-label caption>
                  {{ authStore.user.email_verified_at ? 'Yes' : 'No' }}
                </q-item-label>
              </q-item-section>
            </q-item>

            <q-item>
              <q-item-section>
                <q-item-label>Created At</q-item-label>
                <q-item-label caption>
                  {{ new Date(authStore.user.created_at).toLocaleString() }}
                </q-item-label>
              </q-item-section>
            </q-item>
          </q-list>
        </q-card-section>

        <q-card-section>
          <q-btn
            label="Refresh User Data"
            color="primary"
            :loading="authStore.loading"
            @click="refreshUser"
            class="q-mr-sm"
          />
          <q-btn
            label="Logout"
            color="negative"
            @click="handleLogout"
          />
        </q-card-section>
      </q-card>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from 'stores/auth';
import { useQuasar } from 'quasar';

const router = useRouter();
const authStore = useAuthStore();
const $q = useQuasar();

onMounted(async () => {
  if (!authStore.isAuthenticated) {
    void router.push({ name: 'auth.login' });
    return;
  }
  // Refresh user data on mount
  try {
    await authStore.fetchUser();
  } catch {
    $q.notify({
      type: 'negative',
      message: 'Failed to fetch user data',
      position: 'top',
    });
  }
});

async function refreshUser() {
  try {
    await authStore.fetchUser();
    $q.notify({
      type: 'positive',
      message: 'User data refreshed',
      position: 'top',
    });
  } catch {
    $q.notify({
      type: 'negative',
      message: 'Failed to refresh user data',
      position: 'top',
    });
  }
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
