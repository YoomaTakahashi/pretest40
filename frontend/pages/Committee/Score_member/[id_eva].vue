<template>
    <v-container>
        <PageHeader title="ผลการประเมินตนเอง" subtitle="คะแนนที่ประเมินและเปิดดูไฟล์" icon="mdi-account-school" color="#007fff"></PageHeader>

        <v-form v-if="user.status_eva === 2 || user.status_eva === 3">
            <v-card rounded="xl" elevation="4" class="pa-4">
                <v-list-item :title="`${user.fname}-${user.lname}`" :subtitle="`รอบที่ ${ user.rounded_sys } ปี ${user.year_sys}`" prepend-icon="mdi-account-circle"></v-list-item>
            </v-card>

            <v-card class="mb-6 mt-4" v-for="(topic,t) in topics" :key="topic.id_topic" rounded="xl" elevation="4">
                <v-card-title class="pa-4 bg-grey">{{ Number(t)+1 }}.{{ topic.name_topic }}</v-card-title>

                <v-table hover>
                    <thead>
                        <tr>
                            <th class="text-center">ตัวชี้วัด</th>
                            <th class="text-center">รายละเอียดตัวชี้วัด</th>
                            <th class="text-center">น้ำหนักคะแนน</th>
                            <th class="text-center">คะแนนเต็ม</th>
                            <th class="text-center">ไฟล์เอกสาร</th>
                            <th class="text-center">รายละเอียด</th>
                            <th class="text-center">คะแนนที่ได้</th>
                        </tr>
                    </thead>
                    <tbody>
                            <tr  v-for="(indicate,i) in topic.indicates" :key="indicate.id_indicate">
                                <td class="text-center">{{ indicate.name_indicate }}</td>
                                <td class="text-center">{{ indicate.detail_indicate }}</td>
                                <td class="text-center">{{ indicate.point_indicate}}</td>
                                <td class="text-center">{{ indicate.point_indicate*4 }}</td>
                                <td class="text-center">
                                    <v-btn v-if="indicate.file_eva" color="info" variant="outlined" prepend-icon="mdi-eye" @click="view(indicate.file_eva)" >เปิดดู</v-btn>
                                    <span v-else>-</span>
                                </td>
                                <td class="text-center">{{ indicate.detail_eva ?? '-' }}</td>
                                <td class="text-center">{{ indicate.score_member*indicate.point_indicate }}</td>
                            </tr>
                    </tbody>
                </v-table>
            </v-card>
            <div class="text-end">
                <v-alert variant="flat" rounded="lg" color="green"><v-icon icon="mdi-trophy"></v-icon>คะแนนรวม : {{ user.total_eva }} คะแนน</v-alert>
            </div>
        </v-form>
        <v-alert color="warning" type="warning" v-else-if="user.status_eva === 1" variant="tonal" rounded="xl">ยังไม่ได้ประเมินตนเอง</v-alert>
        <v-alert color="error" type="error" v-else variant="tonal" rounded="xl">ไม่มีแบบประเมิน</v-alert>
        <div class="text-center mt-6">
            <v-btn color="blue-grey" variant="outlined" prepend-icon="mdi-arrow-left" to="/Evaluatee/Check_score">ย้อนกลับ</v-btn>
        </div>
    </v-container>
</template>

<script setup lang="ts">
import axios from 'axios';
// import { er } from 'vue-router/dist/index-IHOZ_27k.js';
import { api, commit, eva } from '~/API/base';

const view = (file:string)=>{
    const url = new URL(`/uploads/file_eva/${file}`,api).href
    window.open(url,'_blank')
}
const id_eva= useRoute().params.id_eva

const user = ref<any>({})
const topics = ref<any>([])

const fetch = async()=>{
    const token = localStorage.getItem('token')
    try {
        const res = await axios.get(`${commit}/score_member/user/${id_eva}`,{headers:{Authorization:`Bearer ${token}`}})
        user.value = res.data
        const res2 = await axios.get(`${commit}/score_member/topic/${id_eva}`,{headers:{Authorization:`Bearer ${token}`}})
        topics.value = res2.data
    } catch (error) {
        console.error('ERror Get',error)
    }
}
onMounted(fetch)

</script>

<style scoped>

</style>