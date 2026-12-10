export const webinarSpeakersQuery = `coalesce(*[_type == "speakers"][0], *[_type == "webinar"][0].speakers)`;
