import WorkCard from "./WorkCard.vue";
const __VLS_props = defineProps();
const __VLS_emit = defineEmits();
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({
    ...{ class: "masonry" },
});
for (const [work] of __VLS_getVForSourceType((__VLS_ctx.works))) {
    /** @type {[typeof WorkCard, ]} */ ;
    // @ts-ignore
    const __VLS_0 = __VLS_asFunctionalComponent(WorkCard, new WorkCard({
        ...{ 'onSelect': {} },
        ...{ 'onLike': {} },
        ...{ 'onCollect': {} },
        key: (work.id),
        work: (work),
    }));
    const __VLS_1 = __VLS_0({
        ...{ 'onSelect': {} },
        ...{ 'onLike': {} },
        ...{ 'onCollect': {} },
        key: (work.id),
        work: (work),
    }, ...__VLS_functionalComponentArgsRest(__VLS_0));
    let __VLS_3;
    let __VLS_4;
    let __VLS_5;
    const __VLS_6 = {
        onSelect: (...[$event]) => {
            __VLS_ctx.$emit('select', $event);
        }
    };
    const __VLS_7 = {
        onLike: (...[$event]) => {
            __VLS_ctx.$emit('like', $event);
        }
    };
    const __VLS_8 = {
        onCollect: (...[$event]) => {
            __VLS_ctx.$emit('collect', $event);
        }
    };
    var __VLS_2;
}
/** @type {__VLS_StyleScopedClasses['masonry']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            WorkCard: WorkCard,
        };
    },
    __typeEmits: {},
    __typeProps: {},
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeEmits: {},
    __typeProps: {},
});
; /* PartiallyEnd: #4569/main.vue */
//# sourceMappingURL=MasonryGrid.vue.js.map