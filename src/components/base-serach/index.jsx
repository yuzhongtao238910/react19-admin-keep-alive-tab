import React, { useImperativeHandle } from "react"
import { Radio, Card, Form, Input, Row, Col, DatePicker, Space, Button, Select } from "antd"
import "./index.less"
import { cloneDeep } from "lodash-es"
import dayjs from "dayjs"


const { RangePicker } = DatePicker;
function BaseSearch ({ ref, searchColumn, handleSearch, handleReset, initialValues }) {
    const [form] = Form.useForm();

    const len = searchColumn.length
    const remainder = len % 3
    const divisor = 3 * Math.ceil(len / 3) - len
    const space = Array.from({ length: divisor }).map((item, index) => {
        if (index === divisor - 1) {
            return true
        }
        return false
    })


    const onFinish = () => {
        handleSearch()
    }

    const onReset = () => {
        form.resetFields()
        handleReset()
    }



    useImperativeHandle(ref, () => {
        return {
            form: () => {
                return form
            }
        }
    })

    return (
        <>
            <Card className="base-search">
                <Form style={{ width: "100%" }} labelCol={{ span: 6 }} wrapperCol={{ span: 18 }} labelAlign="left" onFinish={onFinish} onReset={onReset}
                    initialValues={cloneDeep(initialValues)}
                    form={form}
                >
                    <Row gutter={24}>
                        {
                            searchColumn.map(item => {
                                if (item.type === "input") {
                                    return (
                                       <Col span={8} key={item.name}>
                                           <Form.Item label={item.label} name={item.name}>
                                               {/* <Input placeholder={`请输入${item.label}`} value={searchParams[item.name]} onChange={(e) => setSearchParams({...searchParams, [item.name]: e.target.value})} /> */}
                                               <Input allowClear placeholder={`请输入${item.label}`} />
                                           </Form.Item>
                                       </Col>                           
                                    )
                                }
                                if (item.type === "select") {
                                    if (item.attrs) {

                                    } else {
                                        item.attrs = {}
                                    }
                                    return (
                                        <Col span={8} key={item.name}>
                                            <Form.Item label={item.label} name={item.name}>
                                            {/* <Select allowClear showSearch placeholder={`请选择${item.label}`} options={item.options || []} value={searchParams[item.name]} onChange={(value) => setSearchParams({...searchParams, [item.name]: value})} /> */}
                                                <Select { ...{allowClear: true, showSearch: true, ...item.attrs} } placeholder={`请选择${item.label}`} options={item.options || []} />
                                            </Form.Item>
                                        </Col>
                                    )
                                }
                                if (item.type === "rangePicker") { 
                                    return (
                                        <Col span={8} key={item.name}>
                                            <Form.Item label={item.label} name={item.name}>
                                                {/* <RangePicker style={{ width: "100%" }} {...item.attrs} format="YYYY-MM-DD" value={searchParams[item.name]} onChange={(value) => {
                                                    setSearchParams({...searchParams, [item.name]: value})
                                                }} /> */}
                                                <RangePicker style={{ width: "100%" }} {...item.attrs} format="YYYY-MM-DD" />
                                            </Form.Item>
                                        </Col>
                                    )
                                }
                                if (item.type === "datePicker") { 
                                    return (
                                        <Col span={8} key={item.name}>
                                            <Form.Item label={item.label} name={item.name}>
                                                {/* <RangePicker style={{ width: "100%" }} {...item.attrs} format="YYYY-MM-DD" value={searchParams[item.name]} onChange={(value) => {
                                                    setSearchParams({...searchParams, [item.name]: value})
                                                }} /> */}
                                                <DatePicker allowClear style={{ width: "100%" }} {...item.attrs} format="YYYY-MM-DD" />
                                            </Form.Item>
                                        </Col>
                                    )
                                }
                                if (item.type === "custom") {
                                    return (
                                        <Col span={8} key={item.name}>
                                            <Form.Item label={item.label} className="custom-form-item" >
                                                {
                                                    item.children
                                                }
                                            </Form.Item>
                                        </Col>
                                    )
                                }
                                if (item.type === 'radio') {
                                    return (
                                        <Col span={8} key={item.name}>
                                            <Form.Item label={item.label} name={item.name}>
                                                {/* <Radio.Group
                                                    style={{width: '100%', display: 'flex', justifyContent: 'space-around'}}
                                                    options={item.options}
                                                    value={searchParams[item.name]}
                                                    onChange={(evt) => {
                                                        setSearchParams({...searchParams, [item.name]: evt.target.value})
                                                    }}
                                                >
                                                </Radio.Group> */}
                                                <Radio.Group
                                                    style={{width: '100%', display: 'flex', justifyContent: 'space-around'}}
                                                    options={item.options}
                                                >
                                                </Radio.Group>
                                            </Form.Item>
                                        </Col>
                                    )
                                }
                            })
                        }
                        {
                            space.map((item, index) => {
                                return (
                                    <Col span={8} style={{ display: "flex", justifyContent: "flex-end" }} key={index}>
                                        {
                                            item && (
                                                <Space>
                                                    
                                                    <Button htmlType="button" onClick={onReset}>
                                                        重置
                                                    </Button>
                                                    <Button type="primary" htmlType="submit">
                                                        查询
                                                    </Button>
                                                </Space>    
                                            )
                                        }
                                    </Col>
                                )
                            })
                        }
                    </Row>  
                    {
                            remainder == 0 && (
                                <Row gutter={24}>
                                    <Col span={24} style={{ display: "flex", justifyContent: "flex-end" }}>
                                        <Space>
                                            
                                            <Button htmlType="button" onClick={onReset}>
                                                重置
                                            </Button>
                                            <Button type="primary" htmlType="submit">
                                                查询
                                            </Button>
                                        </Space>    
                                    </Col>
                                </Row>
                            )
                        }
                </Form>
            </Card>
        </>
    )
}

export default BaseSearch
