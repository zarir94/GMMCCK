<script lang="ts">
	import type { Result } from '$lib/parsedData';
	import { getGradeTheme } from '$lib/grades.js';
	import {
		AwardIcon,
		ClipboardListIcon,
		ExternalLinkIcon,
		GemIcon,
		GhostIcon
	} from 'lucide-svelte';

	export let result: Result;
	export let type: 'hyr' | 'yfr' | 'pre';
	export let roll: string;

	const HEADINGS = {
		hyr: {
			title: 'অর্ধ-বার্ষিক পরীক্ষার ফলাফল',
			subtitle: 'Half-Yearly Exam Result',
			exam: 'HSC Half Yearly 2026'
		},
		yfr: {
			title: 'বার্ষিক পরীক্ষার ফলাফল',
			subtitle: 'Year Final Exam Result',
			exam: 'HSC Year Final 2026'
		},
		pre: {
			title: 'প্রাক-নির্বাচনী পরীক্ষার ফলাফল',
			subtitle: 'Pre Test Exam Result',
			exam: 'HSC Pre Test 2027'
		}
	};

	$: heading = HEADINGS[type];
</script>

<div class="card bg-base-200 border border-base-300 shadow-md mt-5" id="{type}">
  <div class="card-body">
    <div class="flex items-center justify-start gap-3">
      {#if type == 'hyr'}
        <div class="p-2 bg-linear-to-bl from-teal-700 to-blue-700 rounded-md text-white/90"><AwardIcon/></div>
      {:else if type == 'yfr'}
        <div class="p-2 bg-linear-to-bl from-fuchsia-700 to-cyan-700 rounded-md text-white/90"><GemIcon/></div>
      {:else}
        <div class="p-2 bg-linear-to-bl from-orange-700 to-rose-700 rounded-md text-white/90"><ClipboardListIcon/></div>
      {/if}
      <div class="flex flex-col gap-0.5">
        <h2 class="card-title">{heading.title}</h2>
        <h3 class="tracking-wide">{heading.subtitle}</h3>
        <span class="badge {Number(result.gpa) ? 'badge-info' : 'badge-warning'} badge-xs capitalize font-mono">{Number(result.gpa) ? `GPA ${result.gpa}` : result.gpa}</span>
      </div>
    </div>
    <div class="flex flex-col gap-5 mt-2">
      {#each result.results as d}
        <li class="group flex items-center justify-between py-3 px-4 bg-base-100 rounded-xl border border-slate-500/20 hover:border-primary/40 hover:bg-primary/5 transition-colors duration-300">
          <div class="flex items-center gap-3">
            <div class="avatar placeholder hidden sm:flex">
              <div class="bg-base-200 text-base-content/50 rounded-lg size-12 flex items-center justify-center font-bold text-base group-hover:bg-primary/10 group-hover:text-primary transition-colors duration-300">
                {d.subject.substring(0, 2).toUpperCase()}
              </div>
            </div>
            <div>
              <h4 class="font-bold text-lg text-base-content">{d.subject}</h4>
              <div class="sm:hidden text-sm font-bold opacity-60 mt-1">GP: {Number(d.grade) ? Number(d.grade).toFixed(2) : d.grade}</div>
              <div class="capitalize text-xs opacity-60 mt-0.75">{d.marks.replaceAll(',', ', ')}</div>
            </div>
          </div>
          <div class="flex items-center gap-6">
            <div class="text-right hidden sm:block">
              <div class="text-xs uppercase tracking-wider opacity-50 font-semibold mb-1">Grade Point</div>
              <div class="font-mono font-bold text-lg text-base-content/90">{Number(d.grade) ? Number(d.grade).toFixed(2) : d.grade}</div>
            </div>
            <div class="size-12 shrink-0 rounded-xl border flex items-center justify-center text-2xl font-black shadow-sm {getGradeTheme(d.letter)}">
              {#if d.letter == 'Absent'}
                <GhostIcon class="size-7"/>
              {:else}
                {d.letter}
              {/if}
            </div>
          </div>
        </li>
      {/each}
      <div class="flex justify-center">
        <form action="https://www.mmcitycollege.edu.bd/index.php/academic-info/class-eleven-results-2" method="post" target="_blank" enctype="multipart/form-data">
          <input type="hidden" name="jform[exam_name]" value={heading.exam}>
          <input type="hidden" name="jform[session]" value="2025-2026">
          <input type="hidden" name="jform[roll]" value="{roll}">
          <input type="hidden" name="task" value="academyaid.showResult">
          <button type="submit" class="btn btn-info btn-soft">View Original <ExternalLinkIcon class="size-4 -mt-1"/></button>
        </form>
      </div>
    </div>
  </div>
</div>
