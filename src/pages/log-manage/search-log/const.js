{/* <tr>
	<th class="center" nzWidth="80px">商品ID</th>
	<th class="center" nzWidth="80px">操作人员</th>
	<th class="center" nzWidth="160px">操作动作</th>
    <th class="center">操作动作详情</th>
    <th class="center" nzWidth="300px">备注</th>
	<th class="center" nzWidth="160px">时间</th>
</tr> */}


export const searchColumn = [
    {
        label: "商品ID",
        type: "input",
        name: 'userName',
    },
    {
        label: "操作人员",
        type: "input",
        name: 'purchaseOrderSn'
    },
    {
        label: "操作动作",
        type: "input",
        name: 'inWarehouseId',
        // children: null
    },
    {
        label: "时间范围",
        type: "rangePicker",
        name: 'skuCode'
    },
]


export const logColumns = [
    {
        title: '商品ID',
        dataIndex: 'id',
        key: 'id'
    },
    {
        title: '操作人员',
        dataIndex: 'skuCode',
        key: 'skuCode'
    },
    {
        title: '操作动作',
        dataIndex: 'skuName',
        key: 'skuName'
    },
    {
        title: '操作动作详情',
        dataIndex: 'orderNum',
        key: 'orderNum'
    },
    {
        title: '备注',
        dataIndex: 'num',
        key: 'num',
    },
    {
        title: '时间',
        dataIndex: 'sn',
        key: 'sn'
    }
]
