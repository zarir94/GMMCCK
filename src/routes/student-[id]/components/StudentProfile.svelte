<script lang="ts">
	import type { Student } from '$lib/parsedData';
	import { CDN, defaultImg, formatDate, onImageMounted } from '$lib/func.js';
	import { BookIcon, SparkleIcon } from 'lucide-svelte';

	export let student: Student;
</script>

<div class="w-full flex flex-col items-center justify-center gap-5 md:flex-row">
  <div class="w-2/3 max-w-50">
    <figure class="aspect-17/20 rounded-xl overflow-hidden border-2 border-primary/50">
      <img class="size-full text-transparent skeleton rounded-none hover:scale-105 transition ease-out duration-300" src="{CDN(student.photo || defaultImg, 200)}" alt="{student.name_english}" use:onImageMounted>
    </figure>
  </div>
  <div class="w-full">
    <h2 class="text-3xl text-center md:text-left font-semibold">{student.name_bangla}</h2>
    <h3 class="text-2xl text-center md:text-left font-semibold text-base-content/70">{student.name_english}</h3>
    <div class="my-3 flex items-center justify-center md:justify-start gap-3">
      <div class="capitalize badge badge-primary badge-lg"><BookIcon class="size-5"/> {student.group.replaceAll('_', ' ')}</div>
      <div class="capitalize badge badge-warning badge-lg"><SparkleIcon class="size-5"/> {student.religion}</div>
    </div>
    <div class="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-5 whitespace-nowrap">
      {#each Object.entries({ 'Roll': student.roll, 'Date of Birth': formatDate(student.date_of_birth), 'Blood Group': student.blood_group, 'Mobile Number': student.mobile_number_student || student.mobile_number_guardian }) as [k, v]}
        <div class="bg-base-200 border border-base-300 shadow rounded-lg py-3 px-5 flex flex-col gap-1 hover:bg-primary/10 hover:border-primary/30 hover:-translate-y-1 transition ease-out duration-300">
          <span class="uppercase text-xs tracking-wide text-base-content/70 font-semibold">{k}</span>
          <span class="font-semibold">{v}</span>
        </div>
      {/each}
    </div>
  </div>
</div>
