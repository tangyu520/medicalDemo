<template>
  <div class="admin-departments">
    <a-card>
      <template slot="title">
        <a-icon type="apartment" />
        <span>科室管理</span>
      </template>

      <div style="margin-bottom: 16px;">
        <a-button type="primary" @click="addDepartment">
          <a-icon type="plus" />
          添加科室
        </a-button>
      </div>

      <a-table
        :columns="columns"
        :data-source="departments"
        :pagination="{ pageSize: 10 }"
        row-key="id"
      >
        <template slot="doctorCount" slot-scope="text">
          <a-tag color="blue">{{ text }} 位医生</a-tag>
        </template>
        <template slot="action" slot-scope="text, record">
          <a-button type="link" @click="editDepartment(record)">编辑</a-button>
          <a-button type="link" @click="viewDepartment(record)">查看</a-button>
          <a-button type="link" danger @click="deleteDepartment(record)">删除</a-button>
        </template>
      </a-table>
    </a-card>
  </div>
</template>

<script>
export default {
  name: 'AdminDepartments',
  data() {
    return {
      columns: [
        { title: '科室名称', dataIndex: 'name', key: 'name' },
        { title: '描述', dataIndex: 'description', key: 'description' },
        { title: '医生数量', dataIndex: 'doctorCount', key: 'doctorCount', scopedSlots: { customRender: 'doctorCount' } },
        { title: '操作', key: 'action', scopedSlots: { customRender: 'action' } }
      ],
      departments: [
        { id: 1, name: '内科', description: '内科疾病诊治', doctorCount: 12 },
        { id: 2, name: '外科', description: '外科手术及治疗', doctorCount: 15 },
        { id: 3, name: '儿科', description: '儿童疾病诊治', doctorCount: 8 },
        { id: 4, name: '妇科', description: '妇科疾病诊治', doctorCount: 10 }
      ]
    }
  },
  methods: {
    addDepartment() {
      this.$message.info('添加科室')
    },
    editDepartment(record) {
      this.$message.info(`编辑科室 ${record.name}`)
    },
    viewDepartment(record) {
      this.$message.info(`查看科室 ${record.name} 的详情`)
    },
    deleteDepartment(record) {
      this.$confirm({
        title: '确认删除',
        content: `确定要删除科室 ${record.name} 吗？`,
        onOk: () => {
          this.$message.success('删除成功')
        }
      })
    }
  }
}
</script>

<style scoped>
.admin-departments {
  padding: 0;
}
</style>

