<script setup lang="ts">
import { ref } from 'vue';
import axios from '@/plugins/axios.ts';
import router from "@/router";

const form = ref();
const displayName = ref("");
const password = ref("");
const confirmPassword = ref("");

const displayNameRules = ref([
  (v: string) => !!v || 'Display Name is required'
]);

const passwordRules = ref([
  (v: string) => !!v || 'Password is required'
]);

const confirmPasswordRules = ref([
  (v: string) => !!v || 'Confirm password is required',
  (v: string) => v === password.value || 'Passwords must match'
]);

const backendUrl = '/api/update';

async function submit() {
  const isValid = await form.value?.validate();
  if (!isValid) return;

  try {
    const response = await axios.post(backendUrl, {
      displayName: displayName.value,
      password: password.value,
      confirmPassword: confirmPassword.value
    });

    console.log(response.data);

    if (response.data.success) {
      console.log("Navigation to /home...");
      await router.push({ path: "/home" });
    } else {
      console.error("Update failed:", response.data.message);
    }
  } catch (error) {
    console.error("Error updating user:", error);
  }
}


</script>

<template>
  <v-container class="main-content">
    <v-row justify="center" align="center">
      <v-col cols="12" sm="8" md="6">
        <v-card class="edit-card" elevation="1">
          <v-card-title class="edit-title">Edit User</v-card-title>

          <v-form ref="form">
            <v-card-text>
              <div class="input-label">Display Name</div>
              <v-text-field
                v-model="displayName"
                :rules="displayNameRules"
                placeholder="Enter new display name"
                variant="outlined"
                density="comfortable"
                class="input-field"
              >
              </v-text-field>

              <div class="input-label">New Password</div>
              <v-text-field
                v-model="password"
                :rules="passwordRules"
                placeholder="Enter new password"
                variant="outlined"
                density="comfortable"
                type="password"
                class="input-field"
              >
              </v-text-field>

              <div class="input-label">Confirm Password</div>
              <v-text-field
                v-model="confirmPassword"
                :rules="confirmPasswordRules"
                placeholder="Confirm new password"
                variant="outlined"
                density="comfortable"
                type="password"
                class="input-field"
              >
              </v-text-field>
            </v-card-text>

            <v-card-actions>
              <v-btn class="save-btn" block size="large" height="50" @click="submit">
                Save Changes
              </v-btn>
            </v-card-actions>
          </v-form>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped>
.main-content {
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

.edit-card {
  max-width: 400px;
  padding: 32px;
  border-radius: 8px;
}

.edit-title {
  text-align: center;
  font-weight: bold;
  font-size: 1.5rem;
  margin-bottom: 16px;
}

.input-label {
  font-size: 1rem;
  margin-bottom: 4px;
}

.input-field {
  margin-bottom: 16px;
}

.save-btn {
  background-color: #28a745;
  color: white;
}
</style>
