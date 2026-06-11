import { computed, ref, watch } from "vue";
const props = defineProps();
const emit = defineEmits();
const currentValue = ref(props.modelValue);
const hoverValue = ref(0);
watch(() => props.modelValue, (val) => {
    currentValue.value = val;
});
const displayValue = computed(() => hoverValue.value || currentValue.value);
function setRating(score) {
    if (props.readonly)
        return;
    currentValue.value = score;
    emit("update:modelValue", score);
}
function onHover(score) {
    if (props.readonly)
        return;
    hoverValue.value = score;
}
function onLeave() {
    hoverValue.value = 0;
}
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
/** @type {__VLS_StyleScopedClasses['star']} */ ;
/** @type {__VLS_StyleScopedClasses['star']} */ ;
/** @type {__VLS_StyleScopedClasses['star']} */ ;
/** @type {__VLS_StyleScopedClasses['interactive']} */ ;
/** @type {__VLS_StyleScopedClasses['star-rating']} */ ;
/** @type {__VLS_StyleScopedClasses['star']} */ ;
/** @type {__VLS_StyleScopedClasses['star-rating']} */ ;
/** @type {__VLS_StyleScopedClasses['star']} */ ;
/** @type {__VLS_StyleScopedClasses['star-rating']} */ ;
/** @type {__VLS_StyleScopedClasses['star']} */ ;
/** @type {__VLS_StyleScopedClasses['star-rating']} */ ;
/** @type {__VLS_StyleScopedClasses['star']} */ ;
// CSS variable injection 
// CSS variable injection end 
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ onMouseleave: (__VLS_ctx.onLeave) },
    ...{ class: "star-rating" },
    ...{ class: ([__VLS_ctx.size || 'md', { readonly: __VLS_ctx.readonly }]) },
});
for (const [i] of __VLS_getVForSourceType((5))) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        ...{ onClick: (...[$event]) => {
                __VLS_ctx.setRating(i);
            } },
        ...{ onMouseenter: (...[$event]) => {
                __VLS_ctx.onHover(i);
            } },
        key: (i),
        ...{ class: "star" },
        ...{ class: ({ active: i <= __VLS_ctx.displayValue, interactive: !__VLS_ctx.readonly }) },
    });
}
/** @type {__VLS_StyleScopedClasses['star-rating']} */ ;
/** @type {__VLS_StyleScopedClasses['star']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            displayValue: displayValue,
            setRating: setRating,
            onHover: onHover,
            onLeave: onLeave,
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
//# sourceMappingURL=StarRating.vue.js.map