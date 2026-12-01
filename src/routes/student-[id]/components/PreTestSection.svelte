<script lang="ts">
	import { ClipboardListIcon, ExternalLinkIcon, HourglassIcon } from 'lucide-svelte';

	export let roll: string;

	const examName = 'HSC Pre Test 2027';
	const session = '2025-2026';
</script>

<div class="card bg-base-200 border border-base-300 shadow-md mt-5" id="pre-test">
	<div class="card-body">
		<div class="flex items-center justify-start gap-3">
			<div class="p-2 bg-linear-to-bl from-orange-700 to-rose-700 rounded-md text-white/90"><ClipboardListIcon /></div>
			<div class="flex flex-col gap-0.5">
				<h2 class="card-title">প্রাক-নির্বাচনী পরীক্ষা</h2>
				<h3 class="tracking-wide">Pre Test Exam</h3>
				<span class="badge badge-soft badge-xs font-mono">{examName}</span>
			</div>
		</div>

		<div class="mt-2 flex flex-col items-center gap-4 py-4 text-center">
			<p class="flex items-center justify-center gap-2 text-sm text-base-content/60">
				<HourglassIcon class="size-4 shrink-0 text-warning" />
				<span>এই পরীক্ষার ফলাফল এখনো এই ওয়েবসাইটে যুক্ত হয়নি।</span>
			</p>
			<form
				action="https://www.mmcitycollege.edu.bd/index.php/academic-info/class-eleven-results-2"
				method="post"
				target="_blank"
				enctype="multipart/form-data"
			>
				<input type="hidden" name="jform[exam_name]" value={examName} />
				<input type="hidden" name="jform[session]" value={session} />
				<input type="hidden" name="jform[roll]" value={roll} />
				<input type="hidden" name="task" value="academyaid.showResult" />
				<button type="submit" class="btn btn-info btn-soft">
					View Original <ExternalLinkIcon class="size-4 -mt-1" />
				</button>
			</form>
		</div>
	</div>
</div>
