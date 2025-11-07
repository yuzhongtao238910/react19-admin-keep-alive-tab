import { Table, Card, Row, Col } from "antd";
import React, { useState, useImperativeHandle, useEffect } from "react";

/**
 * 
 * @param scroll = {x:800} 默认是800
 * @param rowSelectionFlag = false 是否开启行选择
 * @param ref 用于获取表格选中的行以及分页信息
 * @param columns 表格的列
 * @param dataSource 表格的数据
 * @param extra 表格的额外内容位于右上角
 * @param total 表格的总条数
 * @param paginationData 分页信息
 * @returns 
 */
export default function BaseTable({ scroll = { x: 800 }, 
    rowSelectionFlag = false, 
    ref, 
    columns,
    extra,
    paginationData = {
        current: 1,
        pageSize: 10,
        showSizeChanger: true,
        total: 0,
        showTotal: (total) => `共${total}条`
    }, 
    hasPagination = true,
    loadData= () => {},
    dataSource = null,
    autoSearch = false,
    rowKey = 'id',
    size = 'small',
    summary = null,
    selectType = "checkbox"
}) {



    const [pagination, setPagination] = useState(paginationData)

    const [tableLoading, setTableLoading] = useState(false)


    const [tableData, setTableData] = useState(dataSource || [])


    const [selections, setSelections] = useState([]);
    const [selectedRowKeys, setSelectedRowKeys] = useState([])


    const rowSelection = {
        type: selectType,
        onChange: (selectedRowKeys, selectedRows) => {
            setSelections(selectedRows)
            setSelectedRowKeys(selectedRowKeys)
        },
        selections: false,
        setSelections: setSelections,
        selectedRowKeys: selectedRowKeys,
        setSelectedRowKeys: setSelectedRowKeys
    }


    const onChange = (newPagination) => {
        setPagination(pagination => ({
            ...pagination,
            ...newPagination
        }))
        getTableloadData(newPagination)
    }

    useImperativeHandle(ref, () => {
        return {
            getPagination: () => {
                return pagination
            },
            getSelections: () => {
                return selections
            },
            loadData: () => {
                getTableloadData()
            },
            resetSelections: resetSelections,
            resetData: () => {
                resetSelections()
                setPagination({
                    current: 1,
                    pageSize: 10,
                    showSizeChanger: true,
                    total: 0,
                    showTotal: (total) => `共${total}条`
                })
                setTableData([])
            }
        };
    });

    function resetSelections() {
        if (rowSelection.setSelections) {
            rowSelection.setSelections([])
        }
        if (rowSelection.setSelectedRowKeys) {
            rowSelection.setSelectedRowKeys([])
        }
    }


    function getTableloadData (newPagination) {
        setTableLoading(true)
        if (!newPagination) {
            newPagination = {
                current: 1,
                pageSize: 10
            }
            setPagination({
                ...pagination,
                ...newPagination
            })
        }
        loadData(newPagination || pagination)
            .then(res => {
                setTableData(res.records)
                setPagination(pagination => ({
                    ...pagination,
                    total: res.total
                }))
            })
            .finally(() => {
                setTableLoading(false)
            })
        
    }

    useEffect(() => {
        if (autoSearch) {
            getTableloadData()
        }
    }, [])


    useEffect(() => {
        // console.log(tableData, columns, 112, rowKey)
        // setTableData(dataSource)
        return () => {
            // console.log(11222)
        }
    }, [dataSource])

    

    return (
        <div style={{ marginTop: 16 }}>
            <Card>
                {
                    extra && (
                        <Row style={{ marginBottom: 16 }}>
                            <Col span={24} style={{ display: "flex", justifyContent: "flex-end" }}>
                                {extra}
                            </Col>
                        </Row>
                    )
                }
                <Table columns={columns} dataSource={dataSource || tableData}
                    size={size}    
                    rowKey={rowKey}
                    onChange={onChange}
                    pagination={ hasPagination ? pagination : false }
                    scroll={scroll}
                    rowSelection={ rowSelectionFlag ? rowSelection : null }
                    loading={tableLoading}
                    autoSearch={autoSearch}
                    summary={summary}
                />
            </Card>
        </div>
    )
}
