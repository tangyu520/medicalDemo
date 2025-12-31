<template>
  <div class="doctor-schedule">
    <a-card>
      <template slot="title">
        <a-icon type="calendar" />
        <span>排班管理</span>
      </template>

      <a-form layout="inline" style="margin-bottom: 16px;">
        <a-form-item label="日期">
          <a-date-picker />
        </a-form-item>
        <a-form-item>
          <a-button type="primary">查询</a-button>
        </a-form-item>
        <a-form-item>
          <a-button type="default">添加排班</a-button>
        </a-form-item>
      </a-form>

      <a-table
        :columns="columns"
        :data-source="schedules"
        :pagination="{ pageSize: 10 }"
        row-key="id"
      >
        <template slot="date" slot-scope="text">
          {{ text }}
        </template>
        <template slot="time" slot-scope="text">
          <a-tag color="blue">{{ text }}</a-tag>
        </template>
        <template slot="status" slot-scope="text">
          <a-badge :status="text === '已满' ? 'error' : 'success'" :text="text" />
        </template>
        <template slot="action" slot-scope="record">
          <a-button type="link" @click="editSchedule(record)">编辑</a-button>
          <a-button type="link" danger @click="deleteSchedule(record)">删除</a-button>
        </template>
      </a-table>
    </a-card>
  </div>
</template>

<script>
export default {
  name: 'DoctorSchedule',
  data() {
    return {
      columns: [
        { title: '日期', dataIndex: 'date', key: 'date', scopedSlots: { customRender: 'date' } },
        { title: '时间段', dataIndex: 'time', key: 'time', scopedSlots: { customRender: 'time' } },
        { title: '已预约', dataIndex: 'booked', key: 'booked' },
        { title: '总名额', dataIndex: 'total', key: 'total' },
        { title: '状态', dataIndex: 'status', key: 'status', scopedSlots: { customRender: 'status' } },
        { title: '操作', key: 'action', scopedSlots: { customRender: 'action' } }
      ],
      schedules: [
        { id: 1, date: '2024-01-15', time: '09:00-10:00', booked: 5, total: 10, status: '可预约' },
        { id: 2, date: '2024-01-15', time: '10:00-11:00', booked: 10, total: 10, status: '已满' },
        { id: 3, date: '2024-01-16', time: '14:00-15:00', booked: 3, total: 10, status: '可预约' }
      ]
    }
  },
  methods: {
    editSchedule(record) {
      this.$message.info(`编辑排班 ${record.id}`)
    },
    deleteSchedule(record) {
      this.$confirm({
        title: '确认删除',
        content: '确定要删除这个排班吗？',
        onOk: () => {
          this.$message.success(`排班 ${record.id} 删除成功`)
        }
      })
    }
  }
}
</script>

<style scoped>
.doctor-schedule {
  padding: 0;
}
</style>

