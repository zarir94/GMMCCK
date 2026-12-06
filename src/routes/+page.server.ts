import parsedData from "$lib/parsedData";
import type { PageServerLoad } from "./$types";
import stats_hsc from "./stats_hsc";
import stats_pre_test from "./stats_pre_test";

export const load: PageServerLoad = async ({  }) => {
    let students = parsedData
			.slice(0, 36)
			.map((s) => ({
				id: s.id,
				roll: s.roll,
				date: s.date,
				name: s.name_english,
				group: s.group,
				photo: s.photo,
			}));
    return {
        students,
        hsc: stats_hsc,
        pre: stats_pre_test,
    };
};

