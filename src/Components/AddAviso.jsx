import React from 'react';
import { Form, Input, Button } from 'antd';

const { TextArea } = Input;

const AddAviso = ({ agregarAviso }) => {
    const [form] = Form.useForm();

    const onFinish = values => {
        agregarAviso(values);
        form.resetFields();
    };

    return (
        <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
        >
            <Form.Item
                label="Título del Puesto"
                name="titulo"
                rules={[{ required: true, message: 'Por favor ingresa el título del puesto' }]}
            >
                <Input />
            </Form.Item>
            <Form.Item
                label="Descripción"
                name="descripcion"
                rules={[{ required: true, message: 'Por favor ingresa la descripción' }]}
            >
                <TextArea rows={3} />
            </Form.Item>
            <Form.Item
                label="Empresa"
                name="empresa"
                rules={[{ required: true, message: 'Por favor ingresa la empresa' }]}
            >
                <Input />
            </Form.Item>
            <Form.Item
                label="Ubicación"
                name="ubicacion"
                rules={[{ required: true, message: 'Por favor ingresa la ubicación' }]}
            >
                <Input />
            </Form.Item>
            <Form.Item
                label="Salario"
                name="salario"
                rules={[{ required: true, message: 'Por favor ingresa el salario' }]}
            >
                <Input />
            </Form.Item>
            <Form.Item>
                <Button type="primary" htmlType="submit">
                    Añadir Aviso
                </Button>
            </Form.Item>
        </Form>
    );
};

export default AddAviso;