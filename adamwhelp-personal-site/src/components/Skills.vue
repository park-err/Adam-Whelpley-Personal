<template>
    <v-container class="my-2 flex justify-center items-center w-full h-full">
        <div class="h-fit flex flex-wrap" :class="side=='left' ? 'justify-end' : 'justify-start'">
            <v-chip 
            v-for="skill in skills" 
            variant="outlined" 
            class="m-3 p-4 cursor-default transition delay-50 duration-500 ease-in-out hover:-translate-y-2 hover:scale-115 hover:bg-(--color-primary)">
                {{ skill }}
            </v-chip>
        </div>
    </v-container>
</template>

<script setup lang="ts">
    defineProps({
        skills: Array<string>,
        side: String
    })
</script>