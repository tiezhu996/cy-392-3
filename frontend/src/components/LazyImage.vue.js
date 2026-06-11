import { useLazyImage } from "../composables/useLazyImage";
const props = defineProps();
const { el, visibleSrc } = useLazyImage(props.src);
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.img)({
    ref: "el",
    ...{ class: "lazy-image" },
    src: (__VLS_ctx.visibleSrc || 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22/%3E'),
    alt: (__VLS_ctx.alt),
});
/** @type {typeof __VLS_ctx.el} */ ;
/** @type {__VLS_StyleScopedClasses['lazy-image']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            el: el,
            visibleSrc: visibleSrc,
        };
    },
    __typeProps: {},
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeProps: {},
});
; /* PartiallyEnd: #4569/main.vue */
//# sourceMappingURL=LazyImage.vue.js.map