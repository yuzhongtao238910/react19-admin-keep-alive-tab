import React from "react";
import { logColumns, searchColumn } from "./const"
import BaseSearch from "@/components/base-serach"
import BaseTable from "@/components/base-table"
import { useTableSearch } from "@/hooks/useTableSearch"


const initialValues = {
    purchaseStorageSn: '',
    purchaseOrderSn: '',
    inWarehouseId: undefined,
    skuCode: '',
    creatorName: '',
    sn: '',
    createTime: undefined,
    warehouseArea: undefined
}


function CustomerSearch() {
    const { SearchBarRef,
            CommonTableRef,
            handleSearch,
            handleReset } = useTableSearch()
    
        
        // 搜索列表数据
        function loadData (values) {
            return new Promise((resolve) => {
                resolve()
            })
                .then(res => {
                    return {
                        records: [],
                        total: 0
                    }
                })
        }
    
        return (
            <div>
                <BaseSearch 
                    ref={SearchBarRef}
                    initialValues={initialValues} 
                    handleSearch={handleSearch} 
                    handleReset={handleReset} 
                    searchColumn={searchColumn} 
                />
                <BaseTable 
                    ref={CommonTableRef}
                    loadData={loadData}
                    columns={logColumns}
                    scroll={{ x: 'max-content' }}
                    autoSearch={true}
                />
            </div>
        )
}

export default CustomerSearch;
