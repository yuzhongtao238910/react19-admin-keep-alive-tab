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

const ProductLogPage = withKeepAlive(ProductLog, { cacheId: "/product-log" });
const SearchLogPage = withKeepAlive(SearchLog, { cacheId: "/search-log" });

// CustomerSearchPage GroupManagePage
const CustomerSearchPage = withKeepAlive(CustomerSearch, {
    cacheId: "/customer-search",
});
const GroupManagePage = withKeepAlive(GroupManage, {
    cacheId: "/group-manage",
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
                                        path: "",
                                        name: "订单退款&扣款",
                                        id: "10"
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
                                <CustomerSearchPage></CustomerSearchPage>
                            </Suspense>
                        ),
                    },
                    {
                        //  快递状态
                        path: "express-status",
                        element: (
                            <Suspense fallback={<LoadingNode></LoadingNode>}>
                                <GroupManagePage></GroupManagePage>
                            </Suspense>
                        ),
                    },
                    {
                        // 订单退款&扣款
                    },
                    {
                        // 调拨管理
                    },
                    {
                        //  在租升配服务单
                    },
                    {
                        //  转融租管理
                    },
                    {
                        //  设备买断管理
                    },
                    {
                        //  设备买断记录
                    },
                    {
                        //  设备转N年付管理
                    }
                ],
            }
        ],
    },
]);

export default router;
