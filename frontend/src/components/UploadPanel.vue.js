import { ref } from "vue";
import { useWorkStore } from "../stores/workStore";
const store = useWorkStore();
const title = ref("我的新作品");
const material = ref("棉线,木片");
function add() {
    const work = { id: crypto.randomUUID(), title: title.value, type: "other", difficulty: "beginner", materials: material.value.split(",").map((i) => i.trim()), durationHours: 3, images: [`https://picsum.photos/seed/${Date.now()}/520/760`], description: "通过上传面板添加的手工作品示例。", steps: ["整理材料", "制作主体", "完成装饰"], author: { id: "me", name: "我的工作台", bio: "记录自己的手作过程。", followed: false }, likes: 0, collected: false, ratings: [], averageRating: 0, ratingCount: 0, createdAt: new Date().toISOString() };
    store.addWork(work);
}
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({
    ...{ class: "upload" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.input)({});
(__VLS_ctx.title);
__VLS_asFunctionalElement(__VLS_intrinsicElements.input)({});
(__VLS_ctx.material);
__VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
    ...{ onClick: (__VLS_ctx.add) },
});
/** @type {__VLS_StyleScopedClasses['upload']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            title: title,
            material: material,
            add: add,
        };
    },
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
});
; /* PartiallyEnd: #4569/main.vue */
//# sourceMappingURL=UploadPanel.vue.js.map