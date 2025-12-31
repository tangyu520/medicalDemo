<template>
  <div class="prescriptions">
    <a-card>
      <template slot="title">
        <a-icon type="medicine-box" />
        <span>处方记录</span>
      </template>

      <a-table
        :columns="columns"
        :data-source="prescriptions"
        :pagination="{ pageSize: 10 }"
        row-key="id"
        :expand-row-by-click="true"
      >
        <template slot="expandIcon" slot-scope="props">
          <a-icon :type="props.expanded ? 'up' : 'down'" />
        </template>
        <template slot="expandedRowRender" slot-scope="record">
          <p style="margin: 0;"><strong>药品明细：</strong></p>
          <a-list
            :data-source="record.medicines"
            size="small"
            style="margin-top: 8px;"
          >
            <a-list-item slot="renderItem" slot-scope="medicine">
              {{ medicine.name }} - {{ medicine.dosage }} - {{ medicine.frequency }}
            </a-list-item>
          </a-list>
        </template>
        <template slot="status" slot-scope="text">
          <a-tag :color="text === '已取药' ? 'green' : 'orange'">{{ text }}</a-tag>
        </template>
        <template slot="action" slot-scope="text, record">
          <a-button type="link" @click="viewPrescription(record)">查看详情</a-button>
        </template>
      </a-table>
    </a-card>
  </div>
</template>

<script>
export default {
  name: 'PrescriptionsPage',
  data() {
    return {
      columns: [
        { title: '处方编号', dataIndex: 'id', key: 'id' },
        { title: '开具日期', dataIndex: 'date', key: 'date' },
        { title: '医生', dataIndex: 'doctor', key: 'doctor' },
        { title: '诊断', dataIndex: 'diagnosis', key: 'diagnosis' },
        { title: '状态', dataIndex: 'status', key: 'status', scopedSlots: { customRender: 'status' } },
        { title: '操作', key: 'action', scopedSlots: { customRender: 'action' } }
      ],
      prescriptions: [
        {
          id: 'P001',
          date: '2024-01-10',
          doctor: '张医生',
          diagnosis: '感冒',
          status: '已取药',
          medicines: [
            { name: '阿莫西林', dosage: '0.5g', frequency: '每日3次' },
            { name: '感冒灵', dosage: '1包', frequency: '每日3次' }
          ]
        },
        {
          id: 'P002',
          date: '2024-01-12',
          doctor: '李医生',
          diagnosis: '胃炎',
          status: '待取药',
          medicines: [
            { name: '奥美拉唑', dosage: '20mg', frequency: '每日2次' }
          ]
        }
      ]
    }
  },
  methods: {
    viewPrescription(record) {
      this.$message.info(`查看处方 ${record.id} 的详情`)
    }
  }
}
</script>

<style scoped>
.prescriptions {
  padding: 0;
}
</style>

