<template>
  <div class="medical-records">
    <a-card>
      <template slot="title">
        <a-icon type="folder" />
        <span>病历记录</span>
      </template>

      <a-timeline>
        <a-timeline-item v-for="record in records" :key="record.id">
          <a-card style="margin-bottom: 16px;">
            <a-row>
              <a-col :span="6"><strong>就诊日期：</strong>{{ record.date }}</a-col>
              <a-col :span="6"><strong>科室：</strong>{{ record.department }}</a-col>
              <a-col :span="6"><strong>医生：</strong>{{ record.doctor }}</a-col>
              <a-col :span="6">
                <a-button type="link" @click="viewRecord(record)">查看详情</a-button>
              </a-col>
            </a-row>
            <a-divider style="margin: 12px 0;" />
            <p><strong>主诉：</strong>{{ record.complaint }}</p>
            <p><strong>诊断：</strong><a-tag color="red">{{ record.diagnosis }}</a-tag></p>
            <p><strong>治疗方案：</strong>{{ record.treatment }}</p>
          </a-card>
        </a-timeline-item>
      </a-timeline>
    </a-card>
  </div>
</template>

<script>
export default {
  name: 'MedicalRecords',
  data() {
    return {
      records: [
        {
          id: 1,
          date: '2024-01-10',
          department: '内科',
          doctor: '张医生',
          complaint: '头痛、发热3天',
          diagnosis: '感冒',
          treatment: '口服药物治疗，多休息，多喝水'
        },
        {
          id: 2,
          date: '2024-01-05',
          department: '外科',
          doctor: '李医生',
          complaint: '腹痛2天',
          diagnosis: '急性胃炎',
          treatment: '药物治疗，注意饮食'
        }
      ]
    }
  },
  methods: {
    viewRecord(record) {
      this.$message.info(`查看病历 ${record.id} 的详情`)
    }
  }
}
</script>

<style scoped>
.medical-records {
  padding: 0;
}
</style>

