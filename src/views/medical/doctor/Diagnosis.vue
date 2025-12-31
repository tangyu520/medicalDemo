<template>
  <div class="diagnosis">
    <a-card>
      <template slot="title">
        <a-icon type="file-text" />
        <span>诊断记录</span>
      </template>

      <a-table
        :columns="columns"
        :data-source="diagnoses"
        :pagination="{ pageSize: 10 }"
        row-key="id"
        :expand-row-by-click="true"
      >
        <template slot="expandIcon" slot-scope="props">
          <a-icon :type="props.expanded ? 'up' : 'down'" />
        </template>
        <template slot="expandedRowRender" slot-scope="record">
          <p><strong>主诉：</strong>{{ record.complaint }}</p>
          <p><strong>诊断：</strong><a-tag color="red">{{ record.diagnosis }}</a-tag></p>
          <p><strong>治疗方案：</strong>{{ record.treatment }}</p>
          <p><strong>医嘱：</strong>{{ record.advice }}</p>
        </template>
        <template slot="patient" slot-scope="text">
          <a>{{ text }}</a>
        </template>
        <template slot="diagnosis" slot-scope="text">
          <a-tag color="red">{{ text }}</a-tag>
        </template>
        <template slot="action" slot-scope="text, record">
          <a-button type="link" @click="editDiagnosis(record)">编辑</a-button>
          <a-button type="link" @click="viewDetail(record)">查看详情</a-button>
        </template>
      </a-table>
    </a-card>
  </div>
</template>

<script>
export default {
  name: 'DiagnosisPage',
  data() {
    return {
      columns: [
        { title: '患者姓名', dataIndex: 'patient', key: 'patient', scopedSlots: { customRender: 'patient' } },
        { title: '就诊日期', dataIndex: 'date', key: 'date' },
        { title: '诊断', dataIndex: 'diagnosis', key: 'diagnosis', scopedSlots: { customRender: 'diagnosis' } },
        { title: '操作', key: 'action', scopedSlots: { customRender: 'action' } }
      ],
      diagnoses: [
        {
          id: 1,
          patient: '张三',
          date: '2024-01-10',
          diagnosis: '感冒',
          complaint: '头痛、发热3天',
          treatment: '口服药物治疗',
          advice: '多休息，多喝水，注意保暖'
        },
        {
          id: 2,
          patient: '李四',
          date: '2024-01-12',
          diagnosis: '胃炎',
          complaint: '腹痛2天',
          treatment: '药物治疗',
          advice: '注意饮食，避免辛辣食物'
        }
      ]
    }
  },
  methods: {
    editDiagnosis(record) {
      this.$message.info(`编辑诊断记录 ${record.id}`)
    },
    viewDetail(record) {
      this.$message.info(`查看诊断记录 ${record.id} 的详情`)
    }
  }
}
</script>

<style scoped>
.diagnosis {
  padding: 0;
}
</style>

