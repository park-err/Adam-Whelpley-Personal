<template>
    <v-container class="h-auto w-full flex justify-center items-center text-center">
        <p>{{ bio }}</p>
    </v-container>
</template>

<script setup lang="ts">
defineProps({
    bio: String
})
</script>