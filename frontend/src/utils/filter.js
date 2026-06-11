export function filterWorks(works, filter) {
    return works.filter((work) => {
        const textMatch = `${work.title} ${work.description}`.toLowerCase().includes(filter.keyword.toLowerCase());
        const typeMatch = filter.type === "all" || work.type === filter.type;
        const diffMatch = filter.difficulty === "all" || work.difficulty === filter.difficulty;
        const collectMatch = !filter.onlyCollected || work.collected;
        return textMatch && typeMatch && diffMatch && collectMatch;
    }).sort((a, b) => {
        if (filter.sort === "rating") {
            if (b.averageRating !== a.averageRating)
                return b.averageRating - a.averageRating;
            return b.ratingCount - a.ratingCount;
        }
        if (filter.sort === "hot")
            return b.likes - a.likes;
        return b.createdAt.localeCompare(a.createdAt);
    });
}
//# sourceMappingURL=filter.js.map