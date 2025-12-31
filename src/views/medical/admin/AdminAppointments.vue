<template>
  <div class="admin-appointments">
    <a-card>
      <template slot="title">
        <a-icon type="calendar" />
        <span>预约管理</span>
      </template>

      <a-form layout="inline" style="margin-bottom: 16px;">
        <a-form-item label="日期">
          <a-date-picker />
        </a-form-item>
        <a-form-item label="状态">
          <a-select style="width: 120px;" placeholder="全部">
            <a-select-option value="all">全部</a-select-option>
            <a-select-option value="pending">待确认</a-select-option>
            <a-select-option value="confirmed">已确认</a-select-option>
            <a-select-option value="cancelled">已取消</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item>
          <a-button type="primary">查询</a-button>
        </a-form-item>
      </a-form>

      <a-table
        :columns="columns"
        :data-source="appointments"
        :pagination="{ pageSize: 10 }"
        row-key="id"
      >
        <template slot="status" slot-scope="text">
          <a-badge
            :status="getStatusType(text)"
            :text="text"
          />
        </template>
        <template slot="action" slot-scope="text, record">
          <a-button type="link" @click="viewAppointment(record)">查看</a-button>
          <a-button v-if="record.status === '待确认'" type="link" @click="confirmAppointment(record)">确认</a-button>
          <a-button type="link" danger @click="cancelAppointment(record)">取消</a-button>
        </template>
      </a-table>
    </a-card>
  </div>
</template>

<script>
export default {
  name: 'AdminAppointments',
  data() {
    return {
      columns: [
        { title: '预约编号', dataIndex: 'id', key: 'id' },
        { title: '患者姓名', dataIndex: 'patientName', key: 'patientName' },
        { title: '医生姓名', dataIndex: 'doctorName', key: 'doctorName' },
        { title: '科室', dataIndex: 'department', key: 'department' },
        { title: '预约时间', dataIndex: 'appointmentTime', key: 'appointmentTime' },
        { title: '状态', dataIndex: 'status', key: 'status', scopedSlots: { customRender: 'status' } },
        { title: '操作', key: 'action', scopedSlots: { customRender: 'action' } }
      ],
      appointments: [
        { id: 'A001', patientName: '张三', doctorName: '张医生', department: '内科', appointmentTime: '2024-01-15 09:00', status: '已确认' },
        { id: 'A002', patientName: '李四', doctorName: '李医生', department: '外科', appointmentTime: '2024-01-16 14:00', status: '待确认' },
        { id: 'A003', patientName: '王五', doctorName: '王医生', department: '儿科', appointmentTime: '2024-01-17 10:00', status: '已取消' }
      ]
    }
  },
  methods: {
    getStatusType(status) {
      const statusMap = {
        '已确认': 'success',
        '待确认': 'processing',
        '已取消': 'default'
      }
      return statusMap[status] || 'default'
    },
    viewAppointment(record) {
      this.$message.info(`查看预约 ${record.id} 的详情`)
    },
    confirmAppointment(record) {
      this.$message.success(`预约 ${record.id} 已确认`)
    },
    cancelAppointment(record) {
      this.$confirm({
        title: '确认取消',
        content: `确定要取消预约 ${record.id} 吗？`,
        onOk: () => {
          this.$message.success('预约已取消')
        }
      })
    }
  }
}
</script>

<style scoped>
.admin-appointments {
  padding: 0;
}
</style>

