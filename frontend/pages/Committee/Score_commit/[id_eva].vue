<template>
    <v-container>
        <PageHeader title="ผลการประเมินของท่าน" subtitle="คะแนนทีประเมินผล" icon="mdi-account-star" color="#007fff"></PageHeader>

        <v-form v-if="user.status_commit === 'y'">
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
                            <th class="text-center">คะแนนที่ได้</th>
                        </tr>
                    </thead>
                    <tbody>
                            <tr  v-for="(indicate,i) in topic.indicates" :key="indicate.id_indicate">
                                <td class="text-center">{{ indicate.name_indicate }}</td>
                                <td class="text-center">{{ indicate.detail_indicate }}</td>
                                <td class="text-center">{{ indicate.point_indicate}}</td>
                                <td class="text-center">{{ indicate.point_indicate*4 }}</td>
                                <td class="text-center">{{ indicate.score_commit*indicate.point_indicate }}</td>
                            </tr>
                    </tbody>
                </v-table>
            </v-card>
            <div class="text-end">
                <v-alert variant="flat" rounded="lg" color="green"><v-icon icon="mdi-trophy"></v-icon>คะแนนรวม : {{ ((user.total_commit)/3).toFixed(2) }} คะแนน</v-alert>
            </div>
        </v-form>
        <v-alert color="warning" type="warning" v-else-if="user.status_eva === 1" variant="tonal" rounded="xl">ยังไม่ได้ประเมินตนเอง</v-alert>
        <v-alert color="error" type="error" v-else variant="tonal" rounded="xl">ไม่มีแบบประเมิน</v-alert>
        <div class="text-center mt-6">
            <v-btn color="blue-grey" variant="outlined" prepend-icon="mdi-arrow-left" to="/Committee/check_confirm">ย้อนกลับ</v-btn>
        </div>
    </v-container>
</template>

<script setup lang="ts">
import axios from 'axios';
// import { er } from 'vue-router/dist/index-IHOZ_27k.js';
import { api, commit, eva } from '~/API/base';

const id_eva = useRoute().params.id_eva

const user = ref<any>({})
const topics = ref<any>([])

const fetch = async()=>{
    const token = localStorage.getItem('token')
    try {
        const res = await axios.get(`${commit}/score_commit/user/${id_eva}`,{headers:{Authorization:`Bearer ${token}`}})
        user.value = res.data
        const res2 = await axios.get(`${commit}/score_commit/topic/${id_eva}`,{headers:{Authorization:`Bearer ${token}`}})
        topics.value = res2.data
    } catch (error) {
        console.error('ERror Get',error)
    }
}
onMounted(fetch)

</script>

<style scoped>

</style>