
export const logColumns = [
    {
        title: '用户名',
        dataIndex: 'id',
        key: 'id'
    },
    {
        title: '绑定手机号',
        dataIndex: 'skuCode',
        key: 'skuCode'
    },
    {
        title: '公司名称',
        dataIndex: 'skuName',
        key: 'skuName'
    },
    {
        title: '认证姓名',
        dataIndex: 'orderNum',
        key: 'orderNum'
    },
    {
        title: '账户余额',
        dataIndex: 'num',
        key: 'num',
    },
    {
        title: '注册时间',
        dataIndex: 'sn',
        key: 'sn'
    },
    {
        title: '用户等级',
        dataIndex: 'snScanNumber',
        key: 'snScanNumber'
    },
    {
        title: '付款方式',
        dataIndex: 'cdate',
        key: 'cdate'
    },
    {
        title: '在租设备',
        dataIndex: 'mdate',
        key: 'mdate'
    },
    {
        title: '逾期状态',
        dataIndex: 'mdate',
        key: 'mdate'
    },
    {
        title: '注册来源',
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
        label: "绑定手机号",
        type: "input",
        name: 'userName',
    },
    {
        label: "认证姓名",
        type: "input",
        name: 'purchaseOrderSn'
    },
    {
        label: "公司名称",
        type: "input",
        name: 'inWarehouseId',
        // children: null
    },
]
