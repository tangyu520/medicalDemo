<template>
  <div class="medical-home">
    <a-card>
      <template slot="title">
        <a-icon type="home" />
        <span>医疗首页</span>
      </template>
      
      <a-row :gutter="16">
        <a-col :xs="24" :sm="12" :md="8" :lg="6">
          <a-statistic
            title="今日预约"
            :value="statistics.todayAppointments"
            :value-style="{ color: '#3f8600' }"
            prefix="+"
          />
        </a-col>
        <a-col :xs="24" :sm="12" :md="8" :lg="6">
          <a-statistic
            title="待处理"
            :value="statistics.pending"
            :value-style="{ color: '#cf1322' }"
          />
        </a-col>
        <a-col :xs="24" :sm="12" :md="8" :lg="6">
          <a-statistic
            title="本月就诊"
            :value="statistics.monthlyVisits"
            :value-style="{ color: '#1890ff' }"
          />
        </a-col>
        <a-col :xs="24" :sm="12" :md="8" :lg="6">
          <a-statistic
            title="在线医生"
            :value="statistics.onlineDoctors"
            :value-style="{ color: '#722ed1' }"
          />
        </a-col>
      </a-row>

      <a-divider />

      <a-row :gutter="16">
        <a-col :span="24">
          <h3>快速入口</h3>
          <a-row :gutter="16">
            <a-col :xs="12" :sm="8" :md="6" :lg="4" v-for="item in quickActions" :key="item.path">
              <a-card
                :hoverable="true"
                style="margin-bottom: 16px; text-align: center; cursor: pointer;"
                @click="navigateTo(item.path)"
              >
                <a-icon :type="item.icon" style="font-size: 32px; color: #1890ff; margin-bottom: 8px;" />
                <p style="margin: 0;">{{ item.title }}</p>
              </a-card>
            </a-col>
          </a-row>
        </a-col>
      </a-row>
    </a-card>
  </div>
</template>

<script>
export default {
  name: 'MedicalHome',
  data() {
    return {
      statistics: {
        todayAppointments: 128,
        pending: 23,
        monthlyVisits: 1560,
        onlineDoctors: 45
      },
      quickActions: [
        { title: '预约挂号', icon: 'calendar', path: '/medical/appointments' },
        { title: '我的预约', icon: 'schedule', path: '/medical/my-appointments' },
        { title: '检查报告', icon: 'file-text', path: '/medical/reports' },
        { title: '处方记录', icon: 'medicine-box', path: '/medical/prescriptions' },
        { title: '病历记录', icon: 'folder', path: '/medical/medical-records' },
        { title: '科室列表', icon: 'apartment', path: '/medical/departments' }
      ]
    }
  },
  methods: {
    navigateTo(path) {
      this.$router.push(path)
    }
  }
}
</script>

<style scoped>
.medical-home {
  padding: 0;
}
</style>

