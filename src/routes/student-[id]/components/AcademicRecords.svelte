<script lang="ts">
	import type { Student } from '$lib/parsedData';
	import { GraduationCapIcon } from 'lucide-svelte';

	export let student: Student;
</script>

<div class="card bg-base-200 border border-base-300 shadow-md mt-5">
  <div class="card-body">
    <div class="flex items-center justify-start gap-3">
      <div class="p-2 bg-linear-to-bl from-cyan-700 to-purple-700 rounded-md text-white/90"><GraduationCapIcon/></div>
      <div class="flex flex-col gap-0.5">
        <h2 class="card-title">শিক্ষাগত তথ্য</h2>
        <h3 class="tracking-wide">Academic Records</h3>
      </div>
    </div>
    <div class="flex flex-col md:flex-row gap-5 items-start justify-center mt-2">
      <div class="w-full rounded-xl overflow-hidden border border-white/10">
        <h3 class="flex items-center justify-between gap-2 text-lg font-semibold px-5 py-3 bg-linear-to-r from-white/10 to-white/5 text-white/80">
          <span>JSC / JDC</span>
          <span class="bg-white/20 px-3 py-1 rounded-box text-sm border border-white/20">{student.jsc_gpa ? `GPA ${student.jsc_gpa}` : 'N/A'}</span>
        </h3>
        <div class="flex flex-col divide-y divide-white/10">
          {#each Object.entries({
            'Board': student.jsc_board,
            'Session': student.jsc_session,
            'Passing Year': student.jsc_passing_year,
            "Institution": student.jsc_institution,
            'Registration No.': student.jsc_regno,
            'Roll No.': student.jsc_roll,
            'GPA Point': student.jsc_gpa,
            'Scholarship': 'Not Applicable'
          }) as [k, v]}
            <div class="py-3 px-5 flex flex-col gap-1 hover:bg-primary/5">
              <span class="uppercase text-xs tracking-wide text-base-content/70 font-semibold">{k}</span>
              <span class="font-semibold">{v || 'N/A'}</span>
            </div>
          {/each}
        </div>
      </div>
      <div class="w-full rounded-xl overflow-hidden border border-white/10">
        <h3 class="flex items-center justify-between gap-2 text-lg font-semibold px-5 py-3 bg-linear-to-r from-white/10 to-white/5 text-white/80">
          <span>SSC / Dakhil</span>
          <span class="bg-white/20 px-3 py-1 rounded-box text-sm border border-white/20">{student.ssc_gpa ? `GPA ${student.ssc_gpa}` : 'N/A'}</span>
        </h3>
        <div class="flex flex-col divide-y divide-white/10">
          {#each Object.entries({
            'Board': student.ssc_board,
            'Session': student.ssc_session,
            'Passing Year': student.ssc_passing_year,
            "Institution": student.ssc_institution,
            'Registration No.': student.ssc_regno,
            'Roll No.': student.ssc_roll,
            'GPA Point': student.ssc_gpa,
            'Scholarship': student.board_scholarship,
          }) as [k, v]}
            <div class="py-3 px-5 flex flex-col gap-1 hover:bg-primary/5">
              <span class="uppercase text-xs tracking-wide text-base-content/70 font-semibold">{k}</span>
              <span class="font-semibold">{v || 'N/A'}</span>
            </div>
          {/each}
        </div>
      </div>
    </div>
  </div>
</div>
