<template>
  <div class="medical-statistics">
    <a-row :gutter="16" style="margin-bottom: 16px;">
      <a-col :xs="24" :sm="12" :md="6">
        <a-card>
          <a-statistic
            title="总预约数"
            :value="statistics.totalAppointments"
            :value-style="{ color: '#3f8600' }"
          />
        </a-card>
      </a-col>
      <a-col :xs="24" :sm="12" :md="6">
        <a-card>
          <a-statistic
            title="今日预约"
            :value="statistics.todayAppointments"
            :value-style="{ color: '#1890ff' }"
          />
        </a-card>
      </a-col>
      <a-col :xs="24" :sm="12" :md="6">
        <a-card>
          <a-statistic
            title="在线医生"
            :value="statistics.onlineDoctors"
            :value-style="{ color: '#722ed1' }"
          />
        </a-card>
      </a-col>
      <a-col :xs="24" :sm="12" :md="6">
        <a-card>
          <a-statistic
            title="患者总数"
            :value="statistics.totalPatients"
            :value-style="{ color: '#cf1322' }"
          />
        </a-card>
      </a-col>
    </a-row>

    <a-row :gutter="16">
      <a-col :xs="24" :lg="12">
        <a-card title="科室预约统计">
          <a-table
            :columns="departmentColumns"
            :data-source="departmentStats"
            :pagination="false"
            size="small"
            row-key="department"
          />
        </a-card>
      </a-col>
      <a-col :xs="24" :lg="12">
        <a-card title="医生预约排行">
          <a-table
            :columns="doctorColumns"
            :data-source="doctorStats"
            :pagination="false"
            size="small"
            row-key="doctor"
          />
        </a-card>
      </a-col>
    </a-row>
  </div>
</template>

<script>
export default {
  name: 'MedicalStatistics',
  data() {
    return {
      statistics: {
        totalAppointments: 1256,
        todayAppointments: 128,
        onlineDoctors: 45,
        totalPatients: 856
      },
      departmentColumns: [
        { title: '科室', dataIndex: 'department', key: 'department' },
        { title: '预约数', dataIndex: 'count', key: 'count' },
        { title: '占比', dataIndex: 'percentage', key: 'percentage' }
      ],
      departmentStats: [
        { department: '内科', count: 320, percentage: '25.5%' },
        { department: '外科', count: 280, percentage: '22.3%' },
        { department: '儿科', count: 200, percentage: '15.9%' },
        { department: '妇科', count: 180, percentage: '14.3%' }
      ],
      doctorColumns: [
        { title: '医生', dataIndex: 'doctor', key: 'doctor' },
        { title: '预约数', dataIndex: 'count', key: 'count' },
        { title: '科室', dataIndex: 'department', key: 'department' }
      ],
      doctorStats: [
        { doctor: '张医生', count: 156, department: '内科' },
        { doctor: '李医生', count: 142, department: '外科' },
        { doctor: '王医生', count: 128, department: '儿科' },
        { doctor: '赵医生', count: 115, department: '妇科' }
      ]
    }
  }
}
</script>

<style scoped>
.medical-statistics {
  padding: 0;
}
</style>

