import { createBrowserRouter, Outlet } from "react-router-dom";
import App from "../App";
import { Flex, Spin } from "antd";
import React, { lazy, Suspense } from "react";
import { withKeepAlive } from "../keep-alive";
import { store } from "../store";

const ProductLog = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "product-log" */ "../pages/log-manage/product-log"
        ),
);
const SearchLog = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "search-log" */ "../pages/log-manage/search-log"
        ),
);

const CustomerSearch = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "customer-search" */ "../pages/customer-manage/customer-search"
        ),
);
const GroupManage = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "group-manage" */ "../pages/customer-manage/group-manage"
        ),
);


const OrderManage = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "order-manage" */ "../pages/order/order-manage"
        ),
);

const ExpressStatus = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "express-status" */ "../pages/order/express-status"
        ),
);

const OrderBill = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "order-bill" */ "../pages/order/order-bill"
        ),
);

const AllotList = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "allot-list" */ "../pages/order/allot-list"
        ),
);

const UpgradeService = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "upgrade-service" */ "../pages/order/upgrade-service"
        ),
);

const TransferManage = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "transfer-manage" */ "../pages/order/transfer-manage"
        ),
);

const DeviceBuyout = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "device-buyout" */ "../pages/order/device-buyout"
        ),
);

const BuyoutList = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "buyout-list" */ "../pages/order/buyout-list"
        ),
);

const ChangeYear = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "change-year" */ "../pages/order/change-year"
        ),
);


const VideoLibrary = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "video-library" */ "../pages/material/video-library"
        ),
);


const ImageLibrary = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "image-library" */ "../pages/material/image-library"
        ),
);


const AdjustStatistics = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "adjust-statistics" */ "../pages/adjust/adjust-statistics"
        ),
);


const AdjustTool = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "adjust-tool" */ "../pages/adjust/adjust-tool"
        ),
);

const AfterOff = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "after-off" */ "../pages/after/after-off"
        ),
);


const ProductCategory = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "product-category" */ "../pages/product/product-category"
        ),
);


const ProductBrand = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "product-brand" */ "../pages/product/product-brand"
        ),
);

const PeleaseSale = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "release-sale" */ "../pages/product/release-sale"
        ),
);

const PeleaseRent = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "release-rent" */ "../pages/product/release-rent"
        ),
);

const ProductList = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "product-list" */ "../pages/product/product-list"
        ),
);

// upgrade-spu
const UpgradeSpu = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "upgrade-spu" */ "../pages/product/upgrade-spu"
        ),
);

const AssembleSingle = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "assemble-single" */ "../pages/product/assemble-single"
        ),
);

const AssembleComplex = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "assemble-complex" */ "../pages/product/assemble-complex"
        ),
);

const MatchGroup = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "match-group" */ "../pages/product/match-group"
        ),
);

const CombineList = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "combine-list" */ "../pages/product/combine-list"
        ),
);

const ModifyProduct = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "modify-product" */ "../pages/product/modify-product"
        ),
);

const RecommendList = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "recommend-list" */ "../pages/product/recommend-list"
        ),
);



const UpgradeScheme = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "upgrade-scheme" */ "../pages/product/upgrade-scheme"
        ),
);

const AnnualDiscount = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "annual-discount" */ "../pages/product/annual-discount"
        ),
);

const HelpCenter = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "help-center" */ "../pages/content/help-center"
        ),
);
const StationInformations = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "station-informations" */ "../pages/content/station-informations"
        ),
);


const HomeManage = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "home-manage" */ "../pages/content/home-manage"
        ),
);

const SubjectManage = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "subject-manage" */ "../pages/content/subject-manage"
        ),
);

const CustomerComment = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "customer-comment" */ "../pages/content/customer-comment"
        ),
);

const PromotionManagement = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "promotion-management" */ "../pages/content/promotion-management"
        ),
);

const InvestManage = lazy(
    () =>
        import(
            /* webpackPrefetch: true */ /* webpackChunkName: "invest-manage" */ "../pages/content/invest-manage"
        ),
);





const ProductLogPage = withKeepAlive(ProductLog, { cacheId: "/product-log" });
const SearchLogPage = withKeepAlive(SearchLog, { cacheId: "/search-log" });


// CustomerSearchPage GroupManagePage
const CustomerSearchPage = withKeepAlive(CustomerSearch, {
    cacheId: "/customer-search",
});
const GroupManagePage = withKeepAlive(GroupManage, {
    cacheId: "/group-manage",
});

const OrderManagePage = withKeepAlive(OrderManage, {
    cacheId: "/order-manage",
});

const ExpressStatusPage = withKeepAlive(ExpressStatus, {
    cacheId: "/express-status",
});

const OrderBillPage = withKeepAlive(OrderBill, {
    cacheId: "/order-bill",
});

const AllotListPage = withKeepAlive(AllotList, {
    cacheId: "/allot-list",
});

const UpgradeServicePage = withKeepAlive(UpgradeService, {
    cacheId: "/upgrade-service",
});

const TransferManagePage = withKeepAlive(TransferManage, {
    cacheId: "/transfer-manage",
});

const DeviceBuyoutPage = withKeepAlive(DeviceBuyout, {
    cacheId: "/device-buyout",
});

const BuyoutListPage = withKeepAlive(BuyoutList, {
    cacheId: "/buyout-list",
});

const ChangeYearPage = withKeepAlive(ChangeYear, {
    cacheId: "/change-year",
});


const VideoLibraryPage = withKeepAlive(VideoLibrary, {
    cacheId: "/video-library",
});

const ImageLibraryPage = withKeepAlive(ImageLibrary, {
    cacheId: "/image-library",
});


const AdjustStatisticsPage = withKeepAlive(AdjustStatistics, {
    cacheId: "/adjust-statistics",
});


const AdjustToolPage = withKeepAlive(AdjustTool, {
    cacheId: "/adjust-tool",
});



const AfterOffPage = withKeepAlive(AfterOff, {
    cacheId: "/after-off",
});





const ProductCategoryPage = withKeepAlive(ProductCategory, {
    cacheId: "/product-category",
});



const ProductBrandPage = withKeepAlive(ProductBrand, {
    cacheId: "/product-brand",
});



const PeleaseSalePage = withKeepAlive(PeleaseSale, {
    cacheId: "/release-sale",
});




const PeleaseRentPage = withKeepAlive(PeleaseRent, {
    cacheId: "/release-rent",
});

const ProductListPage = withKeepAlive(ProductList, {
    cacheId: "/release-list",
});

const UpgradeSpuPage = withKeepAlive(UpgradeSpu, {
    cacheId: "/upgrade-spu",
});

const AssembleSinglePage = withKeepAlive(AssembleSingle, {
    cacheId: "/assemble-single",
});


const AssembleComplexPage = withKeepAlive(AssembleComplex, {
    cacheId: "/assemble-complex",
});

const MatchGroupPage = withKeepAlive(MatchGroup, {
    cacheId: "/match-group",
});

const ModifyProductPage = withKeepAlive(ModifyProduct, {
    cacheId: "/modify-product",
});

const RecommendListPage = withKeepAlive(RecommendList, {
    cacheId: "/recommend-list",
});


const UpgradeSchemePage = withKeepAlive(UpgradeScheme, {
    cacheId: "/upgrade-scheme",
});

const AnnualDiscountPage = withKeepAlive(AnnualDiscount, {
    cacheId: "/annual-discount",
});



const HelpCenterPage = withKeepAlive(HelpCenter, {
    cacheId: "/help-center",
});










const StationInformationsPage = withKeepAlive(StationInformations, {
    cacheId: "/station-informations",
});

const HomeManagePage = withKeepAlive(HomeManage, {
    cacheId: "/home-manage",
});


const SubjectManagePage = withKeepAlive(SubjectManage, {
    cacheId: "/subject-manage",
});


const CustomerCommentPage = withKeepAlive(CustomerComment, {
    cacheId: "/customer-comment",
});



const PromotionManagementPage = withKeepAlive(PromotionManagement, {
    cacheId: "/promotion-management",
});


const InvestManagePage = withKeepAlive(InvestManage, {
    cacheId: "/invest-manage",
});






const LoadingNode = (
    <div
        style={{
            width: "100%",
            height: "calc(100vh - 104px)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
        }}
    >
        <Flex align="center" gap="middle">
            <Spin size="large" />
        </Flex>
    </div>
);

const router = createBrowserRouter([
    {
        path: "/",
        element: <App></App>,
        loader: async () => {
            const data = await new Promise((resolve, reject) => {
                setTimeout(() => {
                    resolve({
                        menu: [
                            {
                                path: "/log",
                                name: "日志管理",
                                id: "1",
                                children: [
                                    {
                                        path: "/product-log",
                                        name: "商品操作日志",
                                        id: "2",
                                    },
                                    {
                                        path: "/search-log",
                                        name: "日志查询",
                                        id: "3",
                                    },
                                ],
                            },
                            {
                                path: "/customer",
                                name: "客户管理",
                                id: "4",
                                children: [
                                    {
                                        path: "/customer-search",
                                        name: "客户查询",
                                        id: "5",
                                    },
                                    {
                                        path: "/group-manage",
                                        name: "集团账号管理",
                                        id: "6",
                                    },
                                ],
                            },
                            {
                                path: "/order",
                                id: 7,
                                name: "订单管理",
                                children: [
                                    {
                                        path: "/order-manage",
                                        name: "订单管理",
                                        id: "8",
                                    },
                                    {
                                        path: "/express-status",
                                        name: "快递状态",
                                        id: "9",
                                    },
                                    {
                                        path: "/order-bill",
                                        name: "订单退款&扣款",
                                        id: "10"
                                    },
                                    {
                                        path: "/allot-list",
                                        name: "调拨管理",
                                        id: "11"
                                    },
                                    {
                                        path: "/upgrade-service",
                                        name: "在租升配服务单",
                                        id: "12"
                                    },
                                    {
                                        path: "/transfer-manage",
                                        name: "转融租管理",
                                        id: "13"
                                    },
                                    {
                                        path: "/device-buyout",
                                        name: "设备买断管理",
                                        id: "14"
                                    },
                                    {
                                        path: "/buyout-list",
                                        name: "设备买断记录",
                                        id: "15"
                                    },
                                    {
                                        path: "/change-year",
                                        name: "设备转N年付管理",
                                        id: "16"
                                    }
                                ]
                            },
                            {
                                // /material/video-library
                                path: "/material",
                                id: 17,
                                name: "素材管理",
                                children: [
                                    {
                                        path: "/video-library",
                                        name: "视频库",
                                        id: "18",
                                    },
                                    {
                                        path: "/image-library",
                                        name: "图片库",
                                        id: "19",
                                    }
                                ]
                            },
                            {
                                path: "/adjust",
                                id: 20,
                                name: "订单调整",
                                children: [
                                    {
                                        path: "/adjust-statistics",
                                        name: "订单调整工具",
                                        id: "21",
                                    },
                                    {
                                        path: "/adjust-tool",
                                        name: "订单调整统计",
                                        id: "22",
                                    }
                                ]
                            },
                            {
                                path: "/after",
                                id: 23,
                                name: "售后管理",
                                children: [
                                    {
                                        path: "/after-off",
                                        name: "账单冲销",
                                        id: "24",
                                    },
                                ]
                            },
                            {
                                path: "/product",
                                id: 25,
                                name: "商品管理",
                                children: [
                                    {
                                        path: "/product-category",
                                        name: "商品分类管理",
                                        id: "26",
                                    },
                                    {
                                        path: "/product-brand",
                                        name: "商品品牌管理",
                                        id: "27",
                                    },
                                    {
                                        path: "/release-sale",
                                        name: "发布销售商品",
                                        id: "28",
                                    },
                                    {
                                        path: "/release-rent",
                                        name: "发布租赁商品",
                                        id: "29",
                                    },
                                    {
                                        path: "/product-list",
                                        name: "商品列表管理",
                                        id: "30",
                                    },
                                    {
                                        path: "/upgrade-spu",
                                        name: "非标及升配白名单管理",
                                        id: "31",
                                    },
                                    {
                                        path: "/assemble-single",
                                        name: "商品组合(单组)管理",
                                        id: "32",
                                    },
                                    {
                                        path: "/assemble-complex",
                                        name: "商品组合(双组)管理",
                                        id: "33",
                                    },
                                    {
                                        path: "/match-group",
                                        name: "搭配品组",
                                        id: "34",
                                    },
                                    {
                                        path: "/combine-list",
                                        name: "套机搭配列表",
                                        id: "35",
                                    },
                                    {
                                        path: "/modify-product",
                                        name: "标品改配商品组",
                                        id: "36",
                                    },
                                    {
                                        path: "/recommend-list",
                                        name: "保底推荐商品管理",
                                        id: "37",
                                    },
                                    {
                                        path: "/upgrade-scheme",
                                        name: "升配方案库",
                                        id: "38",
                                    },
                                    {
                                        path: "/annual-discount",
                                        name: "续租年付折扣维护",
                                        id: "38",
                                    }
                                ]
                            },
                            {
                                path: "/content",
                                id: 39,
                                name: "内容管理",
                                children: [
                                    {
                                        path: "/help-center",
                                        name: "帮助中心",
                                        id: "40",
                                    },
                                    {
                                        path: "/station-informations",
                                        name: "站内信息",
                                        id: "41",
                                    },
                                    {
                                        path: "/home-manage",
                                        name: "首页管理",
                                        id: "42",
                                    },
                                    {
                                        path: "/subject-manage",
                                        name: "专题管理",
                                        id: "43",
                                    },
                                    {
                                        path: "/customer-comment",
                                        name: "客户说",
                                        id: "44",
                                    },
                                    {
                                        path: "/promotion-management",
                                        name: "推广管理",
                                        id: "45",
                                    },
                                    {
                                        path: "/invest-manage",
                                        name: "投资者关系",
                                        id: "46",
                                    }
                                ]
                            }
                        ],
                        user: "zhongtao",
                    });
                }, 10);
            });

            store.dispatch({
                type: "ADD_USERINFO",
                payload: data,
            });

            return data;
        },
        children: [
            {
                path: "log",
                element: <Outlet></Outlet>,
                children: [
                    {
                        path: "product-log",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <ProductLogPage></ProductLogPage>
                            </Suspense>
                        ),
                    },
                    {
                        path: "search-log",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <SearchLogPage></SearchLogPage>
                            </Suspense>
                        ),
                    },
                ],
            },
            {
                path: "customer",
                element: <Outlet></Outlet>,
                children: [
                    {
                        path: "customer-search",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <CustomerSearchPage></CustomerSearchPage>
                            </Suspense>
                        ),
                    },
                    {
                        path: "group-manage",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <GroupManagePage></GroupManagePage>
                            </Suspense>
                        ),
                    },
                ],
            },
            {
                path: "order",
                element: <Outlet></Outlet>,
                children: [
                    {
                        // 订单管理
                        path: "order-manage",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <OrderManagePage></OrderManagePage>
                            </Suspense>
                        ),
                    },
                    {
                        //  快递状态
                        path: "express-status",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <ExpressStatusPage></ExpressStatusPage>
                            </Suspense>
                        ),
                    },
                    {
                        // 订单退款&扣款
                        path: "order-bill",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <OrderBillPage></OrderBillPage>
                            </Suspense>
                        ),
                    },
                    {
                        // 调拨管理
                        path: "allot-list",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <AllotListPage></AllotListPage>
                            </Suspense>
                        ),
                    },
                    {
                        //  在租升配服务单
                        path: "upgrade-service",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <UpgradeServicePage></UpgradeServicePage>
                            </Suspense>
                        ),
                    },
                    {
                        //  转融租管理
                        path: "transfer-manage",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <TransferManagePage></TransferManagePage>
                            </Suspense>
                        ),
                    },
                    {

                        //  设备买断管理
                        path: "device-buyout",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <DeviceBuyoutPage></DeviceBuyoutPage>
                            </Suspense>
                        ),
                    },
                    {

                        //  设备买断记录
                        path: "buyout-list",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <BuyoutListPage></BuyoutListPage>
                            </Suspense>
                        ),
                    },
                    {
                        //  设备转N年付管理
                        path: "change-year",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <ChangeYearPage></ChangeYearPage>
                            </Suspense>
                        ),
                    }
                ],
            },
            {
                path: "material",
                element: <Outlet></Outlet>,
                children: [
                    {
                        path: "video-library",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <VideoLibraryPage></VideoLibraryPage>
                            </Suspense>
                        ),
                    },
                    {
                        path: "image-library",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <ImageLibraryPage></ImageLibraryPage>
                            </Suspense>
                        ),
                    },
                ]
            },
            {
                path: "adjust",
                element: <Outlet></Outlet>,
                children: [
                    {
                        path: "adjust-statistics",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <AdjustStatisticsPage></AdjustStatisticsPage>
                            </Suspense>
                        ),
                    },
                    {
                        path: "adjust-tool",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <AdjustToolPage></AdjustToolPage>
                            </Suspense>
                        ),
                    },
                ]
            },
            {
                path: "after",
                element: <Outlet></Outlet>,
                children: [
                    {
                        path: "after-off",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <AfterOffPage></AfterOffPage>
                            </Suspense>
                        ),
                    },
                ]
            },
            {
                path: "product",
                element: <Outlet></Outlet>,
                children: [
                    {
                        path: "product-category",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <ProductCategoryPage></ProductCategoryPage>
                            </Suspense>
                        ),
                    },
                    {
                        path: "product-brand",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <ProductBrandPage></ProductBrandPage>
                            </Suspense>
                        ),
                    },
                    {
                        path: "release-sale",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <PeleaseSalePage></PeleaseSalePage>
                            </Suspense>
                        ),
                    },
                    {
                        path: "release-rent",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <PeleaseRentPage></PeleaseRentPage>
                            </Suspense>
                        ),
                    },
                    {
                        path: "product-list",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <ProductListPage></ProductListPage>
                            </Suspense>
                        ),
                    },
                    {
                        path: "upgrade-spu",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <UpgradeSpuPage></UpgradeSpuPage>
                            </Suspense>
                        ),
                    },
                    {
                        path: "assemble-single",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <AssembleSinglePage></AssembleSinglePage>
                            </Suspense>
                        ),
                    },
                    {
                        path: "assemble-complex",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <AssembleComplexPage></AssembleComplexPage>
                            </Suspense>
                        ),
                    },
                    {
                        path: "match-group",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <MatchGroupPage></MatchGroupPage>
                            </Suspense>
                        ),
                    },
                    {
                        path: "combine-list",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <MatchGroupPage></MatchGroupPage>
                            </Suspense>
                        ),
                    },
                    {
                        path: "modify-product",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <MatchGroupPage></MatchGroupPage>
                            </Suspense>
                        ),
                    },
                    {
                        path: "recommend-list",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <RecommendListPage></RecommendListPage>
                            </Suspense>
                        ),
                    },
                    {
                        path: "upgrade-scheme",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <UpgradeSchemePage></UpgradeSchemePage>
                            </Suspense>
                        ),
                    },
                    {
                        path: "annual-discount",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <AnnualDiscountPage></AnnualDiscountPage>
                            </Suspense>
                        ),
                    }
                ]
            },
            {
                path: "content",
                element: <Outlet></Outlet>,
                children: [
                    {
                        path: "help-center",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <HelpCenterPage></HelpCenterPage>
                            </Suspense>
                        ),
                    },
                    {
                        path: "station-informations",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <StationInformationsPage></StationInformationsPage>
                            </Suspense>
                        ),
                    },
                    {
                        path: "home-manage",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <HomeManagePage></HomeManagePage>
                            </Suspense>
                        ),
                    },
                    {
                        path: "subject-manage",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <SubjectManagePage></SubjectManagePage>
                            </Suspense>
                        ),
                    },
                    {
                        path: "customer-comment",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <CustomerCommentPage></CustomerCommentPage>
                            </Suspense>
                        ),
                    },
                    {
                        path: "promotion-management",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <PromotionManagementPage></PromotionManagementPage>
                            </Suspense>
                        ),
                    },
                    {
                        path: "invest-manage",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <InvestManagePage></InvestManagePage>
                            </Suspense>
                        ),
                    }
                ]
            }
        ],
    },
]);

export default router;
