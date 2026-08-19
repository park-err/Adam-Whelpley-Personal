<template>
    <v-sheet class="col-span-2 grid grid-cols-2 gap-2 w-full min-h-100 m-8 bg-(--color-background)">
        <h2 class="col-span-2 my-5 text-3xl font-bold text-center">Looking to Hire?</h2>
        <v-form class="h-full px-10" v-model="isValid" @submit.prevent="promptGemini">
            <v-select
            label="Job Position"
            :items="positions"
            variant="outlined"
            :rules="[v => !!v || 'This field is required']"
            :disabled="!appStore.allowFormChange"
            :loading="appStore.isLoading"
            v-model="jobPos"
            ></v-select>
            <v-textarea 
            v-model="jobDesc" 
            label="Job Description"
            :rules = "[v => !!v || 'Job Description is required', v => v.length <= 1000 || 'Max 1,000 characters']" 
            :disabled="!appStore.allowFormChange"
            variant="outlined" 
            max-height="200" 
            :loading="appStore.isLoading"
            
            no-resize></v-textarea>
            <div class="flex justify-end mb-0">
                <v-btn type="submit" variant="outlined" :disabled="!isValid">Submit</v-btn>
                <v-btn class="!ml-4" @click="reset" :disabled="appStore.isLoading" variant="outlined">Reset</v-btn>
            </div>
        </v-form>
        <div class="font-mono px-10 whitespace-pre-wrap">{{ appStore.hireMeText }}<span
            class="inline-block bg-white rounded-full ml-1 w-[1px] h-5 align-middle animate-pulse transition delay-50"
        ></span></div>
    </v-sheet>
</template>
<script setup lang="ts">
import { useAppStore } from '@/stores/app'
import type { GeminiPromptRequest } from '@/types'
import { ref } from 'vue'

const appStore = useAppStore();

const jobPos = ref()
const jobDesc = ref('')
const isValid = ref(false)
const positions = ['Software Engineer', 'Full-Stack Developer', 'Web Developer'];

const promptGemini = () => {
    const request: GeminiPromptRequest = {
        jobPos: jobPos.value,
        jobDesc: jobDesc.value
    }
    appStore.promptGemini(request)
}

const reset = () => {
    appStore.reset();
}
</script>