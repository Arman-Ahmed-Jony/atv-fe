<template>
  <q-page class="flex flex-center">
    <q-card class="q-pa-md" style="min-width: 400px">
      <q-card-section>
        <div class="text-h6 text-center">Login</div>
      </q-card-section>

      <q-card-section>
        <q-form @submit="onSubmit" class="q-gutter-md">
          <q-input
            v-model="email"
            label="Email"
            type="email"
            :rules="[val => !!val || 'Email is required', val => /.+@.+\..+/.test(val) || 'Email must be valid']"
            outlined
            dense
          />

          <q-input
            v-model="password"
            label="Password"
            type="password"
            :rules="[val => !!val || 'Password is required']"
            outlined
            dense
          />

          <div v-if="authStore.error" class="text-negative q-mt-sm">
            {{ authStore.error }}
          </div>

          <div class="row q-gutter-sm">
            <q-btn
              type="submit"
              label="Login"
              color="primary"
              :loading="authStore.loading"
              class="col"
            />
            <q-btn
              label="Register"
              color="secondary"
              flat
              class="col"
              to="/register"
            />
          </div>
        </q-form>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from 'stores/auth';
import { useQuasar } from 'quasar';

const router = useRouter();
const authStore = useAuthStore();
const $q = useQuasar();

const email = ref('');
const password = ref('');

async function onSubmit() {
  try {
    await authStore.login({
      email: email.value,
      password: password.value,
    });
    $q.notify({
      type: 'positive',
      message: 'Login successful!',
      position: 'top',
    });
    void router.push({ name: 'profile' });
  } catch {
    // Error is handled by the store
  }
}
</script>
