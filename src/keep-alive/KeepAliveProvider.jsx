import React, { useReducer, useCallback } from "react";
import { CacheContext } from "./CacheContext";
import { CREATE, CREATED, ACTIVE, DESTROY } from "./cache-types";

/**
 *
 * @param {*} state 缓存状态
 * @param {*} action 改变状态的方法
 */
function cacheReducer(cacheStates, action) {
    // debugger

    // cacheId, reactElement
    const payload = action.payload;

    const cacheId = payload.cacheId;
    switch (action.type) {
        case CREATE:
            return {
                ...cacheStates,
                [cacheId]: {
                    cacheId: cacheId, // 缓存的ID
                    reactElement: payload.reactElement, // 要渲染的虚拟DOM
                    status: CREATE, // 新的缓存的状态，创建之中
                    doms: undefined, // 此虚拟dom对应的真实的dom哈
                    scroll: {}, // 滚动信息的baocun对象，
                },
            };
        case CREATED: // 表示dom已经是创建成功了
            return {
                ...cacheStates,
                [cacheId]: {
                    // 一个缓存tiaomu
                    ...cacheStates[cacheId],
                    status: CREATED, // 新的缓存的状态，创建之中
                    doms: payload.doms, // 此虚拟dom对应的真实的dom哈
                },
            };
        case ACTIVE:
            break;
        case DESTROY:
            return {
                ...cacheStates,
                [cacheId]: {
                    // 一个缓存tiaomu
                    ...cacheStates[cacheId],
                    status: DESTROY, // 新的缓存的状态，创建之中
                },
            };
            break;
        default:
            return state;
    }
}

export function KeepAliveProvider(props) {
    // cacheStates 存放所有的缓存信息

    // dispatch paifa动作的方法，来修改缓存信息

    //
    const [cacheStates, dispatch] = useReducer(cacheReducer, {});

    /**
     * cacheId
     *
     * reactElement 虚拟dom
     */
    const mount = useCallback(
        ({ cacheId, reactElement }) => {
            if (cacheStates[cacheId]) {
                // 创建缓存

                const cacheState = cacheStates[cacheId];

                if (cacheState.status === DESTROY) {
                    const doms = cacheState.doms; // 获取到老的真实的dom哈
                    doms.forEach((dom) => dom.parentNode.removeChild(dom));
                    dispatch({
                        type: CREATE,
                        payload: {
                            cacheId,
                            reactElement,
                        },
                    });
                }
            } else {
                dispatch({
                    type: CREATE,
                    payload: {
                        cacheId,
                        reactElement,
                    },
                });
            }
        },
        [cacheStates],
    );

    const handleScroll = useCallback(
        (cacheId, event) => {
            if (cacheStates[cacheId]) {
                const target = event.target;
                const scroll = cacheStates[cacheId].scroll;

                scroll[target] = target.scrollTop;
            }
        },
        [cacheStates],
    );

    return (
        <CacheContext.Provider
            value={{
                cacheStates,
                dispatch,
                mount,
                handleScroll,
            }}
        >
            {props.children}
            {Object.values(cacheStates)
                .filter((cacheState) => cacheState.status !== DESTROY)
                .map(({ cacheId, reactElement }) => {
                    // 真实的dom创建或者渲染后，会执行回调函数
                    return (
                        <div
                            id={`cache-${cacheId}`}
                            key={cacheId}
                            ref={(divDOM) => {
                                // divDOM的孩子们就是这个reactElement渲染出来的真实的dom哈
                                const cacheState = cacheStates[cacheId];

                                // 这个过程是异步的
                                if (
                                    divDOM &&
                                    (!cacheState.doms ||
                                        cacheState.status === DESTROY)
                                ) {
                                    const doms = Array.from(divDOM.childNodes);
                                    // debugger
                                    dispatch({
                                        type: CREATED,
                                        payload: {
                                            cacheId,
                                            doms,
                                        },
                                    });
                                }
                            }}
                        >
                            {reactElement}
                        </div>
                    );
                })}
        </CacheContext.Provider>
    );
}
