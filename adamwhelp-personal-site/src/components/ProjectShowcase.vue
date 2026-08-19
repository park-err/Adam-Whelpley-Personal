<template>
  <h3 class="text-center text-2xl m-3">Featured Projects</h3>
    <v-container class="flex items-center w-screen">
        <div class="grid md:grid-cols-2 gap-10">
          <v-card
          v-for="project in projects"
          :href="project.href"
          :key="project.href"
          :subtitle="project.description"
          :title="project.title"
          class="
            h-full py-3 rounded-3xl transition-[border-radius] hover:rounded-lg
            flex items-center [&>.v-card-item]:w-full
            group"
          rel="noopener noreferrer"
          target="_blank"
          variant="outlined"
        >
          <template #prepend>
            <v-avatar :icon="project.icon" size="60" variant="tonal" class="ml-2 mr-4" />
          </template>
          <template #append>
            <v-icon class="ml-1 opacity-0 transition group-hover:opacity-90 group-hover:-translate-x-1" icon="mdi-open-in-new" />
          </template>
          <template #subtitle>
            <div class="line-clamp-4 text-wrap">{{ project.description }}</div>
          </template>
        </v-card>
        </div>
  </v-container>
</template>

<script setup lang="ts">
  import type { Project } from '@/types/index'
  defineProps({
    projects: Array<Project>
  })
</script>
