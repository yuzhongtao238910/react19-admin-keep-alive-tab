import React, { useEffect, useState, useEffectEvent, useMemo } from "react";
import {
    Layout,
    Menu,
    theme,
    Avatar,
    Dropdown,
    Breadcrumb,
    Card,
    Tag,
    Tabs,
    message,
    Spin,
} from "antd";
import {
    Outlet,
    useLocation,
    useNavigate,
    useLoaderData,
} from "react-router-dom";
import { useContext } from "react";
import { CacheContext } from "./keep-alive";
import "./App.css";
import { AppstoreOutlined, SettingOutlined } from "@ant-design/icons";
import { useSelector } from "react-redux";
import { flattenMenu, getCurrentBreadItems } from "./utils";

const { Header, Content, Footer, Sider } = Layout;

function App() {
    const userInfo = useSelector((store) => store.user);

    const menu = useMemo(() => {
        return userInfo.userInfo.menu;
    }, [userInfo]);

    const flatMenu = useMemo(() => {
        return flattenMenu(menu);
    }, [menu]);

    const [stateOpenKeys, setStateOpenKeys] = useState([]);

    const [stateSelectedKeys, setStateSelectedKeys] = useState([]);

    const [itemsMenus, setItemsMenu] = useState([]);

    const location = useLocation();

    const [items, setItems] = useState([]);

    const [collapsed, setCollapsed] = useState(false);
    const {
        token: { colorBgContainer, borderRadiusLG },
    } = theme.useToken();

    const cacheContext = useContext(CacheContext);
    const navigate = useNavigate();
    const [activeKey, setActiveKey] = useState(null);

    function remove(targetKey) {
        // debugger
        if (items.length <= 1) {
            return message.info("最后一个Tab不允许删除");
        }
        const targetIndex = items.findIndex((item) => item.key === targetKey);
        const newItems = items.filter((item) => item.key !== targetKey);
        if (newItems.length && targetKey === activeKey) {
            const newActiveKey =
                newItems[
                    targetIndex === newItems.length
                        ? targetIndex - 1
                        : targetIndex
                ].key;
            setActiveKey(newActiveKey);
            setStateSelectedKeys([newActiveKey]);
        }
        cacheContext.dispatch({
            type: "DESTROY",
            payload: {
                cacheId: targetKey,
            },
        });

        setItems(newItems);
    }

    useEffect(() => {
        const newMenus = menu.map((item) => {
            const newItem = {
                key: item.path,
                label: item.name,
                icon: <AppstoreOutlined />,
                children: item.children.map((newChildItem) => {
                    return {
                        key: newChildItem.path,
                        label: newChildItem.name,
                        icon: <SettingOutlined />,
                    };
                }),
            };

            return newItem;
        });

        setItemsMenu(newMenus);

        const first = newMenus[0];
        const firstBig = first.key;
        const small = first.children[0];
        const firstSmall = small.key;
    }, [menu]);

    useEffect(() => {
        const newMenus = itemsMenus;
        if (newMenus && newMenus.length) {
            const first = newMenus[0];
            const firstBig = first.key;
            const small = first.children[0];
            const firstSmall = small.key;
            setStateOpenKeys([firstBig]);
            setStateSelectedKeys([firstSmall]);

            setItems([
                {
                    label: small.label,
                    key: firstSmall,
                },
            ]);
            setActiveKey(firstSmall);
        }
    }, [itemsMenus]);

    useEffect(() => {
        const breadItems = getCurrentBreadItems(flatMenu, activeKey);

        navigate(breadItems.map((item) => item.href).join(""));
    }, [activeKey]);

    const onEdit = (targetKey, action) => {
        if (action === "add") {
        } else {
            remove(targetKey);
        }
    };
    const onChange = (evt) => {
        setActiveKey(evt);
    };

    const onSelect = ({ item, key, keyPath }) => {
        setStateSelectedKeys([key]);
        const last = keyPath.at(-1)
        setStateOpenKeys([last]);
        if (items.find((it) => it.key.includes(key))) {
        } else {
            const currentItem = flatMenu.find((item) => item.path === key);
            setItems([
                ...(items || []),
                {
                    label: currentItem.name,
                    key: key,
                },
            ]);
        }
        setActiveKey(key);
    };

    const onOpenChange = (keys) => {
        console.log(keys, 166)
        setStateOpenKeys(keys);
    };

    return (
        <Layout style={{ height: "100vh" }}>
            <Sider
                trigger={null}
                collapsible
                collapsed={collapsed}
                theme="light"
                style={{
                    height: "100vh",
                    overflow: "auto",
                    scrollBehavior: "smooth"
                }}
            >
                <div className="demo-logo-vertical">
                    <div className="logo"></div>
                    <span>易点云CMS系统</span>
                </div>
                <div className="menu-sider">
                    <Menu
                        theme="light"
                        mode="inline"
                        inlineIndent={12}
                        items={itemsMenus}
                        openKeys={stateOpenKeys}
                        selectedKeys={stateSelectedKeys}
                        onOpenChange={onOpenChange}
                        onSelect={onSelect}
                    />
                </div>

            </Sider>
            <Layout>
                <Header
                    style={{
                        padding: "0 16px",
                        background: colorBgContainer,
                        height: 40,
                    }}
                    className="header-line"
                >
                    <div
                        style={{
                            display: "flex",
                            height: "100%",
                            paddingTop: "6px",
                            alignItems: "center",
                            justifyContent: "space-between",
                        }}
                    >
                        <div style={{ width: "80%" }}>
                            {
                                items.length ? (
                                    <Tabs
                                        type="editable-card"
                                        onChange={onChange}
                                        hideAdd={true}
                                        activeKey={activeKey}
                                        onEdit={onEdit}
                                        items={items}
                                        tabBarGutter={4}
                                        tabBarStyle={{ margin: 0 }}
                                    />
                                ) : (
                                    <></>
                                )
                            }
                        </div>

                        <div style={{ textAlign: "center" }}>zhongtao</div>
                    </div>
                </Header>
                <Content
                    style={{
                        margin: "16px 16px 0",
                        overflow: "auto",
                    }}
                >
                    <div
                        style={{
                            minHeight: 360,
                            padding: "12px",
                            background: "#fff",
                            borderRadius: borderRadiusLG,
                            minHeight: "100%",
                            overflow: "auto",
                        }}
                    >
                        <Outlet />
                    </div>
                </Content>
                <Footer
                    style={{
                        textAlign: "center",
                    }}
                >
                    易点云CMS系统 ©{new Date().getFullYear()} Created by
                    Edianyun
                </Footer>
            </Layout>
        </Layout>
    );
}

export default App;
