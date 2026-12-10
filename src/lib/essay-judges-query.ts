export const essayJudgesQuery = `coalesce(*[_type == "essayJudges"][0], *[_type == "essay"][0].judges)`;
