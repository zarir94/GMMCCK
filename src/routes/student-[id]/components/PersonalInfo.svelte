<script lang="ts">
	import type { Student } from '$lib/parsedData';
	import { formatDate } from '$lib/func.js';
	import { UserIcon } from 'lucide-svelte';

	export let student: Student;
</script>

<div class="card bg-base-200 border border-base-300 shadow-md mt-10">
  <div class="card-body">
    <div class="flex items-center justify-start gap-3">
      <div class="p-2 bg-linear-to-bl from-primary to-warning rounded-md text-primary-content"><UserIcon/></div>
      <div class="flex flex-col gap-0.5">
        <h2 class="card-title">ব্যক্তিগত তথ্য</h2>
        <h3 class="tracking-wide">Personal Information</h3>
      </div>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 responsive-border rounded-lg mt-2 border-white/10">
      {#each Object.entries({
        'নাম (বাংলা)': student.name_bangla,
        'Name (English)': student.name_english,
        'পিতার নাম (বাংলা)': student.father_name_bangla,
        "Father's Name (English)": student.father_name_english,
        'মাতার নাম (বাংলা)': student.mother_name_bangla,
        "Mother's Name (English)": student.mother_name_english,
        'Form Created': formatDate(student.date, 'long'),
        'Date of Birth': formatDate(student.date_of_birth, 'long'),
        'Religion': student.religion,
        'Blood Group': student.blood_group,
        'Mobile (Student) ': student.mobile_number_student,
        'Online Birth Registration No.': student.online_birth_reg_no,
      }) as [k, v]}
        <div class="py-3 px-5 flex flex-col gap-1 hover:bg-primary/5">
          <span class="uppercase text-xs tracking-wide text-base-content/70 font-semibold">{k}</span>
          <span class="font-semibold">{v || 'N/A'}</span>
        </div>
      {/each}
    </div>
  </div>
</div>
