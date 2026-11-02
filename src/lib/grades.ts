export function getGradeTheme(letter: string) {
	if (letter === 'Absent' || letter === 'X') return 'bg-accent/10 text-accent border-accent/20';
	if (letter.startsWith('A')) return 'bg-success/10 text-success border-success/20'; // A+, A, A-
	if (letter === 'B' || letter === 'C') return 'bg-info/10 text-info border-info/20'; // B, C
	if (letter === 'D') return 'bg-warning/10 text-warning border-warning/20'; // D
	if (letter === 'F') return 'bg-error/10 text-error border-error/20'; // F
	return 'bg-base-200 text-base-content border-base-300';
}

export function getGradeBadge(letter: string) {
	if (letter === 'Absent' || letter === 'X') return 'badge-accent';
	if (letter.startsWith('A')) return 'badge-success'; // A+, A, A-
	if (letter === 'B' || letter === 'C') return 'badge-info'; // B, C
	if (letter === 'D') return 'badge-warning'; // D
	if (letter === 'F') return 'badge-error'; // F
	return 'badge-accent';
}
