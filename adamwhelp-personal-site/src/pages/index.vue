<template>
  <v-container class="max-w-screen overflow-x-hidden">
  <div class="my-10">
    <h1 class="w-full my-5 text-center text-5xl md:text-7xl antialiased font-bold uppercase tracking-wider text-(--color-title) font-serif">
      Adam<br/>Whelpley
    </h1>
    <div class="m-10 flex justify-center items-center divide-x-1 divide-solid text-lg md:text-2xl text-center font-light text-(--color-secondary)">
      <div v-for="position in positions" :key="position" class="px-5 sm:px-10">{{ position }}</div>
    </div>
  </div>
  <div class="grid lg:grid-cols-3 gap-4 m-5 my-10">
    <Skills :skills="leftSkills" side="left" />
    <v-img class="mx-auto h-fit" width="300" rounded="pill" src="/Adam_Whelp.png" />
    <Skills :skills="rightSkills" side="right" />
  </div>
  <AboutMe :bio="bio" />
  <v-divider class="border-opacity-50 my-10 mx-auto w-6xl" />
  <ProjectShowcase :projects="projects" />
  <v-divider class="border-opacity-50 my-10 mx-auto w-6xl" />
  <HireMe />
  </v-container>
</template>

<script lang="ts" setup>
  import AboutMe from '@/components/AboutMe.vue'
  import ProjectShowcase from '@/components/ProjectShowcase.vue';
  import Skills from '@/components/Skills.vue'
  import HireMe from '@/components/HireMe.vue'
  import type { Project } from '@/types/index'

  const bio = `My name is Adam Whelpley, and I am an experienced web developer and 
  software engineer. I specialize in modernizing legacy code bases, microservice development, 
  AI integration, and full-stack development of web services. In my free time, I enjoy spending 
  time with my wife and cat and learning new things. I also make time for woodworking, 
  playing guitar, and playing/modding Morrowind.`
  const positions = ['Software Engineer', 'Full-Stack Developer', 'Web Developer']
  const leftSkills = ['React', 'C#', 'ASP.NET', 'Entity Framework Core',
        'T-SQL', 'PostgreSQL', 'NoSQL', 'SMSS', 'Java', 'Eclipse',
        'Visual Studio', 'Git', 'GitHub', 'Azure', 'Tailwind', 'Bootstrap']
  const rightSkills = ['AWS Cloud', 'LLMs', 'Google SSO', 'Okta', 'Blazor', 'UI/UX', 'Figma', 
        'RESTful APIs', 'Node.js', 'Vue.js', 'Python', 'C/C++', 'Agentic AI',
        'Agile Scrum', 'SaaS', 'Docker', 'Linux']
  const projects: Array<Project> = [
    {
      href: 'https://github.com/park-err/LowTide-Enterprise',
      icon: 'mdi-office-building',
      description: 'LowTide-Enterprise is an application designed to support, automate, and integrate complex business operations across the fictional Low Tide organization.',
      title: 'Low Tide Enterprise Application',
      tags: ['.NET', 'xUnit', 'Vue.js', 'Vuetify', 'Typescript', 'Google SSO']
    },
    {
      href: 'https://github.com/Team-Bodhi/bodhi/tree/main',
      icon: 'mdi-book-open-variant',
      description: 'The Bodhi Bookstore Management System is designed to streamline bookstore operations, providing features for managing inventory, creating purchase orders, tracking sales, and managing user access securely through an API. It integrates with a backend API for seamless interaction with the database.',
      title: 'Bodhi Bookstore Management System',
      tags: ['Python', 'Express.js', 'Streamlit', 'Pandas']
    },
  ]
</script>
