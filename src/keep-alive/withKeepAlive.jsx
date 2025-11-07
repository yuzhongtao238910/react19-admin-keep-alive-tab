import { useRef, useContext, useCallback, useEffect } from "react";
import { CacheContext } from "./CacheContext";
import React from "react";
import { CREATE, CREATED, ACTIVE, DESTROY } from "./cache-types";

export function withKeepAlive(
    OldComponent,
    { cacheId = window.location.pathname, scroll = false },
) {
    return function (props) {
        const divRef = useRef(null);

        useEffect(() => {
            if (scroll) {
                // 需要保留滚动的weizhi
                //
                // 监听捕获的阶段哈
                // divRef.current.addEventListener("scroll", handleScroll.bind(null, cacheId), true)
            }
        }, []);

        /**
         * 本组件的核心思路是：
         * women要通过缓存容器来创建OldComponent对应的真实的dom，并且进行缓存
         *
         * 即使这个OldComponent被销毁了，缓存还可以是保留的
         *
         * 以后这个OldComponent再次被渲染的时候，
         *
         */

        const { cacheStates, dispatch, mount, handleScroll } =
            useContext(CacheContext);

        useEffect(() => {
            const cacheState = cacheStates[cacheId];

            // 孩子已经是ok了，就可以了，
            if (
                cacheState &&
                cacheState.doms &&
                cacheState.status !== DESTROY
            ) {
                const doms = cacheState.doms;

                doms.forEach((element) => {
                    divRef.current.appendChild(element);

                    // if (scroll) element.addEventListener("scroll", handleScroll.bind(null, cacheId), true)
                });

                if (scroll) {
                    // 有这个回复滚动位置的需求哈

                    doms.forEach((dom) => {
                        if (cacheState.scroll[dom]) {
                            dom.scrollTop = cacheState.scroll[dom];
                        }
                    });
                }
            } else {
                // 孩子还没有，就需要手动的paisheng
                mount({
                    cacheId,
                    reactElement: (
                        <OldComponent
                            {...props}
                            dispatch={dispatch}
                        ></OldComponent>
                    ),
                });
            }

            const onScroll = handleScroll.bind(null, cacheId);

            // if (scroll) divRef.current.addEventListener("scroll", onScroll, true)

            // return () => {
            //     divRef.current.removeEventListener("scroll", onScroll, true)
            // }
        }, [mount, props, cacheStates]);

        return (
            <div ref={divRef} id={`widthKeepAlive-${cacheId}`}>
                {/* 此处需要一个oldComponent渲染出来的真实dom */}
            </div>
        );
    };
}
