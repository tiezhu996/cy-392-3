import { onMounted } from "vue";
import FilterBar from "../components/FilterBar.vue";
import MasonryGrid from "../components/MasonryGrid.vue";
import UploadPanel from "../components/UploadPanel.vue";
import WorkDetail from "../components/WorkDetail.vue";
import { useWorkStore } from "../stores/workStore";
const store = useWorkStore();
onMounted(store.hydrate);
function toggleTheme() {
    document.documentElement.classList.toggle("dark");
}
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.main, __VLS_intrinsicElements.main)({
    ...{ class: "page" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.header, __VLS_intrinsicElements.header)({
    ...{ class: "hero" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.h1, __VLS_intrinsicElements.h1)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
    ...{ onClick: (__VLS_ctx.toggleTheme) },
});
/** @type {[typeof UploadPanel, ]} */ ;
// @ts-ignore
const __VLS_0 = __VLS_asFunctionalComponent(UploadPanel, new UploadPanel({}));
const __VLS_1 = __VLS_0({}, ...__VLS_functionalComponentArgsRest(__VLS_0));
/** @type {[typeof FilterBar, ]} */ ;
// @ts-ignore
const __VLS_3 = __VLS_asFunctionalComponent(FilterBar, new FilterBar({}));
const __VLS_4 = __VLS_3({}, ...__VLS_functionalComponentArgsRest(__VLS_3));
/** @type {[typeof MasonryGrid, ]} */ ;
// @ts-ignore
const __VLS_6 = __VLS_asFunctionalComponent(MasonryGrid, new MasonryGrid({
    ...{ 'onSelect': {} },
    ...{ 'onLike': {} },
    ...{ 'onCollect': {} },
    works: (__VLS_ctx.store.displayed),
}));
const __VLS_7 = __VLS_6({
    ...{ 'onSelect': {} },
    ...{ 'onLike': {} },
    ...{ 'onCollect': {} },
    works: (__VLS_ctx.store.displayed),
}, ...__VLS_functionalComponentArgsRest(__VLS_6));
let __VLS_9;
let __VLS_10;
let __VLS_11;
const __VLS_12 = {
    onSelect: (...[$event]) => {
        __VLS_ctx.store.selected = $event;
    }
};
const __VLS_13 = {
    onLike: (__VLS_ctx.store.like)
};
const __VLS_14 = {
    onCollect: (__VLS_ctx.store.collect)
};
var __VLS_8;
/** @type {[typeof WorkDetail, ]} */ ;
// @ts-ignore
const __VLS_15 = __VLS_asFunctionalComponent(WorkDetail, new WorkDetail({
    ...{ 'onClose': {} },
    ...{ 'onFollow': {} },
    work: (__VLS_ctx.store.selected),
}));
const __VLS_16 = __VLS_15({
    ...{ 'onClose': {} },
    ...{ 'onFollow': {} },
    work: (__VLS_ctx.store.selected),
}, ...__VLS_functionalComponentArgsRest(__VLS_15));
let __VLS_18;
let __VLS_19;
let __VLS_20;
const __VLS_21 = {
    onClose: (...[$event]) => {
        __VLS_ctx.store.selected = null;
    }
};
const __VLS_22 = {
    onFollow: (__VLS_ctx.store.follow)
};
var __VLS_17;
/** @type {__VLS_StyleScopedClasses['page']} */ ;
/** @type {__VLS_StyleScopedClasses['hero']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            FilterBar: FilterBar,
            MasonryGrid: MasonryGrid,
            UploadPanel: UploadPanel,
            WorkDetail: WorkDetail,
            store: store,
            toggleTheme: toggleTheme,
        };
    },
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
});
; /* PartiallyEnd: #4569/main.vue */
//# sourceMappingURL=GalleryView.vue.js.map