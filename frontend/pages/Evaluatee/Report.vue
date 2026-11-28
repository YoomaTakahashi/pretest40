<template>
    <v-container>
        <PageHeader title="ผลการประเมินของกรรมการประเมิน" subtitle="คะแนนที่กรรมการประเมินและข้อเสนอแนะ" icon="mdi-account-star" color="#7d0c14"></PageHeader>

        <v-form v-if="user.status_eva === 3">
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
                            <th class="text-center">ประธาน</th>
                            <th class="text-center">กรรมการ</th>
                            <th class="text-center">เลขา</th>
                            <!-- <th class="text-center">รายละเอียด</th> -->
                            <th class="text-center">คะแนนที่ได้</th>
                        </tr>
                    </thead>
                    <tbody>
                            <tr  v-for="(indicate,i) in topic.indicates" :key="indicate.id_indicate">
                                <td class="text-center">{{ indicate.name_indicate }}</td>
                                <td class="text-center">{{ indicate.detail_indicate }}</td>
                                <td class="text-center">{{ indicate.point_indicate}}</td>
                                <td class="text-center">{{ indicate.point_indicate*4 }}</td>
                                <td class="text-center">{{ scores[indicate.id_indicate]?. a ?? 'รอประธานประเมิน' }}</td>
                                <td class="text-center">{{ scores[indicate.id_indicate]?. b ?? 'รอกรรมการประเมิน' }}</td>
                                <td class="text-center">{{ scores[indicate.id_indicate]?. c ?? 'รอเลขาประเมิน' }}</td>
                                <td class="text-center">{{ avergae(indicate.id_indicate) }}</td>
                            </tr>
                    </tbody>
                </v-table>
            </v-card>
            <div class="text-end">
                <v-alert variant="flat" rounded="lg" color="green"><v-icon icon="mdi-trophy"></v-icon>คะแนนรวมสุทธิ : {{ ((user.total_commit)/3).toFixed(2) }} คะแนน</v-alert>
            </div>

            <v-card class="mt-4" elevation="4" rounded="xl">
                <div class="text-title-medium font-weight-bold mb-4">ลายเซ็นการประเมิน</div>
                <v-row>
                    <v-col cols="12" md="4" v-for="commit in commits" :key="commit.id_commit" class="text-center">
                        <v-img v-if="commit.signature" :src="`http://localhost:3001/uploads/signature/${commit.signature}`" height="80" class="mb-2"></v-img>
                        <div v-else class="text-medium-emphasis py-6">รอ {{ commit.level_commit }}ประเมิน</div>
                        <v-divider class="mb-2"></v-divider>
                        <div>{{ commit.fname }} {{ commit.lname }}</div>
                        <div class="text-medium-emphasis">{{ commit.level_commit }}</div>
                    </v-col> 
                </v-row>
            </v-card>

            <div class="text-center">
                <v-btn color="#primary" size="large" prepend-icon="mdi-printer" @click="print()">พิมพ์</v-btn>
            </div>
        </v-form>
        <v-alert color="warning" type="warning" v-else-if="user.status_eva === 2" variant="tonal" rounded="xl">รอกรรมการดำเนินการประเมิน</v-alert>
        <v-alert color="warning" type="warning" v-else-if="user.status_eva === 1" variant="tonal" rounded="xl">ยังไม่ได้ประเมินตนเอง</v-alert>
        <v-alert color="error" type="error" v-else variant="tonal" rounded="xl">ไม่มีแบบประเมิน</v-alert>
        <div class="text-center mt-6">
            <!-- <v-btn color="blue-grey" variant="outlined" prepend-icon="mdi-arrow-left" to="/Evaluatee/Check_score">ย้อนกลับ</v-btn> -->
        </div>
    </v-container>
</template>

<script setup lang="ts">
import axios from 'axios';
// import { er } from 'vue-router/dist/index-IHOZ_27k.js';
import { api, commit, eva } from '~/API/base';


const avergae = (id:number)=>{
    const s = scores.value[id] ?? {}
    return (((s.a ?? 0)+(s.b ?? 0)+(s.c ?? 0))/3).toFixed(2)
}


const user = ref<any>({})
const topics = ref<any>([])
const scores = ref<any>([])
const commits = ref<any>([])

const fetch = async()=>{
    const token = localStorage.getItem('token')
    try {
        const res = await axios.get(`${eva}/selfeva/user`,{headers:{Authorization:`Bearer ${token}`}})
        user.value = res.data
        const res2 = await axios.get(`${eva}/selfeva/topic`,{headers:{Authorization:`Bearer ${token}`}})
        topics.value = res2.data
        const res3 = await axios.get(`${eva}/score_commit/commit`,{headers:{Authorization:`Bearer ${token}`}})
        commits.value = res3.data
        const res4 = await axios.get(`${eva}/score_commit/scores`,{headers:{Authorization:`Bearer ${token}`}})
        scores.value = res4.data
    } catch (error) {
        console.error('ERror Get',error)
    }
}
onMounted(fetch)

</script>

<style scoped>

</style>