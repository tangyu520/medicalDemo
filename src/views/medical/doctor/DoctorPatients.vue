<template>
  <div class="doctor-patients">
    <a-card>
      <template slot="title">
        <a-icon type="team" />
        <span>我的患者</span>
      </template>

      <a-input-search
        placeholder="搜索患者姓名或病历号"
        style="width: 300px; margin-bottom: 16px;"
        @search="onSearch"
      />

      <a-table
        :columns="columns"
        :data-source="patients"
        :pagination="{ pageSize: 10 }"
        row-key="id"
      >
        <template slot="name" slot-scope="text, record">
          <a @click="viewPatient(record)">{{ text }}</a>
        </template>
        <template slot="gender" slot-scope="text">
          <a-icon :type="text === '男' ? 'man' : 'woman'" />
          {{ text }}
        </template>
        <template slot="action" slot-scope="text, record">
          <a-button type="link" @click="viewPatient(record)">查看详情</a-button>
          <a-button type="link" @click="viewRecords(record)">病历</a-button>
        </template>
      </a-table>
    </a-card>
  </div>
</template>

<script>
export default {
  name: 'DoctorPatients',
  data() {
    return {
      columns: [
        { title: '患者姓名', dataIndex: 'name', key: 'name', scopedSlots: { customRender: 'name' } },
        { title: '性别', dataIndex: 'gender', key: 'gender', scopedSlots: { customRender: 'gender' } },
        { title: '年龄', dataIndex: 'age', key: 'age' },
        { title: '联系电话', dataIndex: 'phone', key: 'phone' },
        { title: '最后就诊', dataIndex: 'lastVisit', key: 'lastVisit' },
        { title: '操作', key: 'action', scopedSlots: { customRender: 'action' } }
      ],
      patients: [
        { id: 1, name: '张三', gender: '男', age: 35, phone: '13800138001', lastVisit: '2024-01-10' },
        { id: 2, name: '李四', gender: '女', age: 28, phone: '13800138002', lastVisit: '2024-01-12' },
        { id: 3, name: '王五', gender: '男', age: 45, phone: '13800138003', lastVisit: '2024-01-08' }
      ]
    }
  },
  methods: {
    onSearch(value) {
      this.$message.info(`搜索: ${value}`)
    },
    viewPatient(patient) {
      this.$message.info(`查看患者 ${patient.name} 的详情`)
    },
    viewRecords(patient) {
      this.$message.info(`查看患者 ${patient.name} 的病历`)
    }
  }
}
</script>

<style scoped>
.doctor-patients {
  padding: 0;
}
</style>

