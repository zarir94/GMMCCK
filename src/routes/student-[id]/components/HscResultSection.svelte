<script lang="ts">
	import type { Student } from '$lib/parsedData';
	import { getGradeBadge } from '$lib/grades.js';
	import { InfoIcon, ListChecksIcon, MedalIcon } from 'lucide-svelte';
	import ResultSummary from './ResultSummary.svelte';

	export let student: Student;

	$: results = student.hsc_result ?? [];

	// Bangla and English are out of 200, ICT is out of 100, the rest are out of 200.
	function getHscMax(subject: string) {
		if (/ict|information|communication|technology/i.test(subject)) return 100;
		return 200;
	}

	$: total = results.reduce((a, r) => a + (r.marks ?? 0), 0);
	$: full = results.reduce((a, r) => a + getHscMax(r.subject), 0);
	$: pct = full ? Math.round((total / full) * 1000) / 10 : 0;
</script>

<div class="card bg-base-200 border border-base-300 shadow-md mt-5">
	<div class="card-body">
		<div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
			<div class="flex items-center justify-start gap-3">
				<div class="p-2 bg-linear-to-bl from-emerald-700 to-teal-700 rounded-md text-white/90"><MedalIcon /></div>
				<div class="flex flex-col gap-0.5">
					<h2 class="card-title">এইচএসসি ফলাফল</h2>
					<h3 class="tracking-wide">HSC Result</h3>
				</div>
			</div>
			<div class="grid w-full grid-cols-2 gap-x-5 gap-y-2 border-t border-white/10 pt-3 text-sm md:flex md:w-auto md:items-center md:gap-x-5 md:border-0 md:pt-0">
				<div class="flex flex-col gap-0.5 md:flex-row md:items-baseline md:gap-2">
					<span class="uppercase text-xs tracking-wide text-base-content/60 font-semibold">Roll No.</span>
					<span class="font-mono font-semibold whitespace-nowrap">{student.hsc_roll ?? 'N/A'}</span>
				</div>
				<div class="flex flex-col gap-0.5 md:flex-row md:items-baseline md:gap-2">
					<span class="uppercase text-xs tracking-wide text-base-content/60 font-semibold">Registration No.</span>
					<span class="font-mono font-semibold whitespace-nowrap">{student.hsc_regno ?? 'N/A'}</span>
				</div>
			</div>
		</div>

		<div class="flex items-center gap-3 w-full mt-5 mb-2">
			<span class="flex gap-2 shrink-0 badge badge-success badge-soft"><ListChecksIcon class="size-4"/> বিষয়ভিত্তিক ফলাফল</span>
			<span class="w-full h-px rounded bg-success/50"></span>
			{#if results.length}
				<span class="shrink-0 text-sm font-semibold opacity-60">{results.length}টি বিষয়</span>
			{/if}
		</div>

		{#if results.length}
			<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
				{#each results as r, i}
					<div class="flex items-center justify-between gap-3 rounded-xl border border-slate-500/20 bg-base-100 py-3 px-4 hover:border-primary/40 hover:bg-primary/5 transition-colors duration-300 {results.length % 2 === 1 && i === results.length - 1 ? 'sm:col-span-2' : ''}">
						<span class="font-semibold">{r.subject}</span>
						<span class="flex items-center gap-2.5 shrink-0">
							{#if r.marks != null}
								<span class="font-mono font-bold">{r.marks}<span class="text-sm font-normal opacity-50">/{getHscMax(r.subject)}</span></span>
							{:else}
								<span class="font-mono font-bold opacity-40" title="Marks not published">—</span>
							{/if}
							<span class="badge badge-soft font-bold {getGradeBadge(r.grade)}">{r.grade}</span>
						</span>
					</div>
				{/each}
			</div>
			<ResultSummary total={total} full={full} percent={pct} gpa={student.hsc_gpa ?? null} />
		{:else}
			<div class="flex items-start gap-3 rounded-xl border border-warning/30 bg-warning/10 px-5 py-4">
				<div class="text-warning shrink-0"><InfoIcon /></div>
				<div class="flex flex-col gap-0.5">
					<h4 class="font-semibold">কোনো বিষয়ভিত্তিক ফলাফল নেই</h4>
					<p class="text-sm opacity-70">{student.hsc_gpa === 'ABSENT' ? 'শিক্ষার্থী এই এইচএসসি পরীক্ষায় অংশগ্রহণ করেননি।' : 'এই শিক্ষার্থীর বিষয়ভিত্তিক ফলাফল পাওয়া যায়নি।'}</p>
				</div>
			</div>
		{/if}
	</div>
</div>
