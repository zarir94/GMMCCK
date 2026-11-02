<script lang="ts">
	export let total: number;
	export let full: number;
	export let percent: number;
	export let gpa: string | number | null = null;
	export let gpaLabel = 'GPA';

	$: numericGpa =
		typeof gpa === 'number'
			? gpa
			: gpa != null && gpa !== '' && !Number.isNaN(Number(gpa))
				? Number(gpa)
				: null;
	$: gpaText =
		typeof gpa === 'number'
			? gpa.toFixed(2)
			: gpa === 'ABSENT'
				? 'অনুপস্থিত'
				: gpa === 'FAIL'
					? 'অকৃতকার্য'
					: (gpa ?? '—');
	$: gpaCaption =
		numericGpa != null
			? 'উত্তীর্ণ (Passed)'
			: gpa === 'ABSENT'
				? 'পরীক্ষায় অংশগ্রহণ করেননি (Absent)'
				: gpa === 'FAIL'
					? 'পাস করতে পারেননি (Failed)'
					: 'ফলাফল পাওয়া যায়নি';
	$: tone =
		numericGpa != null
			? 'border-success/30 bg-success/10 text-success'
			: gpa === 'ABSENT'
				? 'border-warning/30 bg-warning/10 text-warning'
				: gpa === 'FAIL'
					? 'border-error/30 bg-error/10 text-error'
					: 'border-base-300 bg-base-100 text-base-content';
</script>

<div class="mt-2 flex flex-col gap-4 rounded-xl border px-5 py-4 sm:flex-row sm:items-center sm:justify-between {tone}">
	{#if gpa != null}
		<div class="flex flex-col gap-1">
			<span class="text-xs font-semibold uppercase tracking-wider opacity-60">{gpaLabel}</span>
			<div class="flex items-baseline gap-2">
				<span class="font-black leading-none {numericGpa != null ? 'font-mono text-4xl tracking-tight' : 'text-2xl'}">{gpaText}</span>
				{#if numericGpa != null}
					<span class="text-sm font-semibold opacity-50">/ 5.00</span>
				{/if}
			</div>
			<span class="text-sm font-semibold opacity-80">{gpaCaption}</span>
		</div>
	{/if}
	<div class="flex items-center justify-between gap-8 sm:justify-end">
		<div>
			<div class="text-xs font-semibold uppercase tracking-wider opacity-60">মোট নম্বর (Total)</div>
			<div class="font-mono text-2xl font-black sm:text-3xl">{total}<span class="text-base font-bold opacity-50">/{full}</span></div>
		</div>
		<div class="sm:text-right">
			<div class="text-xs font-semibold uppercase tracking-wider opacity-60">Overall</div>
			<div class="font-mono text-xl font-bold">{percent}%</div>
		</div>
	</div>
</div>
