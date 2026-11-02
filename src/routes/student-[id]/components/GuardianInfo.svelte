<script lang="ts">
	import type { Student } from '$lib/parsedData';
	import { UsersIcon } from 'lucide-svelte';

	export let student: Student;
</script>

<div class="card bg-base-200 border border-base-300 shadow-md mt-5">
  <div class="card-body">
    <div class="flex items-center justify-start gap-3">
      <div class="p-2 bg-linear-to-bl from-secondary to-accent rounded-md text-secondary-content"><UsersIcon/></div>
      <div class="flex flex-col gap-0.5">
        <h2 class="card-title">অভিভাবকের তথ্য</h2>
        <h3 class="tracking-wide">Guardian Information</h3>
      </div>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 responsive-border rounded-lg mt-2 border-white/10">
      {#each Object.entries({
        'অভিভাবকের নাম': student.guardian_name,
        'Guardian Mobile': student.mobile_number_guardian,
        'পেশা (Profession)': student.guardian_profession,
        "কর্মস্থল (Work Station)": student.guardian_work_station,
        'মাসিক আয় (Monthly Income)': student.guardian_monthly_income,
        "Religion": student.religion,
      }) as [k, v]}
        <div class="py-3 px-5 flex flex-col gap-1 hover:bg-primary/5">
          <span class="uppercase text-xs tracking-wide text-base-content/70 font-semibold">{k}</span>
          <span class="font-semibold">{v || 'N/A'}</span>
        </div>
      {/each}
    </div>
  </div>
</div>
