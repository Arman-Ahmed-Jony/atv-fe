<template>
  <q-page class="flex flex-center">
    <q-card class="q-pa-md" style="min-width: 400px">
      <q-card-section>
        <div class="text-h6 text-center">Register</div>
      </q-card-section>

      <q-card-section>
        <q-form @submit="onSubmit" class="q-gutter-md">
          <q-input
            v-model="name"
            label="Name"
            :rules="[val => !!val || 'Name is required']"
            outlined
            dense
          />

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
            :rules="[val => !!val || 'Password is required', val => val.length >= 6 || 'Password must be at least 6 characters']"
            outlined
            dense
          />

          <div v-if="authStore.error" class="text-negative q-mt-sm">
            {{ authStore.error }}
          </div>

          <div class="row q-gutter-sm">
            <q-btn
              type="submit"
              label="Register"
              color="primary"
              :loading="authStore.loading"
              class="col"
            />
            <q-btn
              label="Login"
              color="secondary"
              flat
              class="col"
              to="/login"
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

const name = ref('');
const email = ref('');
const password = ref('');

async function onSubmit() {
  try {
    await authStore.register({
      name: name.value,
      email: email.value,
      password: password.value,
    });
    $q.notify({
      type: 'positive',
      message: 'Registration successful!',
      position: 'top',
    });
    void router.push({ name: 'profile' });
  } catch {
    // Error is handled by the store
  }
}
</script>
