<template>
  <div class="appointments">
    <a-card>
      <template slot="title">
        <a-icon type="calendar" />
        <span>预约挂号</span>
      </template>

      <a-form layout="inline" style="margin-bottom: 16px;">
        <a-form-item label="科室">
          <a-select style="width: 150px;" placeholder="请选择科室">
            <a-select-option value="内科">内科</a-select-option>
            <a-select-option value="外科">外科</a-select-option>
            <a-select-option value="儿科">儿科</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item label="医生">
          <a-select style="width: 150px;" placeholder="请选择医生">
            <a-select-option value="张医生">张医生</a-select-option>
            <a-select-option value="李医生">李医生</a-select-option>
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
            :status="text === '已预约' ? 'success' : text === '待确认' ? 'processing' : 'default'"
            :text="text"
          />
        </template>
        <template slot="action" slot-scope="text, record">
          <a-button type="link" @click="cancelAppointment(record)">取消</a-button>
        </template>
      </a-table>
    </a-card>
  </div>
</template>

<script>
export default {
  name: 'AppointmentsPage',
  data() {
    return {
      columns: [
        { title: '预约编号', dataIndex: 'id', key: 'id' },
        { title: '医生姓名', dataIndex: 'doctorName', key: 'doctorName' },
        { title: '科室', dataIndex: 'department', key: 'department' },
        { title: '预约时间', dataIndex: 'appointmentTime', key: 'appointmentTime' },
        {
          title: '状态',
          dataIndex: 'status',
          key: 'status',
          scopedSlots: { customRender: 'status' }
        },
        {
          title: '操作',
          key: 'action',
          scopedSlots: { customRender: 'action' }
        }
      ],
      appointments: [
        { id: 'A001', doctorName: '张医生', department: '内科', appointmentTime: '2024-01-15 09:00', status: '已预约' },
        { id: 'A002', doctorName: '李医生', department: '外科', appointmentTime: '2024-01-16 14:00', status: '待确认' }
      ]
    }
  },
  methods: {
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
.appointments {
  padding: 0;
}
</style>

