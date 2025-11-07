
export const logColumns = [
    {
        title: 'id',
        dataIndex: 'id',
        key: 'id'
    },
    {
        title: 'userName',
        dataIndex: 'skuCode',
        key: 'skuCode'
    },
    {
        title: 'userId',
        dataIndex: 'skuName',
        key: 'skuName'
    },
    {
        title: 'methodName',
        dataIndex: 'orderNum',
        key: 'orderNum'
    },
    {
        title: 'className',
        dataIndex: 'num',
        key: 'num',
    },
    {
        title: 'parameter',
        dataIndex: 'sn',
        key: 'sn'
    },
    {
        title: 'returnResult',
        dataIndex: 'snScanNumber',
        key: 'snScanNumber'
    },
    {
        title: 'cdate',
        dataIndex: 'cdate',
        key: 'cdate'
    },
    {
        title: 'mdate',
        dataIndex: 'mdate',
        key: 'mdate'
    },
    {
        title: '操作',
        dataIndex: 'action',
        key: 'action'
    }
]


export const searchColumn = [
    {
        label: "userName",
        type: "input",
        name: 'userName',
    },
    {
        label: "methodName",
        type: "input",
        name: 'purchaseOrderSn'
    },
    {
        label: "className",
        type: "input",
        name: 'inWarehouseId',
        // children: null
    },
    {
        label: "parameter",
        type: "input",
        name: 'skuCode'
    },
    {
        label: "index",
        type: "input",
        name: 'creatorName'
    },
    {
        label: 'returnResult',
        type: 'input',
        name: 'sn'
    },
    {
        label: "时间范围",
        type: "rangePicker",
        name: 'createTime',
    },
    {
        label: "快捷查询",
        type: "select",
        name: 'quickSearch',
    }
]
