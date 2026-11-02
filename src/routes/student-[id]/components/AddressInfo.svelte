<script lang="ts">
	import type { Student } from '$lib/parsedData';
	import { HouseIcon, InfoIcon, MapIcon, MapPinIcon } from 'lucide-svelte';

	export let student: Student;
</script>

<div class="card bg-base-200 border border-base-300 shadow-md mt-5">
  <div class="card-body">
    <div class="flex items-center justify-start gap-3">
      <div class="p-2 bg-linear-to-bl from-success to-error rounded-md text-secondary-content"><MapIcon/></div>
      <div class="flex flex-col gap-0.5">
        <h2 class="card-title">ঠিকানা</h2>
        <h3 class="tracking-wide">Address Information</h3>
      </div>
    </div>
    <div class="flex flex-col md:flex-row gap-5 items-start justify-center mt-2">
      <div class="w-full rounded-xl overflow-hidden border border-white/10">
        <h3 class="flex items-center gap-2 text-lg font-semibold px-5 py-3 bg-linear-to-r from-white/10 to-white/5 text-white/80">
          <HouseIcon/> স্থায়ী ঠিকানা (Permanent)
        </h3>
        <div class="flex flex-col divide-y divide-white/10">
          {#each Object.entries({
            'গ্রাম/রাস্তা': student.permanent_village,
            'ওয়ার্ড': student.permanent_ward,
            'ডাকঘর': student.permanent_post,
            "থানা": student.permanent_thana,
            'জেলা': student.permanent_district,
          }) as [k, v]}
            <div class="py-3 px-5 flex flex-col gap-1 hover:bg-primary/5">
              <span class="uppercase text-xs tracking-wide text-base-content/70 font-semibold">{k}</span>
              <span class="font-semibold">{v || 'N/A'}</span>
            </div>
          {/each}
        </div>
      </div>
      <div class="w-full rounded-xl overflow-hidden border border-white/10">
        <h3 class="flex items-center gap-2 text-lg font-semibold px-5 py-3 bg-linear-to-r from-white/10 to-white/5 text-white/80">
          <MapPinIcon/> বর্তমান ঠিকানা (Present)
        </h3>
        <div class="flex flex-col divide-y divide-white/10">
          {#each Object.entries({
            'গ্রাম/রাস্তা': student.present_village,
            'ওয়ার্ড': student.present_ward,
            'ডাকঘর': student.present_post,
            "থানা": student.present_thana,
            'জেলা': student.present_district,
          }) as [k, v]}
            <div class="py-3 px-5 flex flex-col gap-1 hover:bg-primary/5">
              <span class="uppercase text-xs tracking-wide text-base-content/70 font-semibold">{k}</span>
              <span class="font-semibold">{v || 'N/A'}</span>
            </div>
          {/each}
        </div>
      </div>
    </div>
    <div class="bg-emerald-900/20 px-5 py-4 border border-emerald-800 rounded-lg mt-5 flex gap-3 items-center">
      <div class="text-emerald-600"><InfoIcon/></div>
      <div class="flex flex-col gap-1">
        <h4 class="font-semibold text-lg">স্থানীয় অভিভাবকের তথ্য (Local Guardian)</h4>
        <div class="flex flex-wrap gap-3">
          <div><span>নাম:</span> <span class="font-bold">{student.present_local_guardian_name || 'N/A'}</span></div>
          <div><span>সম্পর্ক:</span> <span class="font-bold">{student.present_local_guardian_relation || 'N/A'}</span></div>
        </div>
      </div>
    </div>
  </div>
</div>
