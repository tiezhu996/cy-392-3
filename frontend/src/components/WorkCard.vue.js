import LazyImage from "./LazyImage.vue";
import StarRating from "./StarRating.vue";
const __VLS_props = defineProps();
const __VLS_emit = defineEmits();
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.article, __VLS_intrinsicElements.article)({
    ...{ class: "work-card" },
});
/** @type {[typeof LazyImage, ]} */ ;
// @ts-ignore
const __VLS_0 = __VLS_asFunctionalComponent(LazyImage, new LazyImage({
    ...{ 'onClick': {} },
    src: (__VLS_ctx.work.images[0]),
    alt: (__VLS_ctx.work.title),
}));
const __VLS_1 = __VLS_0({
    ...{ 'onClick': {} },
    src: (__VLS_ctx.work.images[0]),
    alt: (__VLS_ctx.work.title),
}, ...__VLS_functionalComponentArgsRest(__VLS_0));
let __VLS_3;
let __VLS_4;
let __VLS_5;
const __VLS_6 = {
    onClick: (...[$event]) => {
        __VLS_ctx.$emit('select', __VLS_ctx.work);
    }
};
var __VLS_2;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "card-body" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({});
(__VLS_ctx.work.title);
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
(__VLS_ctx.work.description);
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "meta" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
(__VLS_ctx.work.difficulty);
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
(__VLS_ctx.work.durationHours);
if (__VLS_ctx.work.ratingCount > 0) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "rating-row" },
    });
    /** @type {[typeof StarRating, ]} */ ;
    // @ts-ignore
    const __VLS_7 = __VLS_asFunctionalComponent(StarRating, new StarRating({
        modelValue: (Math.round(__VLS_ctx.work.averageRating)),
        readonly: true,
        size: "sm",
    }));
    const __VLS_8 = __VLS_7({
        modelValue: (Math.round(__VLS_ctx.work.averageRating)),
        readonly: true,
        size: "sm",
    }, ...__VLS_functionalComponentArgsRest(__VLS_7));
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        ...{ class: "rating-score" },
    });
    (__VLS_ctx.work.averageRating.toFixed(1));
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "actions" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.$emit('like', __VLS_ctx.work.id);
        } },
});
(__VLS_ctx.work.likes);
__VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.$emit('collect', __VLS_ctx.work.id);
        } },
});
(__VLS_ctx.work.collected ? "已收藏" : "收藏");
/** @type {__VLS_StyleScopedClasses['work-card']} */ ;
/** @type {__VLS_StyleScopedClasses['card-body']} */ ;
/** @type {__VLS_StyleScopedClasses['meta']} */ ;
/** @type {__VLS_StyleScopedClasses['rating-row']} */ ;
/** @type {__VLS_StyleScopedClasses['rating-score']} */ ;
/** @type {__VLS_StyleScopedClasses['actions']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            LazyImage: LazyImage,
            StarRating: StarRating,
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
//# sourceMappingURL=WorkCard.vue.js.map