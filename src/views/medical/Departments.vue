<template>
  <div class="departments">
    <a-card>
      <template slot="title">
        <a-icon type="apartment" />
        <span>科室列表</span>
      </template>

      <a-row :gutter="16">
        <a-col :xs="24" :sm="12" :md="8" :lg="6" v-for="dept in departments" :key="dept.id">
          <a-card
            :hoverable="true"
            style="margin-bottom: 16px; cursor: pointer;"
            @click="viewDepartment(dept)"
          >
            <a-icon :type="dept.icon" style="font-size: 32px; color: #1890ff; margin-bottom: 8px;" />
            <h3 style="margin: 8px 0;">{{ dept.name }}</h3>
            <p style="color: #999; margin: 0;">{{ dept.description }}</p>
            <a-tag color="blue" style="margin-top: 8px;">{{ dept.doctorCount }} 位医生</a-tag>
          </a-card>
        </a-col>
      </a-row>
    </a-card>
  </div>
</template>

<script>
export default {
  name: 'DepartmentsPage',
  data() {
    return {
      departments: [
        { id: 1, name: '内科', description: '内科疾病诊治', icon: 'heart', doctorCount: 12 },
        { id: 2, name: '外科', description: '外科手术及治疗', icon: 'tool', doctorCount: 15 },
        { id: 3, name: '儿科', description: '儿童疾病诊治', icon: 'smile', doctorCount: 8 },
        { id: 4, name: '妇科', description: '妇科疾病诊治', icon: 'woman', doctorCount: 10 },
        { id: 5, name: '骨科', description: '骨科疾病诊治', icon: 'medicine-box', doctorCount: 9 },
        { id: 6, name: '眼科', description: '眼科疾病诊治', icon: 'eye', doctorCount: 7 },
        { id: 7, name: '耳鼻喉科', description: '耳鼻喉疾病诊治', icon: 'audio', doctorCount: 6 },
        { id: 8, name: '皮肤科', description: '皮肤疾病诊治', icon: 'skin', doctorCount: 5 }
      ]
    }
  },
  methods: {
    viewDepartment(dept) {
      this.$router.push(`/medical/departments/${dept.id}/doctors`)
    }
  }
}
</script>

<style scoped>
.departments {
  padding: 0;
}
</style>

