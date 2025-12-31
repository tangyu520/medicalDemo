<template>
  <div class="medical-reports">
    <a-card>
      <template slot="title">
        <a-icon type="file-text" />
        <span>检查报告</span>
      </template>

      <a-table
        :columns="columns"
        :data-source="reports"
        :pagination="{ pageSize: 10 }"
        row-key="id"
      >
        <template slot="type" slot-scope="text">
          <a-tag color="blue">{{ text }}</a-tag>
        </template>
        <template slot="status" slot-scope="text">
          <a-badge :status="text === '已完成' ? 'success' : 'processing'" :text="text" />
        </template>
        <template slot="action" slot-scope="text, record">
          <a-button type="link" @click="viewReport(record)">查看</a-button>
          <a-button type="link" @click="downloadReport(record)">下载</a-button>
        </template>
      </a-table>
    </a-card>
  </div>
</template>

<script>
export default {
  name: 'MedicalReports',
  data() {
    return {
      columns: [
        { title: '报告编号', dataIndex: 'id', key: 'id' },
        { title: '检查类型', dataIndex: 'type', key: 'type', scopedSlots: { customRender: 'type' } },
        { title: '检查日期', dataIndex: 'date', key: 'date' },
        { title: '医生', dataIndex: 'doctor', key: 'doctor' },
        { title: '状态', dataIndex: 'status', key: 'status', scopedSlots: { customRender: 'status' } },
        { title: '操作', key: 'action', scopedSlots: { customRender: 'action' } }
      ],
      reports: [
        { id: 'R001', type: '血常规', date: '2024-01-10', doctor: '张医生', status: '已完成' },
        { id: 'R002', type: 'CT检查', date: '2024-01-12', doctor: '李医生', status: '已完成' },
        { id: 'R003', type: 'B超检查', date: '2024-01-14', doctor: '王医生', status: '进行中' }
      ]
    }
  },
  methods: {
    viewReport(record) {
      this.$message.info(`查看报告 ${record.id}`)
    },
    downloadReport(record) {
      this.$message.success(`正在下载报告 ${record.id}`)
    }
  }
}
</script>

<style scoped>
.medical-reports {
  padding: 0;
}
</style>

