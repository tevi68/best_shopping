<template>
  <div class="min-h-screen flex items-center justify-center bg-yellow-50 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
    <!-- Background elements (simplified for now) -->
    <div class="absolute top-1/4 left-1/4 w-32 h-32 bg-yellow-200 rounded-full opacity-30"></div>
    <div class="absolute bottom-1/3 right-1/4 w-48 h-48 bg-gray-100 rounded-lg opacity-30 rotate-12"></div>

    <div class="max-w-md w-full bg-white rounded-xl shadow-lg p-8 space-y-8 z-10">
      <div>
        <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Welcom !
        </h2>
        <p class="mt-2 text-center text-sm text-gray-600">
          Hey, Enter your details to get sign in to your account
        </p>
      </div>
      <form class="mt-8 space-y-6" @submit.prevent="login">
        <div class="rounded-md -space-y-px">
          <div class="mb-4">
            <label for="email-phone" class="sr-only">Enter Email / Phone No</label>
            <input id="email-phone" name="email-phone" type="text" autocomplete="email" required class="relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" placeholder="Enter Email / Phone No" v-model="email">
          </div>
          <div class="relative">
            <label for="password" class="sr-only">Passcode</label>
            <input id="password" name="password" :type="showPassword ? 'text' : 'password'" autocomplete="current-password" required class="relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" placeholder="Passcode" v-model="password">
            <button type="button" @click="togglePasswordVisibility" class="absolute inset-y-0 right-0 pr-3 flex items-center text-sm leading-5 font-medium text-gray-500 hover:text-gray-900 focus:outline-none">
              {{ showPassword ? 'Hide' : 'Show' }}
            </button>
          </div>
        </div>

        <div class="flex items-center justify-between">
          <div class="text-sm">
            <a href="#" class="font-medium text-indigo-600 hover:text-indigo-500">
              Having trouble in sign in?
            </a>
          </div>
        </div>

        <div>
          <button type="submit" class="group relative w-full flex justify-center py-3 px-4 border border-transparent text-base font-medium rounded-lg text-white bg-orange-400 hover:bg-orange-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500">
            Sign in
          </button>
        </div>

        <div class="relative flex justify-center text-sm">
          <span class="px-2 bg-white text-gray-500">— Or Sign in with —</span>
          <div class="absolute inset-y-1/2 left-0 w-full border-t border-gray-300"></div>
        </div>

        <div class="mt-6 grid grid-cols-2 gap-4 max-w-md mx-auto">
            <!-- Google -->
            <button 
                type="button" 
                class="flex items-center justify-center gap-2 py-2 px-4 rounded-full shadow-sm 
                    text-sm font-medium text-gray-700 border hover:shadow-md transition 
                    bg-white border-gray-300 hover:bg-gray-50">
                <span class="flex items-center justify-center w-7 h-7 rounded-full bg-red-500 text-white">
                <i class="pi pi-google text-xs"></i>
                </span>
                <span>Google</span>
            </button>

            <!-- Facebook -->
            <button 
                type="button" 
                class="flex items-center justify-center gap-2 py-2 px-4 rounded-full shadow-sm 
                    text-sm font-medium text-gray-700 border hover:shadow-md transition 
                    bg-white border-gray-300 hover:bg-gray-50">
                <span class="flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white">
                <i class="pi pi-facebook text-xs"></i>
                </span>
                <span>Facebook</span>
            </button>
        </div>

        <div class="text-center text-sm mt-6">
          <p class="text-gray-600">Don't have an account? 
            <router-link to="/register" class="font-medium text-indigo-600 hover:text-indigo-500">Request Now</router-link>
          </p>
        </div>
      </form>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';

export default defineComponent({
  name: 'LoginForm',
  setup() {
    const email = ref('');
    const password = ref('');
    const showPassword = ref(false);

    const login = () => {
      console.log('Login attempt with:', email.value, password.value);
      // Here you would typically send these credentials to your backend
    };

    const togglePasswordVisibility = () => {
      showPassword.value = !showPassword.value;
    };

    return {
      email,
      password,
      showPassword,
      login,
      togglePasswordVisibility,
    };
  },
});
</script>
