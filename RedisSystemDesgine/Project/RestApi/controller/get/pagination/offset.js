export const offset_mongo = (page, limit) => {

    page = Math.max(
        Number(page) || 1,
        1
    );

    limit = Math.min(
        Number(limit) || 10,
        50
    );

    return { page, limit };
};