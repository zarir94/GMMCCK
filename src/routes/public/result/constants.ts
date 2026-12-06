export const BASE_URL =
	'https://www.mmcitycollege.edu.bd/index.php/academic-info/class-eleven-results-2';

export const EXAMS = {
	hy: 'HSC Half Yearly 2026',
	yf: 'HSC Year Final 2026',
	pt: 'HSC Pre Test 2027'
} as const;

export type ExamCode = keyof typeof EXAMS;
