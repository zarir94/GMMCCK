<script lang="ts">
	import type { Student } from '$lib/parsedData';
	import { getGradeBadge } from '$lib/grades.js';
	import { ScrollTextIcon } from 'lucide-svelte';
	import ResultSummary from './ResultSummary.svelte';

	export let student: Student;

	// Bangla / English combine two papers (out of 200), ICT is out of 50, the rest out of 100.
	function getSscMax(subject: string, marks: number) {
		if (marks > 100) return 200;
		if (/ict|information|communication|technology/i.test(subject)) return 50;
		return 100;
	}

	$: results = student.ssc_result ?? [];
	$: total = results.reduce((a, r) => a + r.marks, 0);
	$: full = results.reduce((a, r) => a + getSscMax(r.subject, r.marks), 0);
	$: pct = full ? Math.round((total / full) * 1000) / 10 : 0;
</script>

{#if results.length}
  <div class="card bg-base-200 border border-base-300 shadow-md mt-5">
    <div class="card-body">
      <div class="flex items-center justify-start gap-3">
        <div class="p-2 bg-linear-to-bl from-amber-700 to-emerald-700 rounded-md text-white/90"><ScrollTextIcon/></div>
        <div class="flex flex-col gap-0.5">
          <h2 class="card-title">এসএসসি বিষয়ভিত্তিক ফলাফল</h2>
          <h3 class="tracking-wide">SSC Subject-wise Result</h3>
        </div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 responsive-border rounded-xl mt-2 border-white/10 overflow-hidden">
        {#each results as r}
          {@const max = getSscMax(r.subject, r.marks)}
          <div class="py-3 px-5 flex items-center justify-between gap-3 hover:bg-primary/5 transition-colors duration-300">
            <span class="font-semibold">{r.subject}</span>
            <span class="flex items-center gap-2.5 shrink-0">
              <span class="font-mono font-bold">{r.marks}<span class="text-sm font-normal opacity-50">/{max}</span></span>
              <span class="badge badge-soft font-bold {getGradeBadge(r.grade)}">{r.grade}</span>
            </span>
          </div>
        {/each}
      </div>
      <ResultSummary total={total} full={full} percent={pct} gpa={student.ssc_gpa} gpaLabel="Board GPA" />
    </div>
  </div>
{/if}
