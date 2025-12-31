<template>
  <div class="my-appointments">
    <a-card>
      <template slot="title">
        <a-icon type="schedule" />
        <span>我的预约</span>
      </template>

      <a-tabs default-active-key="all">
        <a-tab-pane key="all" tab="全部">
          <a-list
            :data-source="allAppointments"
            item-layout="horizontal"
          >
            <a-list-item slot="renderItem" slot-scope="item">
              <a-list-item-meta>
                <a slot="title">{{ item.doctorName }} - {{ item.department }}</a>
                <a-avatar slot="avatar" :src="item.avatar" icon="user" />
                <a slot="description">
                  <a-icon type="calendar" /> {{ item.appointmentTime }}
                  <a-divider type="vertical" />
                  <a-badge :status="getStatusType(item.status)" :text="item.status" />
                </a>
              </a-list-item-meta>
              <a-button type="link" @click="viewDetail(item)">查看详情</a-button>
            </a-list-item>
          </a-list>
        </a-tab-pane>
        <a-tab-pane key="pending" tab="待确认">
          <a-empty v-if="pendingAppointments.length === 0" description="暂无待确认的预约" />
          <a-list v-else :data-source="pendingAppointments" item-layout="horizontal">
            <a-list-item slot="renderItem" slot-scope="item">
              <a-list-item-meta>
                <a slot="title">{{ item.doctorName }} - {{ item.department }}</a>
                <a slot="description">{{ item.appointmentTime }}</a>
              </a-list-item-meta>
              <a-button type="link" @click="viewDetail(item)">查看详情</a-button>
            </a-list-item>
          </a-list>
        </a-tab-pane>
        <a-tab-pane key="confirmed" tab="已确认">
          <a-list :data-source="confirmedAppointments" item-layout="horizontal">
            <a-list-item slot="renderItem" slot-scope="item">
              <a-list-item-meta>
                <a slot="title">{{ item.doctorName }} - {{ item.department }}</a>
                <a slot="description">{{ item.appointmentTime }}</a>
              </a-list-item-meta>
              <a-button type="link" @click="viewDetail(item)">查看详情</a-button>
            </a-list-item>
          </a-list>
        </a-tab-pane>
      </a-tabs>
    </a-card>
  </div>
</template>

<script>
export default {
  name: 'MyAppointments',
  data() {
    return {
      allAppointments: [
        { id: 1, doctorName: '张医生', department: '内科', appointmentTime: '2024-01-15 09:00', status: '已确认', avatar: '' },
        { id: 2, doctorName: '李医生', department: '外科', appointmentTime: '2024-01-16 14:00', status: '待确认', avatar: '' },
        { id: 3, doctorName: '王医生', department: '儿科', appointmentTime: '2024-01-17 10:00', status: '已取消', avatar: '' }
      ]
    }
  },
  computed: {
    pendingAppointments() {
      return this.allAppointments.filter(item => item.status === '待确认')
    },
    confirmedAppointments() {
      return this.allAppointments.filter(item => item.status === '已确认')
    }
  },
  methods: {
    getStatusType(status) {
      const statusMap = {
        '已确认': 'success',
        '待确认': 'processing',
        '已取消': 'default'
      }
      return statusMap[status] || 'default'
    },
    viewDetail(item) {
      this.$message.info(`查看预约 ${item.id} 的详情`)
    }
  }
}
</script>

<style scoped>
.my-appointments {
  padding: 0;
}
</style>

