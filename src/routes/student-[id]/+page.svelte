<script lang="ts">
	import { CDN, defaultImg } from '$lib/func.js';
	import AcademicRecords from './components/AcademicRecords.svelte';
	import AddressInfo from './components/AddressInfo.svelte';
	import ExamResultSection from './components/ExamResultSection.svelte';
	import GuardianInfo from './components/GuardianInfo.svelte';
	import HscResultSection from './components/HscResultSection.svelte';
	import HscSubjectSelection from './components/HscSubjectSelection.svelte';
	import PersonalInfo from './components/PersonalInfo.svelte';
	import SscResultSection from './components/SscResultSection.svelte';
	import StudentProfile from './components/StudentProfile.svelte';

	export let data;

	$: s = data.student;
</script>

<svelte:head>
  <title>{s.name_english} - GMMCCK</title>
  <meta property="og:title" content="{s.name_english} - GMMCCK" />
  <meta property="og:description" content="{s.name_english} is a child of {s.father_name_english} and {s.mother_name_english} who was born on {s.date_of_birth} reading now in group {s.group.replaceAll('_', ' ')}" />
  <meta property="og:image" content="https:{CDN(s.photo || defaultImg)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="{s.name_english} - GMMCCK" />
  <meta name="twitter:description" content="{s.name_english} is a child of {s.father_name_english} and {s.mother_name_english} who was born on {s.date_of_birth} reading now in group {s.group.replaceAll('_', ' ')}" />
  <meta name="twitter:image" content="https:{CDN(s.photo || defaultImg)}" />
</svelte:head>

<StudentProfile student={s} />
<PersonalInfo student={s} />
<GuardianInfo student={s} />
<AddressInfo student={s} />
<AcademicRecords student={s} />
<SscResultSection student={s} />
<HscSubjectSelection student={s} />

{#if s.half_yearly_result}
  <ExamResultSection result={s.half_yearly_result} type="hyr" roll={s.roll} />
{/if}
{#if s.year_final_result}
  <ExamResultSection result={s.year_final_result} type="yfr" roll={s.roll} />
{/if}
{#if s.pre_test_result}
  <ExamResultSection result={s.pre_test_result} type="pre" roll={s.roll} />
{/if}

{#if s.hsc_gpa || s.hsc_result}
  <HscResultSection student={s} />
{/if}
