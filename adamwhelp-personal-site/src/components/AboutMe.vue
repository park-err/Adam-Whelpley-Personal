<template>
    <v-container class="h-auto w-fit max-w-200 flex justify-center items-center text-center">
        <p class="text-lg/8 font-light tracking-tight">{{ bio }}</p>
    </v-container>
</template>

<script setup lang="ts">
defineProps({
    bio: String
})
</script>