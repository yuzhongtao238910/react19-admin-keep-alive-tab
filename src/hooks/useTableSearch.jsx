import React, { useState, useEffect, useRef } from 'react';




export const useTableSearch = () => {
    const SearchBarRef = useRef(null)
    const CommonTableRef = useRef(null)



    function handleSearch() {
        // setSearchParams(values)
        CommonTableRef.current && CommonTableRef.current.loadData()
    }

    function handleReset(resetFieldsFlag = true) {

        if (resetFieldsFlag) {
            SearchBarRef.current && SearchBarRef.current.form().resetFields()
        }
        
        CommonTableRef.current && CommonTableRef.current.resetData()

        CommonTableRef.current && CommonTableRef.current.loadData()
        // SearchBarRef.current && SearchBarRef.current.handleReset()
    }


    return {
        SearchBarRef,
        CommonTableRef,
        handleSearch,
        handleReset
    }
}
