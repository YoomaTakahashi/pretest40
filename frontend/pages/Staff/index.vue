<template>
    <v-container>
        <PageHeader title="หน้าหลักฝ่ายบุคลากร" subtitle="แสดงข้อมูลเชิงสถิติและรอบการประเมิน" icon="mdi-view-dashboard"></PageHeader>

        <v-row>
            <v-col cols="12" md="4" v-for="b in box" :key="b.title">
                <v-card :color="b.color" variant="tonal" rounded="xl" class="pa-4">
                    <div class="d-flex align-center">
                        <v-avatar :color="b.color" size="56" class="me-4">
                            <v-icon :icon="b.icon" color="white" size="28"></v-icon>
                        </v-avatar>
                        <div>
                            <div class="text-body-medium">{{ b.title }}</div>
                            <div class="text-headline-large font-weight-bold">{{ b.value }}</div>
                        </div>
                    </div>
                </v-card>
            </v-col>
        </v-row>
        <v-row>
            <v-col cols="12" md="4" v-for="b in box2" :key="b.title">
                <v-card :color="b.color" variant="tonal" rounded="xl" class="pa-4">
                    <div class="d-flex align-center">
                        <v-avatar :color="b.color" size="56" class="me-4">
                            <v-icon :icon="b.icon" color="white" size="28"></v-icon>
                        </v-avatar>
                        <div>
                            <div class="text-body-medium">{{ b.title }}</div>
                            <div class="text-headline-large font-weight-bold">{{ b.value }}</div>
                        </div>
                    </div>
                </v-card>
            </v-col>
        </v-row>

        <v-card rounded="xl" elevation="2" class="mt-6">
            <v-card-title class="pa-4">
                <v-icon icon="mdi-calendar-check" color="red-darken" class="me-2"></v-icon> 
                รอบการประเมินทั้งหมด
            </v-card-title>
            <v-table hover>
                <thead>
                    <tr>
                        <th class="text-center">ลำดับ</th>
                        <th class="text-center">ผู้รับการประเมิน</th>
                        <th class="text-center">รอบการประเมิน</th>
                        <th class="text-center">วันที่ออกแบบประเมิน</th>
                        <th class="text-center">สถานะการประเมิน</th>
                        <!-- <th class="text-center">รายละเอียด</th> -->
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="(items,index) in result" :key="items.id_eva">
                        <td class="text-center">{{ index+1 }}</td>
                        <td class="text-center">{{ items.fname }} {{ items.lname }}</td>
                        <td class="text-center">รอบการประเมินที่:{{ items.round_sys }} / ปี:{{ items.year_sys }}</td>
                        <td class="text-center">{{ formatDate(items.day_eva) }}</td>
                        <td class="text-center"><v-btn class="ma-2" :prepend-icon="icon(items.status_eva)" size="small" :color="bg(items.status_eva)" variant="tonal">{{ items.status_eva === 1 ? 'รอการประเมินตนเอง':items.status_eva === 2 ? 'รอกรรมการประเมิน':'ประเมินสำเร็จ' }}</v-btn></td>
                        <!-- <td class="text-center">
                            <center>
                                <v-btn class="ma-2" rounded="circle" icon="mdi-magnify" @click="go(items.id_eva)" size="small" color="info" variant="tonal"></v-btn>
                            </center>
                        </td> -->
                    </tr>
                    <tr>
                        <td class="text-center text-body-medium text-medium-emphasis" colspan="12" v-if="result.length === 0">ไม่พบข้อมูล</td>
                    </tr>
                </tbody>
            </v-table>
        </v-card>
    </v-container>
</template>

<script setup lang="ts">
import axios from 'axios';
import { eva,api, staff } from '~/API/base';

const box = ref<any>([])
const box2 = ref<any>([])
const result =ref<any>([])

const cards = [
    {color: ' blue',icon:'mdi-file-document'},
    {color: ' success',icon:'mdi-check-circle'},
    {color: ' error',icon:'mdi-clock-alert'},
]

const  status:any = {
    1: {text:'รอการประเมินตนเอง',color:'error'},
    2: {text:'รอกรรมการประเมิน',color:'warning'},
    3: {text:'ประเมินสำเร็จ',color:'success'},
}
const fetch = async()=>{
    const token = localStorage.getItem('token')
    try {
        const res = await axios.get(`${api}/dash/staff`,{headers:{Authorization:`Bearer ${token}`}})
        box.value = res.data.box
        box2.value = res.data.box2
        const res2 = await axios.get(`${staff}/eva/show`,{headers:{Authorization:`Bearer ${token}`}})
        result.value = res2.data
    } catch (error) {
        console.error('ERror get',error)
    }
}

const formatDate = (dateStr:string)=>{
    const date = new Date(dateStr)
    return date.toLocaleDateString('th-TH')
}

const bg = (status)=>{
    if(status === 1)return 'error'
    if(status === 2)return 'warning'
    if(status === 3)return 'success'
}

const icon = (status)=>{
    if(status === 1)return 'mdi-close'
    if(status === 2)return 'mdi-clock-alert'
    if(status === 3)return 'mdi-check-circle'
}
onMounted(fetch)
</script>

<style scoped>

</style>