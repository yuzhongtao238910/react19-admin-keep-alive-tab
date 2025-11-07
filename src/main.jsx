import "@ant-design/v5-patch-for-react-19";
import { createRoot } from "react-dom/client";
import React, { Suspense } from "react";
import router from "./router";
import { RouterProvider } from "react-router-dom";
import { KeepAliveProvider } from "./keep-alive";
import { ConfigProvider } from "antd";
import zhCN from "antd/locale/zh_CN";
import "dayjs/locale/zh-cn";
import "./index.less";
import { Flex, Spin } from "antd";
import { Provider } from "react-redux";
import { store } from "./store";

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

createRoot(document.getElementById("root")).render(
    <Provider store={store}>
        <ConfigProvider
            componentSize="small"
            theme={{
                token: {
                    fontSize: 12,
                },
            }}
            locale={zhCN}
        >
            <KeepAliveProvider>
                <RouterProvider
                    router={router}
                    future={{ v7_startTransition: true}} 
                />
            </KeepAliveProvider>
        </ConfigProvider>
    </Provider>,
);
