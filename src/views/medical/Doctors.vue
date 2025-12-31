<template>
  <div class="doctors">
    <a-card>
      <template slot="title">
        <a-icon type="user" />
        <span>医生列表</span>
      </template>

      <a-table
        :columns="columns"
        :data-source="doctors"
        :pagination="{ pageSize: 10 }"
        row-key="id"
      >
        <template slot="avatar" slot-scope="text">
          <a-avatar :src="text" icon="user" />
        </template>
        <template slot="department" slot-scope="text">
          <a-tag color="blue">{{ text }}</a-tag>
        </template>
        <template slot="title" slot-scope="text">
          <a-tag color="green">{{ text }}</a-tag>
        </template>
        <template slot="action" slot-scope="text, record">
          <a-button type="link" @click="viewDoctor(record)">查看详情</a-button>
          <a-button type="link" @click="makeAppointment(record)">预约</a-button>
        </template>
      </a-table>
    </a-card>
  </div>
</template>

<script>
export default {
  name: 'DoctorsPage',
  data() {
    return {
      columns: [
        {
          title: '头像',
          dataIndex: 'avatar',
          key: 'avatar',
          scopedSlots: { customRender: 'avatar' },
          width: 80
        },
        {
          title: '姓名',
          dataIndex: 'name',
          key: 'name'
        },
        {
          title: '科室',
          dataIndex: 'department',
          key: 'department',
          scopedSlots: { customRender: 'department' }
        },
        {
          title: '职称',
          dataIndex: 'title',
          key: 'title',
          scopedSlots: { customRender: 'title' }
        },
        {
          title: '擅长',
          dataIndex: 'specialty',
          key: 'specialty'
        },
        {
          title: '操作',
          key: 'action',
          scopedSlots: { customRender: 'action' }
        }
      ],
      doctors: [
        { id: 1, name: '张医生', department: '内科', title: '主任医师', specialty: '心血管疾病', avatar: '' },
        { id: 2, name: '李医生', department: '外科', title: '副主任医师', specialty: '普外科', avatar: '' },
        { id: 3, name: '王医生', department: '儿科', title: '主治医师', specialty: '儿童呼吸系统疾病', avatar: '' },
        { id: 4, name: '赵医生', department: '妇科', title: '主任医师', specialty: '妇科肿瘤', avatar: '' }
      ]
    }
  },
  methods: {
    viewDoctor(doctor) {
      this.$message.info(`查看 ${doctor.name} 的详情`)
    },
    makeAppointment(doctor) {
      this.$router.push({
        path: '/medical/appointments',
        query: { doctorId: doctor.id }
      })
    }
  }
}
</script>

<style scoped>
.doctors {
  padding: 0;
}
</style>

