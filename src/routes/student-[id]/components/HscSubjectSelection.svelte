<script lang="ts">
	import type { Student } from '$lib/parsedData';
	import { getSubject } from '$lib/func.js';
	import { BookOpenTextIcon, PinIcon, StarIcon } from 'lucide-svelte';

	export let student: Student;

	$: electiveKeys = Object.keys(student).filter(
		(k) =>
			k.startsWith('hsc_optional_subjects') &&
			!!student[k as keyof Student] &&
			typeof student[k as keyof Student] == 'string'
	);
</script>

{#snippet subjectBox(title: string, desc: string)}
  <div class="bg-white/5 border border-white/10 shadow rounded-lg py-3 px-5 flex flex-col gap-1 hover:bg-primary/10 hover:border-primary/30 hover:-translate-y-1 transition ease-out duration-300">
    <span class="font-semibold text-base">{title}</span>
    <span class="font-semibold tracking-wide text-base-content/70">{desc}</span>
  </div>
{/snippet}

<div class="card bg-base-200 border border-base-300 shadow-md mt-5">
  <div class="card-body">
    <div class="flex items-center justify-start gap-3">
      <div class="p-2 bg-linear-to-bl from-indigo-700 to-rose-700 rounded-md text-white/90"><BookOpenTextIcon/></div>
      <div class="flex flex-col gap-0.5">
        <h2 class="card-title">HSC বিষয় নির্বাচন</h2>
        <h3 class="tracking-wide">HSC Subject Selection</h3>
        <span class="badge badge-primary badge-xs capitalize">{student.group.replaceAll('_', ' ')}</span>
      </div>
    </div>
    <div class="flex flex-col gap-5 items-center justify-center mt-2">
      <div class="flex items-center gap-3 w-full">
        <span class="flex gap-2 shrink-0 badge badge-warning badge-soft"><PinIcon class="size-4 rotate-45"/> আবশ্যিক বিষয়সমূহ (Compulsory)</span>
        <span class="w-full h-px rounded bg-warning/50"></span>
      </div>
      <div class="flex flex-wrap items-center *:grow gap-5 w-full">
        {#each Object.keys(student).filter(k=>k.startsWith('hsc_compulsory_subjects')) as k}
          {@const v = student[k as keyof Student]}
          {#if v && typeof v == 'string'}
            {@render subjectBox(getSubject(v) || 'Unknown', `Code: ${v.replaceAll('_', ', ')}`)}
          {/if}
        {/each}
      </div>
      {#if electiveKeys.length}
        <div class="flex items-center gap-3 w-full">
          <span class="flex gap-2 shrink-0 badge badge-success badge-soft"><StarIcon class="size-4"/> ঐচ্ছিক বিষয়সমূহ (Elective)</span>
          <span class="w-full h-px rounded bg-success/50"></span>
        </div>
        <div class="flex flex-wrap items-center *:grow gap-5 w-full">
          {#each electiveKeys as k}
            {@const v = student[k as keyof Student]}
            {#if v && typeof v == 'string'}
              {@render subjectBox(getSubject(v) || 'Unknown', `Code: ${v.replaceAll('_', ', ')}`)}
            {/if}
          {/each}
        </div>
      {/if}
    </div>
  </div>
</div>
