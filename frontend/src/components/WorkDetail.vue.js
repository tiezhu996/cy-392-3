import { computed } from "vue";
import { useWorkStore } from "../stores/workStore";
import StarRating from "./StarRating.vue";
const props = defineProps();
const __VLS_emit = defineEmits();
const store = useWorkStore();
const userRating = computed(() => props.work ? store.getUserRating(props.work.id) : 0);
function handleRate(score) {
    if (props.work)
        store.rate(props.work.id, score);
}
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
if (__VLS_ctx.work) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ onClick: (...[$event]) => {
                if (!(__VLS_ctx.work))
                    return;
                __VLS_ctx.$emit('close');
            } },
        ...{ class: "detail-mask" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({
        ...{ class: "detail" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
        ...{ onClick: (...[$event]) => {
                if (!(__VLS_ctx.work))
                    return;
                __VLS_ctx.$emit('close');
            } },
        ...{ class: "close" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "carousel" },
    });
    for (const [img] of __VLS_getVForSourceType((__VLS_ctx.work.images))) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.img)({
            key: (img),
            src: (img),
            alt: (__VLS_ctx.work.title),
        });
    }
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({});
    (__VLS_ctx.work.title);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "rating-section" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "avg-rating" },
    });
    /** @type {[typeof StarRating, ]} */ ;
    // @ts-ignore
    const __VLS_0 = __VLS_asFunctionalComponent(StarRating, new StarRating({
        modelValue: (Math.round(__VLS_ctx.work.averageRating)),
        readonly: true,
        size: "md",
    }));
    const __VLS_1 = __VLS_0({
        modelValue: (Math.round(__VLS_ctx.work.averageRating)),
        readonly: true,
        size: "md",
    }, ...__VLS_functionalComponentArgsRest(__VLS_0));
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        ...{ class: "rating-text" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.strong, __VLS_intrinsicElements.strong)({});
    (__VLS_ctx.work.ratingCount > 0 ? __VLS_ctx.work.averageRating.toFixed(1) : '暂无');
    if (__VLS_ctx.work.ratingCount > 0) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
        (__VLS_ctx.work.ratingCount);
    }
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "user-rating" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        ...{ class: "rating-label" },
    });
    /** @type {[typeof StarRating, ]} */ ;
    // @ts-ignore
    const __VLS_3 = __VLS_asFunctionalComponent(StarRating, new StarRating({
        ...{ 'onUpdate:modelValue': {} },
        modelValue: (__VLS_ctx.userRating),
        size: "lg",
    }));
    const __VLS_4 = __VLS_3({
        ...{ 'onUpdate:modelValue': {} },
        modelValue: (__VLS_ctx.userRating),
        size: "lg",
    }, ...__VLS_functionalComponentArgsRest(__VLS_3));
    let __VLS_6;
    let __VLS_7;
    let __VLS_8;
    const __VLS_9 = {
        'onUpdate:modelValue': (__VLS_ctx.handleRate)
    };
    var __VLS_5;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
    (__VLS_ctx.work.description);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.ul, __VLS_intrinsicElements.ul)({});
    for (const [m] of __VLS_getVForSourceType((__VLS_ctx.work.materials))) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.li, __VLS_intrinsicElements.li)({
            key: (m),
        });
        (m);
    }
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.ol, __VLS_intrinsicElements.ol)({});
    for (const [step] of __VLS_getVForSourceType((__VLS_ctx.work.steps))) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.li, __VLS_intrinsicElements.li)({
            key: (step),
        });
        (step);
    }
    __VLS_asFunctionalElement(__VLS_intrinsicElements.footer, __VLS_intrinsicElements.footer)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.strong, __VLS_intrinsicElements.strong)({});
    (__VLS_ctx.work.author.name);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
    (__VLS_ctx.work.author.bio);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
        ...{ onClick: (...[$event]) => {
                if (!(__VLS_ctx.work))
                    return;
                __VLS_ctx.$emit('follow', __VLS_ctx.work.author.id);
            } },
    });
    (__VLS_ctx.work.author.followed ? "已关注" : "关注作者");
}
/** @type {__VLS_StyleScopedClasses['detail-mask']} */ ;
/** @type {__VLS_StyleScopedClasses['detail']} */ ;
/** @type {__VLS_StyleScopedClasses['close']} */ ;
/** @type {__VLS_StyleScopedClasses['carousel']} */ ;
/** @type {__VLS_StyleScopedClasses['rating-section']} */ ;
/** @type {__VLS_StyleScopedClasses['avg-rating']} */ ;
/** @type {__VLS_StyleScopedClasses['rating-text']} */ ;
/** @type {__VLS_StyleScopedClasses['user-rating']} */ ;
/** @type {__VLS_StyleScopedClasses['rating-label']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            StarRating: StarRating,
            userRating: userRating,
            handleRate: handleRate,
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
//# sourceMappingURL=WorkDetail.vue.js.map