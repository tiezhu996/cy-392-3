import { defineStore } from "pinia";
import { computed, ref } from "vue";
import { mockWorks } from "../mock/works";
import { readWorks, writeWorks } from "../storage/indexedDb";
import { filterWorks } from "../utils/filter";
const CURRENT_USER_ID = "current-user";
export const useWorkStore = defineStore("works", () => {
    const works = ref([]);
    const filter = ref({ keyword: "", type: "all", difficulty: "all", sort: "latest", onlyCollected: false });
    const selected = ref(null);
    const displayed = computed(() => filterWorks(works.value, filter.value));
    async function hydrate() {
        const saved = await readWorks();
        works.value = saved.length ? saved : mockWorks;
        if (!saved.length)
            await writeWorks(works.value);
    }
    function persist() { writeWorks(works.value); }
    function like(id) { const item = works.value.find((w) => w.id === id); if (item)
        item.likes += 1; persist(); }
    function collect(id) { const item = works.value.find((w) => w.id === id); if (item)
        item.collected = !item.collected; persist(); }
    function follow(authorId) { works.value.forEach((w) => { if (w.author.id === authorId)
        w.author.followed = !w.author.followed; }); persist(); }
    function addWork(work) { works.value.unshift(work); persist(); }
    function rate(id, score) {
        const item = works.value.find((w) => w.id === id);
        if (!item)
            return;
        const existing = item.ratings.find((r) => r.userId === CURRENT_USER_ID);
        if (existing) {
            existing.score = score;
            existing.createdAt = new Date().toISOString();
        }
        else {
            item.ratings.push({ userId: CURRENT_USER_ID, score, createdAt: new Date().toISOString() });
        }
        item.ratingCount = item.ratings.length;
        const total = item.ratings.reduce((sum, r) => sum + r.score, 0);
        item.averageRating = Number((total / item.ratings.length).toFixed(1));
        persist();
    }
    function getUserRating(id) {
        const item = works.value.find((w) => w.id === id);
        if (!item)
            return 0;
        const r = item.ratings.find((r) => r.userId === CURRENT_USER_ID);
        return r ? r.score : 0;
    }
    return { works, filter, selected, displayed, hydrate, like, collect, follow, addWork, rate, getUserRating };
});
//# sourceMappingURL=workStore.js.map