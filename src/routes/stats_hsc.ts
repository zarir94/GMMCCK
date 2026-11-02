import parsedData, { type Student } from "$lib/parsedData";

type Summary = {
    total: number;
    passed: number;
    failed: number;
    gpa: number[];
};

// parsedData is newest-first, so the first record wins when a roll is duplicated.
const seenRolls = new Set<string>();
const hscStudents = parsedData.filter((s) => {
    if (s.hsc_gpa == null && !s.hsc_result?.length) return false;
    if (seenRolls.has(s.roll)) return false;
    seenRolls.add(s.roll);
    return true;
});

function summarize(students: Student[]): Summary {
    const passed = students.filter((s) => typeof s.hsc_gpa === 'number');
    return {
        total: students.length,
        passed: passed.length,
        failed: students.filter((s) => s.hsc_gpa === 'FAIL').length,
        gpa: [1, 2, 3, 4, 5].map(
            (n) => passed.filter((s) => Math.floor(Number(s.hsc_gpa)) === n).length
        )
    };
}

const overall = summarize(hscStudents);
const science = summarize(hscStudents.filter((s) => s.group == 'science'));
const humanities = summarize(hscStudents.filter((s) => s.group == 'humanities'));
const business = summarize(hscStudents.filter((s) => s.group == 'business_studies'));

export default {
    totalStudent: overall.total,
    passedStudent: overall.passed,
    failedStudent: overall.failed,
    gpa1Student: overall.gpa[0],
    gpa2Student: overall.gpa[1],
    gpa3Student: overall.gpa[2],
    gpa4Student: overall.gpa[3],
    gpa5Student: overall.gpa[4],
    totalScienceStudent: science.total,
    passedScienceStudent: science.passed,
    failedScienceStudent: science.failed,
    gpa1ScienceStudent: science.gpa[0],
    gpa2ScienceStudent: science.gpa[1],
    gpa3ScienceStudent: science.gpa[2],
    gpa4ScienceStudent: science.gpa[3],
    gpa5ScienceStudent: science.gpa[4],
    totalHumanitiesStudent: humanities.total,
    passedHumanitiesStudent: humanities.passed,
    failedHumanitiesStudent: humanities.failed,
    gpa1HumanitiesStudent: humanities.gpa[0],
    gpa2HumanitiesStudent: humanities.gpa[1],
    gpa3HumanitiesStudent: humanities.gpa[2],
    gpa4HumanitiesStudent: humanities.gpa[3],
    gpa5HumanitiesStudent: humanities.gpa[4],
    totalBusinessStudent: business.total,
    passedBusinessStudent: business.passed,
    failedBusinessStudent: business.failed,
    gpa1BusinessStudent: business.gpa[0],
    gpa2BusinessStudent: business.gpa[1],
    gpa3BusinessStudent: business.gpa[2],
    gpa4BusinessStudent: business.gpa[3],
    gpa5BusinessStudent: business.gpa[4]
};
