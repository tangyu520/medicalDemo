<template>
  <div class="admin-doctors">
    <a-card>
      <template slot="title">
        <a-icon type="user" />
        <span>医生管理</span>
      </template>

      <div style="margin-bottom: 16px;">
        <a-button type="primary" @click="addDoctor">
          <a-icon type="plus" />
          添加医生
        </a-button>
      </div>

      <a-table
        :columns="columns"
        :data-source="doctors"
        :pagination="{ pageSize: 10 }"
        row-key="id"
      >
        <template slot="department" slot-scope="text">
          <a-tag color="blue">{{ text }}</a-tag>
        </template>
        <template slot="title" slot-scope="text">
          <a-tag color="green">{{ text }}</a-tag>
        </template>
        <template slot="status" slot-scope="text">
          <a-badge :status="text === '在职' ? 'success' : 'default'" :text="text" />
        </template>
        <template slot="action" slot-scope="text, record">
          <a-button type="link" @click="editDoctor(record)">编辑</a-button>
          <a-button type="link" @click="viewDoctor(record)">查看</a-button>
          <a-button type="link" danger @click="deleteDoctor(record)">删除</a-button>
        </template>
      </a-table>
    </a-card>
  </div>
</template>

<script>
export default {
  name: 'AdminDoctors',
  data() {
    return {
      columns: [
        { title: '姓名', dataIndex: 'name', key: 'name' },
        { title: '科室', dataIndex: 'department', key: 'department', scopedSlots: { customRender: 'department' } },
        { title: '职称', dataIndex: 'title', key: 'title', scopedSlots: { customRender: 'title' } },
        { title: '联系电话', dataIndex: 'phone', key: 'phone' },
        { title: '状态', dataIndex: 'status', key: 'status', scopedSlots: { customRender: 'status' } },
        { title: '操作', key: 'action', scopedSlots: { customRender: 'action' } }
      ],
      doctors: [
        { id: 1, name: '张医生', department: '内科', title: '主任医师', phone: '13800138001', status: '在职' },
        { id: 2, name: '李医生', department: '外科', title: '副主任医师', phone: '13800138002', status: '在职' },
        { id: 3, name: '王医生', department: '儿科', title: '主治医师', phone: '13800138003', status: '离职' }
      ]
    }
  },
  methods: {
    addDoctor() {
      this.$message.info('添加医生')
    },
    editDoctor(record) {
      this.$message.info(`编辑医生 ${record.name}`)
    },
    viewDoctor(record) {
      this.$message.info(`查看医生 ${record.name} 的详情`)
    },
    deleteDoctor(record) {
      this.$confirm({
        title: '确认删除',
        content: `确定要删除医生 ${record.name} 吗？`,
        onOk: () => {
          this.$message.success('删除成功')
        }
      })
    }
  }
}
</script>

<style scoped>
.admin-doctors {
  padding: 0;
}
</style>

